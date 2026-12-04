import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, font, radius } from "../theme";

const STYLES = {
  none: { color: colors.riskNone, bg: colors.riskNoneBg, icon: "help-circle-outline" },
  suspicious: { color: colors.riskSuspicious, bg: colors.riskSuspiciousBg, icon: "alert-circle-outline" },
  scam: { color: colors.riskScam, bg: colors.riskScamBg, icon: "warning-outline" },
};

// The coloured risk band at the top of a result card. Uses icon + text, not only colour.
export default function RiskBadge({ risk, size = "large" }) {
  const s = STYLES[risk.key];
  const large = size === "large";
  return (
    <View style={[styles.badge, { backgroundColor: s.bg }, large && styles.large]}>
      <Ionicons name={s.icon} size={large ? 26 : 16} color={s.color} />
      <Text style={[styles.text, { color: s.color }, large && styles.largeText]}>{risk.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start", borderRadius: radius.sm, paddingVertical: 4, paddingHorizontal: 8 },
  large: { alignSelf: "stretch", paddingVertical: 12, paddingHorizontal: 14 },
  text: { marginLeft: 6, fontSize: font.small, fontWeight: "700" },
  largeText: { fontSize: font.heading },
});
