import { PropsWithChildren } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { YStack } from "tamagui";

type Props = PropsWithChildren;

export default function AppScreen({
  children,
}: Props) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <YStack
        flex={1}
        bg="#F7F8FA"
        style={{ padding: 16 }}
      >
        {children}
      </YStack>
    </SafeAreaView>
  );
}