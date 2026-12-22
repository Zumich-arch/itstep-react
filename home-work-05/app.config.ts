import type { ExpoConfig } from "expo/config";

const environments = {
  development: { suffix: ".dev", label: " Dev", scheme: "-dev", icon: "dev" },
  preview: { suffix: ".preview", label: " Preview", scheme: "-preview", icon: "preview" },
  production: { suffix: "", label: "", scheme: "", icon: "production" },
} as const;

const appEnv = process.env.APP_ENV || process.env.EAS_BUILD_PROFILE || "development";
if (appEnv !== "development" && appEnv !== "preview" && appEnv !== "production") {
  throw new Error("APP_ENV must be development, preview or production.");
}
const variant = environments[appEnv];
const projectId = process.env.EAS_PROJECT_ID || process.env.EAS_BUILD_PROJECT_ID;
const bundleId = "com.pv511.hw05" + variant.suffix;

export default {
  name: "Мої завдання" + variant.label,
  slug: "pv511-todo-05",
  owner: process.env.EAS_PROJECT_OWNER || undefined,
  version: "4.0.0",
  orientation: "portrait",
  icon: "./assets/images/icons/" + variant.icon + ".png",
  scheme: "pv511-todo-05" + variant.scheme,
  userInterfaceStyle: "automatic",
  plugins: ["expo-router"],
  ios: { bundleIdentifier: bundleId, supportsTablet: true },
  android: { package: bundleId },
  web: { bundler: "metro", output: "single" },
  ...(projectId ? {
    runtimeVersion: { policy: "appVersion" },
    updates: { url: "https://u.expo.dev/" + projectId },
    extra: { eas: { projectId } },
  } : { updates: { enabled: false } }),
} satisfies ExpoConfig;
