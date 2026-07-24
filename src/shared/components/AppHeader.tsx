import { XStack, YStack } from "tamagui";
import AppText from "./AppText";

type Props = {
  title: string;
  subtitle?: string;
};

export default function AppHeader({
  title,
  subtitle,
}: Props) {
  return (
    <XStack
      style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}
    >
      <YStack>
        <AppText
          fontSize={30}
          fontWeight="700"
          color="#006633"
        >
          {title}
        </AppText>

        {subtitle ? (
          <AppText
            fontSize={14}
            color="#6B7280"
          >
            {subtitle}
          </AppText>
        ) : null}
      </YStack>
    </XStack>
  );
}