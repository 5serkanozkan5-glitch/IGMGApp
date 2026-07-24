import { MaterialCommunityIcons } from "@expo/vector-icons";

export type QuickAction = {
  id: number;
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  route: string;
};

const quickActions: QuickAction[] = [
  {
    id: 1,
    title: "Hutba",
    icon: "book-open-page-variant",
    route: "/hutba",
  },
  {
    id: 2,
    title: "Live",
    icon: "radio",
    route: "/live",
  },
  {
    id: 3,
    title: "Veranstaltungen",
    icon: "calendar-month",
    route: "/events",
  },
  {
    id: 4,
    title: "Einstellungen",
    icon: "cog",
    route: "/settings",
  },
];

export default quickActions;