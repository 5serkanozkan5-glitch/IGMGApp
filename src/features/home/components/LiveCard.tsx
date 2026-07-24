import { YStack } from 'tamagui';

import AppButton from '@/shared/components/AppButton';
import AppCard from '@/shared/components/AppCard';
import AppText from '@/shared/components/AppText';

export default function LiveCard() {
  return (
    <AppCard>
      <YStack gap="$sm">

        <AppText fontWeight="700">
          🎙 Live Hutba
        </AppText>

        <AppText>
          Keine Liveübertragung
        </AppText>

        <AppButton>
          Zuhören
        </AppButton>

      </YStack>
    </AppCard>
  );
}