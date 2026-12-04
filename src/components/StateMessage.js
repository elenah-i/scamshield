import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "./AppButton";
import { colors, font, space } from "../theme";

// Loading, empty and error messages (section 6.3), so every screen handles them the same way.
// kind: "loading" | "empty" | "error"
export default function StateMessage({ kind, text, actionTitle, onAction }) {
  return (
    <View style={styles.box}>
      {kind === "loading" && <ActivityIndicator size="large" color={colors.primary} />}
      {kind === "empty" && <Ionicons name="file-tray-outline" size={36} color={colors.textMuted} />}
      {kind === "error" && <Ionicons name="cloud-offline-outline" size={36} color={colors.error} />}
      {!!text && <Text style={[styles.text, kind === "error" && { color: colors.error }]}>{text}</Text>}
      {!!actionTitle && <AppButton title={actionTitle} onPress={onAction} variant="secondary" style={{ marginTop: space.md, alignSelf: "stretch" }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: "center", padding: space.lg },
  text: { fontSize: font.body, color: colors.textMuted, textAlign: "center", marginTop: space.sm, lineHeight: 24 },
});
