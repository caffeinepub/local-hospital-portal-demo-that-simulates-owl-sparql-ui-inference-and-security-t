import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Triple {
    obj: string;
    subject: string;
    owner?: string;
    predicate: string;
    sensitive: boolean;
}
export interface UserProfile {
    username: string;
    role: Role;
}
export enum Role {
    patient = "patient",
    admin = "admin",
    doctor = "doctor",
    user = "user",
    guest = "guest",
    nurse = "nurse"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAccess(resourceId: string, owner: string, accessLevel: string): Promise<void>;
    addTriple(triple: Triple): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllTriples(): Promise<Array<Triple>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDepartmentMembers(department: string): Promise<Array<string>>;
    getSensitiveTriplesForPatient(patient: string): Promise<Array<Triple>>;
    getTriplesByPredicate(predicate: string): Promise<Array<Triple>>;
    getTriplesBySubject(subject: string): Promise<Array<Triple>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    queryTriples(_query: string): Promise<Array<Triple>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
