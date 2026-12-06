// Screen 2: Home / Check a number or link (feature 2).
import { useLayoutEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable, Alert } from "react-native";
import AppButton from "../components/AppButton";
import TypeSwitch from "../components/TypeSwitch";
import RiskBadge from "../components/RiskBadge";
import StateMessage from "../components/StateMessage";
import { useAuth } from "../context/AuthContext";
import { cleanInput } from "../utils/normalize";
import { checkValue } from "../services/reportsService";
import { categoryLabel } from "../data/categories";
import { timeAgo } from "../utils/timeAgo";
import { colors, font, radius, space } from "../theme";

export default function HomeScreen({ navigation }) {
  const { user, logOut } = useAuth();
  const [type, setType] = useState("phone");
  const [input, setInput] = useState("");
  const [inputError, setInputError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [result, setResult] = useState(null);

  // Log out button in the header (section 5).
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={() =>
            Alert.alert("Log out?", "You will need your email and password to log in again.", [
              { text: "Cancel", style: "cancel" },
              { text: "Log out", style: "destructive", onPress: logOut },
            ])
          }
          style={{ paddingHorizontal: space.md, paddingVertical: space.sm }}
          accessibilityRole="button"
        >
          <Text style={{ color: colors.primary, fontSize: font.small, fontWeight: "700" }}>Log out</Text>
        </Pressable>
      ),
    });
  }, [navigation, logOut]);

  function changeType(newType) {
    setType(newType);
    setInput("");
    setInputError("");
    setStatus("idle");
    setResult(null);
  }

  async function handleCheck() {
    const { value, error } = cleanInput(type, input);
    setInputError(error || "");
    if (error) return;

    setStatus("loading");
    try {
      const data = await checkValue(type, value); // one read per tap, never in a loop
      setResult(data);
      setStatus("done");
    } catch (e) {
      setStatus("error");
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.greeting}>Hello{user?.displayName ? `, ${user.displayName}` : ""}</Text>
      <Text style={styles.intro}>Got a suspicious call, SMS or link? Check it before you reply, pay or click.</Text>

      <TypeSwitch value={type} onChange={changeType} />

      <TextInput
        style={[styles.input, !!inputError && { borderColor: colors.error }]}
        value={input}
        onChangeText={setInput}
        placeholder={type === "phone" ? "e.g. 0300 1234567" : "e.g. free-prize.com"}
        keyboardType={type === "phone" ? "phone-pad" : "url"}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        onSubmitEditing={handleCheck}
      />
      {!!inputError && <Text style={styles.inputError}>{inputError}</Text>}

      <AppButton title="Check" loadingTitle="Checking..." loading={status === "loading"} onPress={handleCheck} />

      {status === "error" && (
        <StateMessage kind="error" text="Could not connect. Check your internet and try again." actionTitle="Retry" onAction={handleCheck} />
      )}

      {status === "done" && result && (
        <ResultCard
          result={result}
          onOpenReport={(report) => navigation.navigate("ReportDetails", { report })}
          onReport={() => navigation.navigate("Report", { prefillType: type, prefillValue: input })}
        />
      )}
    </ScrollView>
  );
}

function ResultCard({ result, onOpenReport, onReport }) {
  const noReports = result.count === 0;
  return (
    <View style={styles.card}>
      <RiskBadge risk={result.risk} />
      <Text style={styles.value}>{result.value}</Text>

      {noReports ? (
        <>
          <Text style={styles.cardText}>No reports yet for this {result.type === "phone" ? "number" : "link"}. This does not mean it is safe.</Text>
          <AppButton title={`Report this ${result.type === "phone" ? "number" : "link"}`} variant="secondary" onPress={onReport} style={{ marginTop: space.md }} />
        </>
      ) : (
        <>
          <Text style={styles.cardText}>
            Reported by <Text style={styles.bold}>{result.count} {result.count === 1 ? "person" : "people"}</Text>. Most common: <Text style={styles.bold}>{categoryLabel(result.topCategory)}</Text>.
          </Text>
          <Text style={styles.subheading}>What people said</Text>
          {result.latest.map((r) => (
            <Pressable key={r.id} onPress={() => onOpenReport(r)} style={styles.quote} accessibilityRole="button">
              <Text style={styles.quoteText} numberOfLines={2}>{r.description}</Text>
              <Text style={styles.quoteMeta}>{timeAgo(r.createdAt)}</Text>
            </Pressable>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  container: { padding: space.md, paddingBottom: space.xl },
  greeting: { fontSize: font.title, fontWeight: "800", color: colors.text },
  intro: { fontSize: font.body, color: colors.textMuted, marginTop: space.xs, marginBottom: space.md, lineHeight: 24 },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    minHeight: 56,
    fontSize: 20,
    color: colors.text,
    marginTop: space.md,
    marginBottom: space.sm,
  },
  inputError: { color: colors.error, fontSize: font.small, marginBottom: space.sm },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: space.md, marginTop: space.lg },
  value: { fontSize: font.heading, fontWeight: "700", color: colors.text, marginTop: space.md },
  cardText: { fontSize: font.body, color: colors.text, marginTop: space.sm, lineHeight: 24 },
  bold: { fontWeight: "700" },
  subheading: { fontSize: font.small, fontWeight: "700", color: colors.textMuted, marginTop: space.lg, marginBottom: space.sm },
  quote: { borderLeftWidth: 3, borderLeftColor: colors.border, paddingLeft: space.md, paddingVertical: space.sm, marginBottom: space.sm },
  quoteText: { fontSize: font.body, color: colors.text, lineHeight: 23 },
  quoteMeta: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
});
