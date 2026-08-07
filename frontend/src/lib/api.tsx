"use client";

import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { API_URL } from "./constants";
import type {
  User,
  Monument,
  AIReconstruction,
  EvidenceSource,
  TimelineEvent,
  ConfidenceResponse,
  AdminStats,
  ChatMessage,
} from "@/types";
import React from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

export const QueryClientProviderWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

// ── Fetch Wrapper ──────────────────────────────────────────────
const fetchApi = async <T = unknown,>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = "API request failed";
    try {
      const errorData = await response.json();
      errorMessage = errorData.detail || errorMessage;
    } catch {
      // Ignored
    }
    throw new Error(errorMessage);
  }

  return response.json() as Promise<T>;
};

// ── Auth API ───────────────────────────────────────────────────
export const loginApi = (email: string, password: string) =>
  fetchApi<{ access_token: string; user: User }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const signupApi = (name: string, email: string, password: string) =>
  fetchApi<{ access_token: string; user: User }>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });

export const googleDemoApi = (name: string, email: string) =>
  fetchApi<{ access_token: string; user: User }>("/api/auth/google-demo", {
    method: "POST",
    body: JSON.stringify({ name, email }),
  });

export const getMe = () => fetchApi<User>("/api/auth/me");

// ── Monuments API ──────────────────────────────────────────────
export interface MonumentFilters {
  state?: string;
  dynasty?: string;
  century?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

export const fetchMonuments = (filters?: MonumentFilters) => {
  const params = new URLSearchParams();
  if (filters?.state) params.set("state", filters.state);
  if (filters?.dynasty) params.set("dynasty", filters.dynasty);
  if (filters?.century) params.set("century", filters.century);
  if (filters?.search) params.set("search", filters.search);
  if (filters?.limit) params.set("limit", filters.limit.toString());
  if (filters?.offset) params.set("offset", filters.offset.toString());
  const qs = params.toString();
  return fetchApi<{ monuments: Monument[]; total: number }>(`/api/monuments${qs ? `?${qs}` : ""}`);
};

export const fetchMonumentBySlug = (slug: string) => fetchApi<Monument>(`/api/monuments/${slug}`);

export const createMonument = (data: Partial<Monument>) =>
  fetchApi<Monument>("/api/monuments", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateMonument = (id: number, data: Partial<Monument>) =>
  fetchApi<Monument>(`/api/monuments/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deleteMonument = (id: number) =>
  fetchApi(`/api/monuments/${id}`, { method: "DELETE" });

// ── Reconstructions API ────────────────────────────────────────
export const generateReconstruction = (monumentId: number) =>
  fetchApi<AIReconstruction>("/api/reconstructions/generate", {
    method: "POST",
    body: JSON.stringify({ monument_id: monumentId }),
  });

export const fetchReconstruction = (id: number) =>
  fetchApi<AIReconstruction>(`/api/reconstructions/${id}`);

export const fetchConfidence = (reconstructionId: number) =>
  fetchApi<ConfidenceResponse>(`/api/confidence/${reconstructionId}`);

export const approveReconstruction = (id: number) =>
  fetchApi<AIReconstruction>(`/api/reconstructions/${id}/approve`, { method: "PUT" });

export const approveElement = (reconstructionId: number, elementId: number) =>
  fetchApi(`/api/reconstructions/${reconstructionId}/elements/${elementId}/approve`, {
    method: "PUT",
  });

// ── Evidence API ───────────────────────────────────────────────
export const fetchEvidence = (monumentId: number, type?: string) => {
  const params = new URLSearchParams();
  if (type && type !== "all") params.set("type", type);
  const qs = params.toString();
  return fetchApi<EvidenceSource[]>(`/api/evidence/monument/${monumentId}${qs ? `?${qs}` : ""}`);
};

export const fetchEvidenceById = (id: number) =>
  fetchApi<EvidenceSource>(`/api/evidence/${id}`);

export const fetchEvidenceByElement = (elementId: number) =>
  fetchApi<EvidenceSource[]>(`/api/evidence/element/${elementId}`);

export const createEvidence = (data: Partial<EvidenceSource>) =>
  fetchApi<EvidenceSource>("/api/evidence", {
    method: "POST",
    body: JSON.stringify(data),
  });

// ── Timeline API ───────────────────────────────────────────────
export const fetchTimeline = (monumentId: number) =>
  fetchApi<TimelineEvent[]>(`/api/timeline/monument/${monumentId}`);

export const createTimelineEvent = (data: Partial<TimelineEvent>) =>
  fetchApi<TimelineEvent>("/api/timeline", {
    method: "POST",
    body: JSON.stringify(data),
  });

// ── Guide API ──────────────────────────────────────────────────
export interface ChatResponse {
  response: string;
  sources_used: { title: string; type: string }[];
  disclaimer_shown: boolean;
}

export const sendChatMessage = (
  monumentSlug: string,
  message: string,
  conversationHistory: ChatMessage[] = []
) =>
  fetchApi<ChatResponse>("/api/guide/chat", {
    method: "POST",
    body: JSON.stringify({
      monument_slug: monumentSlug,
      message,
      conversation_history: conversationHistory,
    }),
  });

// ── Admin API ──────────────────────────────────────────────────
export const fetchAdminStats = () => fetchApi<AdminStats>("/api/admin/stats");

export const fetchAdminUsers = () => fetchApi<User[]>("/api/admin/users");

export const updateUserRole = (userId: number, role: string) =>
  fetchApi(`/api/admin/users/${userId}/role`, {
    method: "PUT",
    body: JSON.stringify({ role }),
  });

export const deleteUser = (userId: number) =>
  fetchApi(`/api/admin/users/${userId}`, { method: "DELETE" });

// ── React Query Hooks ──────────────────────────────────────────
export const useMonuments = (filters?: MonumentFilters) =>
  useQuery({
    queryKey: ["monuments", filters],
    queryFn: () => fetchMonuments(filters),
  });

export const useMonument = (slug: string) =>
  useQuery({
    queryKey: ["monument", slug],
    queryFn: () => fetchMonumentBySlug(slug),
    enabled: !!slug,
  });

export const useConfidence = (reconstructionId: number | undefined) =>
  useQuery({
    queryKey: ["confidence", reconstructionId],
    queryFn: () => fetchConfidence(reconstructionId!),
    enabled: !!reconstructionId,
  });

export const useEvidence = (monumentId: number | undefined, type?: string) =>
  useQuery({
    queryKey: ["evidence", monumentId, type],
    queryFn: () => fetchEvidence(monumentId!, type),
    enabled: !!monumentId,
  });

export const useTimeline = (monumentId: number | undefined) =>
  useQuery({
    queryKey: ["timeline", monumentId],
    queryFn: () => fetchTimeline(monumentId!),
    enabled: !!monumentId,
  });

export const useAdminStats = () =>
  useQuery({
    queryKey: ["admin", "stats"],
    queryFn: fetchAdminStats,
  });

export const useAdminUsers = () =>
  useQuery({
    queryKey: ["admin", "users"],
    queryFn: fetchAdminUsers,
  });

// ── Mutations ──────────────────────────────────────────────────
export const useApproveReconstruction = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => approveReconstruction(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["confidence"] });
      qc.invalidateQueries({ queryKey: ["monument"] });
    },
  });
};

export const useApproveElement = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ reconstructionId, elementId }: { reconstructionId: number; elementId: number }) =>
      approveElement(reconstructionId, elementId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["confidence"] });
    },
  });
};

export const useUpdateUserRole = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, role }: { userId: number; role: string }) => updateUserRole(userId, role),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "users"] });
    },
  });
};

export const useDeleteUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: number) => deleteUser(userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "users"] });
    },
  });
};
