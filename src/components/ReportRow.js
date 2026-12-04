import { Pressable, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { categoryLabel } from "../data/categories";
import { timeAgo } from "../utils/timeAgo";
import { colors, font, radius, space } from "../theme";

// One report in the Scam Feed list.
export default function ReportRow({ report, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.row, pressed && { opacity: 0.8 }]}>
      <Ionicons name={report.type === "phone" ? "call-outline" : "link-outline"} size={22} color={colors.primary} style={{ marginTop: 2 }} />
      <View style={styles.middle}>
        <Text style={styles.value} numberOfLines={1}>{report.value}</Text>
        <Text style={styles.meta}>
          {categoryLabel(report.category)}, {timeAgo(report.createdAt).toLowerCase()}
        </Text>
        {report.isSample && <Text style={styles.sample}>Sample</Text>}
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.md,
    marginBottom: space.sm,
  },
  middle: { flex: 1, marginHorizontal: space.md },
  value: { fontSize: font.body, fontWeight: "700", color: colors.text },
  meta: { fontSize: font.small, color: colors.textMuted, marginTop: 2 },
  sample: { fontSize: 13, color: colors.textMuted, marginTop: 4, fontStyle: "italic" },
});
