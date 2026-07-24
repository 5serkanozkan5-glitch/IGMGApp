import { XStack } from "tamagui";

import quickActions from "../data/quickActions";
import QuickActionCard from "./QuickActionCard";

export default function QuickActions() {
  return (
    <XStack
      style={{ justifyContent: 'space-between', gap: '$4', marginBottom: '$4' }}
      flexWrap="wrap"      
    >
      {quickActions.map((item) => (
        <QuickActionCard
          key={item.id}
          title={item.title}
          icon={item.icon}
        />
      ))}
    </XStack>
  );
}