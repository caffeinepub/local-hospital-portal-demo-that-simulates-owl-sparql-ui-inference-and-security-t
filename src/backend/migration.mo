import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";

module {
  type OldUserProfile = {
    username : Text;
    role : Role;
  };

  type Role = {
    #admin;
    #user;
    #guest;
  };

  type OldTriple = {
    subject : Text;
    predicate : Text;
    obj : Text;
  };

  type OldActor = {
    initialTriples : [OldTriple];
    triples : Map.Map<Text, OldTriple>;
    userProfiles : Map.Map<Principal, OldUserProfile>;
  };

  type NewUserProfile = {
    username : Text;
    role : NewRole;
  };

  type NewRole = {
    #admin;
    #doctor;
    #nurse;
    #patient;
    #user;
    #guest;
  };

  type NewTriple = {
    subject : Text;
    predicate : Text;
    obj : Text;
    sensitive : Bool;
    owner : ?Text;
  };

  type AccessControl = {
    resourceId : Text;
    owner : Text;
    accessLevel : Text;
  };

  type NewActor = {
    userProfiles : Map.Map<Principal, NewUserProfile>;
    tripleStore : Map.Map<Text, NewTriple>;
    accessControlList : Map.Map<Text, List.List<AccessControl>>;
  };

  let initialTriples = [
    {
      subject = "patient1";
      predicate = "hasDiagnosis";
      obj = "diabetes";
      sensitive = true;
      owner = ?"patient1";
    },
    {
      subject = "doctor1";
      predicate = "memberOf";
      obj = "cardiology";
      sensitive = false;
      owner = null;
    },
    {
      subject = "nurse1";
      predicate = "memberOf";
      obj = "oncology";
      sensitive = false;
      owner = null;
    },
    {
      subject = "patient1";
      predicate = "hasAllergy";
      obj = "penicillin";
      sensitive = true;
      owner = ?"patient1";
    },
    {
      subject = "patient2";
      predicate = "hasDiagnosis";
      obj = "rare_disease";
      sensitive = true;
      owner = ?"patient2";
    },
    {
      subject = "nurse1";
      predicate = "canAccess";
      obj = "patient1";
      sensitive = false;
      owner = null;
    },
  ];

  let initialAccessControl = [
    { resourceId = "patient1"; owner = "doctor1"; accessLevel = "read" },
    { resourceId = "patient2"; owner = "admin"; accessLevel = "write" },
  ];

  public func run(old : OldActor) : NewActor {
    let userProfiles = old.userProfiles.map<Principal, OldUserProfile, NewUserProfile>(
      func(_principal, profile) {
        { profile with role = #user };
      }
    );

    let tripleStore = Map.fromIter<Text, NewTriple>(
      old.triples.entries().map(func((k, v)) { (k, { v with sensitive = false; owner = null }) }).concat(
        initialTriples.map(func(triple) { (triple.subject # "|" # triple.predicate # "|" # triple.obj, triple) }).values()
      ),
    );

    var accessControlList = Map.empty<Text, List.List<AccessControl>>();
    for (access in initialAccessControl.values()) {
      let existingList = switch (accessControlList.get(access.resourceId)) {
        case (null) { List.empty<AccessControl>() };
        case (?l) { l };
      };
      existingList.add(access);
      accessControlList.add(access.resourceId, existingList);
    };

    { userProfiles; tripleStore; accessControlList };
  };
};
