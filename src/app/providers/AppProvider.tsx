import { PropsWithChildren } from "react";
import { TamaguiProvider } from "tamagui";

import config from "../../../tamagui.config";

type Props = PropsWithChildren;

export default function AppProvider({ children }: Props) {
  return (
    <TamaguiProvider config={config} defaultTheme="light">
      {children}
    </TamaguiProvider>
  );
}
