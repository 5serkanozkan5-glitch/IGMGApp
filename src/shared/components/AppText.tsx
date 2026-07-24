import { Text, TextProps } from "tamagui";

export default function AppText({
  children,
  ...props
}: TextProps) {
  return (
    <Text
      color="$color"
      fontSize="$4"
      {...props}
    >
      {children}
    </Text>
  );
}