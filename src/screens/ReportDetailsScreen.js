// Screen 6: Report Details.
import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import RiskBadge from "../components/RiskBadge";
import { checkValue } from "../services/reportsService";
import { categoryLabel } from "../data/categories";
import { formatDate } from "../utils/timeAgo";
import { colors, font, radius, space } from "../theme";

export default function ReportDetailsScreen({ route }) {
  const { report } = route.params;
  const [summary, setSummary] = useState(null);
  const [summaryFailed, setSummaryFailed] = useState(false);

  // Total reports for this number or link. Loads once when the screen opens.
  useEffect(() => {
    let active = true;
    checkValue(report.type, report.value)
      .then((data) => active && setSummary(data))
      .catch(() => active && setSummaryFailed(true));
    return () => { active = false; };
  }, [report.type, report.value]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name={report.type === "phone" ? "call-outline" : "link-outline"} size={24} color={colors.primary} />
          <Text style={styles.value} selectable>{report.value}</Text>
        </View>

        {summary && <View style={{ marginTop: space.md }}><RiskBadge risk={summary.risk} size="small" /></View>}
        <Text style={styles.total}>
          {summary
            ? `Reported by ${summary.count} ${summary.count === 1 ? "person" : "people"} in total.`
            : summaryFailed
            ? "Could not load the total. Check your internet."
            : "Loading total reports..."}
        </Text>

        <Text style={styles.label}>Type of scam</Text>
        <Text style={styles.text}>{categoryLabel(report.category)}</Text>

        <Text style={styles.label}>Reported on</Text>
        <Text style={styles.text}>{formatDate(report.createdAt)}</Text>

        <Text style={styles.label}>What happened</Text>
        <Text style={styles.text}>{report.description}</Text>

        {report.isSample && <Text style={styles.sample}>This is a sample report for the demo.</Text>}
      </View>
      <Text style={styles.note}>Reports come from ScamShield users and are not checked by the police or any company. Use them as a warning, not as proof.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  container: { padding: space.md, paddingBottom: space.xl },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: space.md },
  row: { flexDirection: "row", alignItems: "center" },
  value: { flex: 1, fontSize: font.heading, fontWeight: "700", color: colors.text, marginLeft: space.sm },
  total: { fontSize: font.small, color: colors.textMuted, marginTop: space.sm },
  label: { fontSize: font.small, fontWeight: "700", color: colors.textMuted, marginTop: space.lg },
  text: { fontSize: font.body, color: colors.text, marginTop: space.xs, lineHeight: 24 },
  sample: { fontSize: font.small, fontStyle: "italic", color: colors.textMuted, marginTop: space.lg },
  note: { fontSize: 13, color: colors.textMuted, marginTop: space.md, lineHeight: 19 },
});
