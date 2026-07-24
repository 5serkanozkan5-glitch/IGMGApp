import { ScrollView } from 'tamagui';

import AppScreen from '@/shared/components/AppScreen';

import HomeHeader from './components/HomeHeader';
import LiveCard from './components/LiveCard';
import NewsCard from './components/NewsCard';
import PrayerCard from './components/PrayerCard';
import QuickActions from './components/QuickActions';

export default function HomeScreen() {
  return (
    <AppScreen>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />

        <PrayerCard />

        <LiveCard />

        <QuickActions />

        <NewsCard />
      </ScrollView>

    </AppScreen>
  );
}