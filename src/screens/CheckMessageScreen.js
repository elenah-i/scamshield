// Screen 3: Check Message (feature 4). Works without internet. The message is never saved.
import { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView, Keyboard } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "../components/AppButton";
import { scanMessage } from "../utils/scanMessage";
import { colors, font, radius, space } from "../theme";

const SUMMARY = {
  none: { text: "No common red flags found. Still, never share your OTP or PIN.", color: colors.riskNone, bg: colors.riskNoneBg, icon: "help-circle-outline" },
  careful: { text: "1 red flag found. Be careful.", color: colors.riskSuspicious, bg: colors.riskSuspiciousBg, icon: "alert-circle-outline" },
  high: { text: "red flags found. This looks like a scam.", color: colors.riskScam, bg: colors.riskScamBg, icon: "warning-outline" },
};

export default function CheckMessageScreen() {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  function handleScan() {
    if (text.trim().length < 10) {
      setError("Paste the full message first.");
      setResult(null);
      return;
    }
    setError("");
    Keyboard.dismiss();
    setResult(scanMessage(text));
  }

  function handleClear() {
    setText("");
    setResult(null);
    setError("");
  }

  const summary = result ? SUMMARY[result.level] : null;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.intro}>Paste a suspicious SMS or WhatsApp message to look for common scam signs. The message stays on your phone and is not saved.</Text>

      <TextInput
        style={styles.input}
        value={text}
        onChangeText={(t) => { setText(t); if (result) setResult(null); }}
        placeholder="Paste the message here"
        multiline
        textAlignVertical="top"
      />
      {!!error && <Text style={styles.error}>{error}</Text>}

      <View style={styles.buttons}>
        <AppButton title="Scan message" onPress={handleScan} style={{ flex: 1 }} />
        {text.length > 0 && <AppButton title="Clear" variant="secondary" onPress={handleClear} style={{ marginLeft: space.sm, paddingHorizontal: space.lg }} />}
      </View>

      {result && (
        <View style={styles.results}>
          <View style={[styles.summary, { backgroundColor: summary.bg }]}>
            <Ionicons name={summary.icon} size={26} color={summary.color} />
            <Text style={[styles.summaryText, { color: summary.color }]}>
              {result.level === "high" ? `${result.flags.length} ${summary.text}` : summary.text}
            </Text>
          </View>

          {result.flags.map((flag) => (
            <View key={flag.id} style={styles.flag}>
              <Text style={styles.flagTitle}>{flag.title}</Text>
              <Text style={styles.flagWords}>Found: {flag.matches.map((m) => `"${m}"`).join(", ")}</Text>
              <Text style={styles.flagExplain}>{flag.explanation}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  container: { padding: space.md, paddingBottom: space.xl },
  intro: { fontSize: font.body, color: colors.textMuted, lineHeight: 24, marginBottom: space.md },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: space.md,
    minHeight: 160,
    fontSize: font.body,
    color: colors.text,
  },
  error: { color: colors.error, fontSize: font.small, marginTop: space.sm },
  buttons: { flexDirection: "row", marginTop: space.md },
  results: { marginTop: space.lg },
  summary: { flexDirection: "row", alignItems: "center", borderRadius: radius.md, padding: space.md },
  summaryText: { flex: 1, marginLeft: space.sm, fontSize: font.body, fontWeight: "700", lineHeight: 23 },
  flag: { backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: space.md, marginTop: space.sm },
  flagTitle: { fontSize: font.body, fontWeight: "700", color: colors.text },
  flagWords: { fontSize: font.small, color: colors.riskScam, marginTop: space.xs },
  flagExplain: { fontSize: font.small, color: colors.textMuted, marginTop: space.xs, lineHeight: 21 },
});
