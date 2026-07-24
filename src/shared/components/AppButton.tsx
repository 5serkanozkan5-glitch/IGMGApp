import { Button, ButtonProps } from "tamagui";

export default function AppButton(props: ButtonProps) {
  return (
    <Button
      bg="#006633"
      color="white"
      pressStyle={{
        opacity: 0.8,
      }}
      style={{ borderRadius: 12 }}
      height={48}
      {...props}
    />
  );
}