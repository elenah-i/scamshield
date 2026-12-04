import { Pressable, Text, ActivityIndicator, StyleSheet } from "react-native";
import { colors, font, radius, space } from "../theme";

// Big, easy-to-press button. variant: "primary" (filled) or "secondary" (outlined).
export default function AppButton({ title, onPress, loading = false, loadingTitle, disabled = false, variant = "primary", style }) {
  const isPrimary = variant === "primary";
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && !isDisabled && { opacity: 0.85 },
        isDisabled && { opacity: 0.55 },
        style,
      ]}
    >
      {loading && <ActivityIndicator color={isPrimary ? "#fff" : colors.primary} style={{ marginRight: space.sm }} />}
      <Text style={[styles.text, { color: isPrimary ? "#fff" : colors.primary }]}>
        {loading && loadingTitle ? loadingTitle : title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.primary },
  text: { fontSize: font.body, fontWeight: "700" },
});
