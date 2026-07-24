import { Image } from "expo-image";
import { YStack } from "tamagui";

type Props = {
  size?: number;
};

export default function AppLogo({
  size = 96,
}: Props) {
  return (
    <YStack
      style={{ justifyContent: 'center', alignItems: 'center' }}
    >
      <Image
        source={require("@/assets/images/logo.png")}
        style={{
          width: size,
          height: size,
        }}
        contentFit="contain"
      />
    </YStack>
  );
}