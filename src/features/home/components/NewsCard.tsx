import AppCard from '@/shared/components/AppCard';
import AppText from '@/shared/components/AppText';

export default function NewsCard() {
  return (
    <AppCard>
      <AppText fontWeight="700">
        Neuigkeiten
      </AppText>

      <AppText style={{ marginTop: '$sm' }}>
        Willkommen bei der IGMG App.
      </AppText>
    </AppCard>
  );
}