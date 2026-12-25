import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.tracmodel.modeler",
  appName: "TracModel",
  webDir: "dist",
  android: { allowMixedContent: false },
  backgroundColor: "#14161a",
};

export default config;
