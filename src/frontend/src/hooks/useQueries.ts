import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Triple, UserProfile, UserRole } from '../backend';

export function useGetCallerUserProfile() {
    const { actor, isFetching: actorFetching } = useActor();

    const query = useQuery<UserProfile | null>({
        queryKey: ['currentUserProfile'],
        queryFn: async () => {
            if (!actor) throw new Error('Actor not available');
            return actor.getCallerUserProfile();
        },
        enabled: !!actor && !actorFetching,
        retry: false,
    });

    return {
        ...query,
        isLoading: actorFetching || query.isLoading,
        isFetched: !!actor && query.isFetched,
    };
}

export function useSaveCallerUserProfile() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (profile: UserProfile) => {
            if (!actor) throw new Error('Actor not available');
            return actor.saveCallerUserProfile(profile);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
        },
    });
}

export function useGetCallerUserRole() {
    const { actor, isFetching: actorFetching } = useActor();

    return useQuery<UserRole>({
        queryKey: ['currentUserRole'],
        queryFn: async () => {
            if (!actor) throw new Error('Actor not available');
            return actor.getCallerUserRole();
        },
        enabled: !!actor && !actorFetching,
        retry: false,
    });
}

export function useGetAllTriples() {
    const { actor, isFetching: actorFetching } = useActor();

    return useQuery<Triple[]>({
        queryKey: ['allTriples'],
        queryFn: async () => {
            if (!actor) throw new Error('Actor not available');
            return actor.getAllTriples();
        },
        enabled: !!actor && !actorFetching,
        retry: false,
    });
}

export function useGetTriplesBySubject() {
    const { actor } = useActor();

    return useMutation({
        mutationFn: async (subject: string) => {
            if (!actor) throw new Error('Actor not available');
            return actor.getTriplesBySubject(subject);
        },
    });
}

export function useGetTriplesByPredicate() {
    const { actor } = useActor();

    return useMutation({
        mutationFn: async (predicate: string) => {
            if (!actor) throw new Error('Actor not available');
            return actor.getTriplesByPredicate(predicate);
        },
    });
}

export function useGetDepartmentMembers() {
    const { actor } = useActor();

    return useMutation({
        mutationFn: async (department: string) => {
            if (!actor) throw new Error('Actor not available');
            return actor.getDepartmentMembers(department);
        },
    });
}

export function useQueryTriples() {
    const { actor } = useActor();

    return useMutation({
        mutationFn: async (query: string) => {
            if (!actor) throw new Error('Actor not available');
            return actor.queryTriples(query);
        },
    });
}
