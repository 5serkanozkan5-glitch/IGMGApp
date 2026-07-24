import Radius from "@/theme/radius";
import { PropsWithChildren } from "react";
import { YStack, YStackProps } from "tamagui";

type Props = PropsWithChildren<YStackProps>;

export default function AppCard({
  children,
  ...props
}: Props) {
  return (
    <YStack
      bg="white"
      style={{ padding: 8, marginBottom: 8, borderRadius: Radius.lg }}
      borderWidth={1}
      borderColor="$border"
      gap={12}
      {...props}
    >
      {children}
    </YStack>
  );
}