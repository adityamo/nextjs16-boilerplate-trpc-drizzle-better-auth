import "server-only";

import {
  createTRPCOptionsProxy,
  unstable_createHydrateClient,
} from "@trpc/tanstack-react-query";

import { headers } from "next/headers";
import { cache } from "react";

import { appRouter, type AppRouter } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";
import { createQueryClient } from "./query-client";

/**
 * Create tRPC context for React Server Components.
 */
const createContext = cache(async () => {
  const heads = new Headers(await headers());
  heads.set("x-trpc-source", "rsc");

  return createTRPCContext({
    headers: heads,
  });
});

/**
 * Get a stable QueryClient instance per request.
 */
export const getQueryClient = cache(createQueryClient);

/**
 * Create tRPC options proxy.
 */
export const api = createTRPCOptionsProxy({
  ctx: createContext,
  router: appRouter,
  queryClient: getQueryClient,
});

/**
 * Hydrate prefetched queries into Client Components.
 */
export const HydrateClient = unstable_createHydrateClient(getQueryClient);
