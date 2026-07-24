import { YStack } from 'tamagui';

import AppCard from '@/shared/components/AppCard';
import AppText from '@/shared/components/AppText';

export default function PrayerCard() {
  return (
    <AppCard>
      <YStack gap="$xs">
        <AppText fontWeight="700">
          🕌 Gebetszeiten
        </AppText>

        <AppText>München</AppText>

        <AppText>Fajr 04:28</AppText>

        <AppText>Dhuhr 13:18</AppText>

        <AppText>Asr 17:25</AppText>

        <AppText>Maghrib 21:12</AppText>

        <AppText>Isha 22:45</AppText>
      </YStack>
    </AppCard>
  );
}