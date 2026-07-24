import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme, YStack } from "tamagui";

import AppCard from "@/shared/components/AppCard";
import AppText from "@/shared/components/AppText";

type Props = {
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
};

export default function QuickActionCard({
  title,
  icon,
}: Props) {

  const theme = useTheme()
  return (
    <AppCard
      width={150}
      height={130}
      style={{ justifyContent: 'center', alignItems: 'center', marginBottom: 8 }}
    >
      <YStack
        style={{ alignItems: 'center', gap: '$3' }}
      >
        <MaterialCommunityIcons
          name={icon}
          size={34}
          color={theme.primary.get()}
        />

        <AppText
          style={{ fontWeight: '600', textAlign: 'center' }}
        >
          {title}
        </AppText>
      </YStack>
    </AppCard>
  );
}