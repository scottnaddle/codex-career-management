const isViteEnvAvailable = () =>
  typeof import.meta !== "undefined" &&
  typeof import.meta.env !== "undefined";

const getFromImportMeta = (key: string) => {
  if (!isViteEnvAvailable()) {
    return undefined;
  }

  const value = import.meta.env[key as keyof ImportMetaEnv];
  return typeof value === "string" ? value : undefined;
};

const getFromProcessEnv = (key: string) => {
  if (typeof process === "undefined" || !process.env) {
    return undefined;
  }

  const value = process.env[key];
  return typeof value === "string" ? value : undefined;
};

export function getEnvVariable(key: string, options?: { required?: boolean }) {
  const value = getFromImportMeta(key) ?? getFromProcessEnv(key);

  if (options?.required && !value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

export function resolveSupabaseEnv() {
  const url = getEnvVariable("VITE_SUPABASE_URL", { required: true })!;
  const anonKey = getEnvVariable("VITE_SUPABASE_ANON_KEY", { required: true })!;

  return {
    url,
    anonKey,
  };
}
