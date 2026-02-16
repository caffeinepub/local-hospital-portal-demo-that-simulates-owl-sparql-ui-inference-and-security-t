import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Migration "migration";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

(with migration = Migration.run)
actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type Role = {
    #admin;
    #doctor;
    #nurse;
    #patient;
    #user;
    #guest;
  };

  public type UserProfile = {
    username : Text;
    role : Role;
  };

  public type Triple = {
    subject : Text;
    predicate : Text;
    obj : Text;
    sensitive : Bool;
    owner : ?Text;
  };

  public type ResourceAccess = {
    resourceId : Text;
    owner : Text;
    accessLevel : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let tripleStore = Map.empty<Text, Triple>();
  let accessControlList = Map.empty<Text, List.List<ResourceAccess>>();

  // Helper functions for TRIPLE STORE

  func checkRole(requiredRole : Role, actorRole : Role) : Bool {
    switch (requiredRole, actorRole) {
      case (#admin, _) { actorRole == #admin };
      case (#doctor, _) { actorRole == #admin or actorRole == #doctor };
      case (#nurse, _) {
        actorRole == #admin or actorRole == #doctor or actorRole == #nurse;
      };
      case (#patient, _) {
        actorRole == #admin or actorRole == #doctor or actorRole == #nurse or actorRole == #patient;
      };
      case (#user, _) {
        actorRole == #admin or actorRole == #doctor or actorRole == #nurse or actorRole == #patient or actorRole == #user;
      };
      case (#guest, _) {
        actorRole == #admin or actorRole == #doctor or actorRole == #nurse or actorRole == #patient or actorRole == #user or actorRole == #guest;
      };
    };
  };

  func getUserRole(caller : Principal) : Role {
    switch (userProfiles.get(caller)) {
      case (null) { #guest };
      case (?profile) { profile.role };
    };
  };

  func checkAuthorization(requiredRole : Role, caller : Principal, resourceId : ?Text) : Role {
    let userRole = getUserRole(caller);
    if (not checkRole(requiredRole, userRole)) {
      Runtime.trap("Unauthorized access attempt");
    };

    switch (resourceId) {
      case (null) {};
      case (?resId) {
        switch (accessControlList.get(resId)) {
          case (null) {};
          case (?acl) {
            let callerText = caller.toText();
            let hasAccess = acl.any(
              func(access) { access.owner == callerText }
            );
            if (not hasAccess and userRole != #admin) {
              Runtime.trap("Unauthorized resource access");
            };
          };
        };
      };
    };
    userRole;
  };

  func canViewTriple(triple : Triple, caller : Principal, role : Role) : Bool {
    if (not triple.sensitive) {
      return true;
    };

    // Admins and doctors can see all sensitive triples
    if (role == #admin or role == #doctor) {
      return true;
    };

    // Owners can see their own sensitive triples
    switch (triple.owner) {
      case (null) { false };
      case (?owner) {
        let callerText = caller.toText();
        owner == callerText or owner == getUserProfileUsername(caller);
      };
    };
  };

  func getUserProfileUsername(caller : Principal) : Text {
    switch (userProfiles.get(caller)) {
      case (null) { "" };
      case (?profile) { profile.username };
    };
  };

  func tripleKey(subject : Text, predicate : Text, obj : Text) : Text {
    subject # "|" # predicate # "|" # obj;
  };

  // AUTH FUNCTIONS

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // RDF TRIPLE STORE FUNCTIONS

  public shared ({ caller }) func addTriple(triple : Triple) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add triples");
    };
    tripleStore.add(tripleKey(triple.subject, triple.predicate, triple.obj), triple);
  };

  public shared ({ caller }) func addAccess(resourceId : Text, owner : Text, accessLevel : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add resource access");
    };
    let newAccess = { resourceId; owner; accessLevel };
    let existingList = switch (accessControlList.get(resourceId)) {
      case (null) { List.empty<ResourceAccess>() };
      case (?list) { list };
    };
    existingList.add(newAccess);
    accessControlList.add(resourceId, existingList);
  };

  public query ({ caller }) func getTriplesBySubject(subject : Text) : async [Triple] {
    let role = checkAuthorization(#user, caller, null);
    tripleStore.values().toArray().filter(
      func(triple) {
        triple.subject == subject and canViewTriple(triple, caller, role);
      }
    );
  };

  public query ({ caller }) func getTriplesByPredicate(predicate : Text) : async [Triple] {
    let role = checkAuthorization(#user, caller, null);
    tripleStore.values().toArray().filter(
      func(triple) {
        triple.predicate == predicate and canViewTriple(triple, caller, role);
      }
    );
  };

  public query ({ caller }) func getAllTriples() : async [Triple] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all triples");
    };
    tripleStore.values().toArray();
  };

  // Reasoning example
  public query ({ caller }) func getDepartmentMembers(department : Text) : async [Text] {
    let role = checkAuthorization(#user, caller, null);
    tripleStore.values().toArray().filter(
      func(triple) {
        triple.predicate == "memberOf" and triple.obj == department and canViewTriple(triple, caller, role);
      }
    ).map(func(triple) { triple.subject });
  };

  // Simulate SPARQL-like query
  public query ({ caller }) func queryTriples(_query : Text) : async [Triple] {
    let role = checkAuthorization(#user, caller, null);
    tripleStore.values().toArray().filter(
      func(triple) {
        canViewTriple(triple, caller, role);
      }
    );
  };

  // New method: Query sensitive triples by patient role
  public query ({ caller }) func getSensitiveTriplesForPatient(patient : Text) : async [Triple] {
    let role = checkAuthorization(#patient, caller, null);
    let callerUsername = getUserProfileUsername(caller);

    // Verify caller is querying their own data or is authorized
    if (patient != callerUsername and role != #admin and role != #doctor) {
      Runtime.trap("Unauthorized: Can only view your own sensitive data");
    };

    tripleStore.values().toArray().filter(
      func(triple) {
        triple.subject == patient and triple.sensitive and canViewTriple(triple, caller, role);
      }
    );
  };
};
