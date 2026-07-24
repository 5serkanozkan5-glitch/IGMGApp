import { defaultConfig } from "@tamagui/config/v5";
import { createTamagui } from "tamagui";
import { tokens } from "./src/theme/tokens";

const config = createTamagui({
  ...defaultConfig,
  tokens: {
    ...defaultConfig.tokens,
    ...tokens,
  },
});

export type AppConfig = typeof config;

declare module "tamagui" {
  interface TamaguiCustomConfig extends AppConfig {}
}

export default config;
