import AppScreen from "@/shared/components/AppScreen";
import AppText from "@/shared/components/AppText";
import { YStack } from "tamagui";

export default function SplashScreen() {
  return (
    <AppScreen>
      <YStack
        flex={1}
        justifyContent="center"
        alignItems="center"
      >
        <AppText
          fontSize={34}
          fontWeight="700"
          color="$primary"
        >
          IGMG APP
        </AppText>

        <AppText marginTop="$sm">
          Islamische Gemeinschaft
        </AppText>
      </YStack>
    </AppScreen>
  );
}