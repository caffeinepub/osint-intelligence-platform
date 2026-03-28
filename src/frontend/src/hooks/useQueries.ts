import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Investigation, Report } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllInvestigations() {
  const { actor, isFetching } = useActor();
  return useQuery<Investigation[]>({
    queryKey: ["investigations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllInvestigations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllReports() {
  const { actor, isFetching } = useActor();
  return useQuery<Report[]>({
    queryKey: ["reports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReports();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateInvestigation() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      notes,
      target,
    }: { title: string; notes: string; target: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createInvestigation(title, notes, target);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["investigations"] }),
  });
}

export function useDeleteInvestigation() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteInvestigation(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["investigations"] }),
  });
}

export function useCreateReport() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      moduleName,
      queryString,
      resultSummary,
    }: { moduleName: string; queryString: string; resultSummary: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createReport(moduleName, queryString, resultSummary);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reports"] }),
  });
}

export function useDeleteReport() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteReport(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reports"] }),
  });
}

export function useAddQueryHistory() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: ({
      moduleName,
      queryText,
    }: { moduleName: string; queryText: string }) => {
      if (!actor) return Promise.resolve();
      return actor.addQueryHistory(moduleName, queryText);
    },
  });
}
