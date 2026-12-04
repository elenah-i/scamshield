import { View, Pressable, Text, StyleSheet } from "react-native";
import { colors, font, radius } from "../theme";

// The Phone / Link switch used on Home and Report Scam.
export default function TypeSwitch({ value, onChange }) {
  const options = [
    { id: "phone", label: "Phone number" },
    { id: "link", label: "Link" },
  ];
  return (
    <View style={styles.row} accessibilityRole="tablist">
      {options.map((o) => {
        const active = value === o.id;
        return (
          <Pressable
            key={o.id}
            onPress={() => onChange(o.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={[styles.option, active && styles.active]}
          >
            <Text style={[styles.text, active && styles.activeText]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", backgroundColor: colors.riskNoneBg, borderRadius: radius.md, padding: 4 },
  option: { flex: 1, minHeight: 44, alignItems: "center", justifyContent: "center", borderRadius: radius.sm },
  active: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  text: { fontSize: font.small, color: colors.textMuted, fontWeight: "600" },
  activeText: { color: colors.primary },
});
