import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

const mockClient = { auth: {} };

const createClientMock = vi.hoisted(() => vi.fn(() => mockClient));

vi.mock("@supabase/supabase-js", () => ({
  createClient: createClientMock,
}));

// Import after mocking.
import { getSupabaseClient, resetSupabaseClient } from "./supabase-client";

describe("getSupabaseClient", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    resetSupabaseClient();
    createClientMock.mockClear();
    process.env = { ...originalEnv };
    delete (process.env as NodeJS.ProcessEnv).VITE_SUPABASE_URL;
    delete (process.env as NodeJS.ProcessEnv).VITE_SUPABASE_ANON_KEY;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("creates a Supabase client with environment configuration", () => {
    (process.env as NodeJS.ProcessEnv).VITE_SUPABASE_URL = "https://example.supabase.co";
    (process.env as NodeJS.ProcessEnv).VITE_SUPABASE_ANON_KEY = "anon-key";

    const client = getSupabaseClient();

    expect(createClientMock).toHaveBeenCalledTimes(1);
    expect(createClientMock).toHaveBeenCalledWith(
      "https://example.supabase.co",
      "anon-key",
      expect.objectContaining({
        auth: expect.objectContaining({
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        }),
      }),
    );

    const secondCallClient = getSupabaseClient();
    expect(createClientMock).toHaveBeenCalledTimes(1);
    expect(secondCallClient).toBe(client);
  });

  it("throws when configuration is missing", () => {
    expect(() => getSupabaseClient()).toThrowError(
      "Missing required environment variable: VITE_SUPABASE_URL",
    );
  });
});
