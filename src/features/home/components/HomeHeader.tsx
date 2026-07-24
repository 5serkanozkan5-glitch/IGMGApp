import { YStack } from 'tamagui';

import AppText from '@/shared/components/AppText';

export default function HomeHeader() {
  return (
    <YStack 
      style={{ marginBottom: '$lg' }}
    >
      <AppText
        color="$primary"
        fontSize={30}
        fontWeight="700"
      >
        IGMG
      </AppText>

      <AppText color="$gray10">
        Willkommen
      </AppText>
    </YStack>
  );
}