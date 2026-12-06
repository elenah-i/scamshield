// Screen 4: Report Scam (feature 3).
import { useEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from "react-native";
import AppButton from "../components/AppButton";
import TypeSwitch from "../components/TypeSwitch";
import Chip from "../components/Chip";
import { useAuth } from "../context/AuthContext";
import { cleanInput } from "../utils/normalize";
import { submitReport } from "../services/reportsService";
import { CATEGORIES } from "../data/categories";
import { colors, font, radius, space } from "../theme";

const MIN_DESCRIPTION = 10;

export default function ReportScreen({ navigation, route }) {
  const { user } = useAuth();
  const [type, setType] = useState("phone");
  const [value, setValue] = useState("");
  const [category, setCategory] = useState(null);
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // When the user taps "Report this number" on Home, the value arrives here already filled in.
  useEffect(() => {
    if (route.params?.prefillValue) {
      setType(route.params.prefillType || "phone");
      setValue(route.params.prefillValue);
      setErrors({});
      setFormError("");
      navigation.setParams({ prefillValue: undefined, prefillType: undefined }); // use it only once
    }
  }, [route.params?.prefillValue]);

  function resetForm() {
    setValue("");
    setCategory(null);
    setDescription("");
    setErrors({});
    setFormError("");
  }

  async function handleSubmit() {
    setFormError("");
    const cleaned = cleanInput(type, value);
    const newErrors = {};
    if (cleaned.error) newErrors.value = cleaned.error;
    if (!category) newErrors.category = "Pick a category.";
    if (description.trim().length < MIN_DESCRIPTION) newErrors.description = `Write at least ${MIN_DESCRIPTION} characters about what happened.`;
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitReport({ type, value: cleaned.value, category, description, userId: user.uid });
      setSubmitting(false);
      resetForm();
      Alert.alert("Report submitted", "Thank you. Your report helps protect other people.", [
        { text: "See the feed", onPress: () => navigation.navigate("Feed") },
      ]);
    } catch (e) {
      setSubmitting(false);
      // The form keeps everything the user typed, so nothing has to be typed again (6.3).
      if (e.code === "already-reported") setFormError("You have already reported this. Each person can report a number or link once.");
      else setFormError("Could not connect. Check your internet and try again.");
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={90}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>What are you reporting?</Text>
        <TypeSwitch value={type} onChange={(t) => { setType(t); setErrors({}); }} />

        <Text style={styles.label}>{type === "phone" ? "Phone number" : "Link"}</Text>
        <TextInput
          style={[styles.input, !!errors.value && styles.inputError]}
          value={value}
          onChangeText={setValue}
          placeholder={type === "phone" ? "e.g. 0300 1234567" : "e.g. free-prize.com"}
          keyboardType={type === "phone" ? "phone-pad" : "url"}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {!!errors.value && <Text style={styles.error}>{errors.value}</Text>}

        <Text style={styles.label}>Type of scam</Text>
        <View style={styles.chips}>
          {CATEGORIES.map((c) => (
            <Chip key={c.id} label={c.label} selected={category === c.id} onPress={() => setCategory(c.id)} />
          ))}
        </View>
        {!!errors.category && <Text style={styles.error}>{errors.category}</Text>}

        <Text style={styles.label}>What happened?</Text>
        <TextInput
          style={[styles.input, styles.multiline, !!errors.description && styles.inputError]}
          value={description}
          onChangeText={setDescription}
          placeholder="e.g. Said I won a prize and asked for a fee to receive it."
          multiline
          maxLength={300}
          textAlignVertical="top"
        />
        <Text style={styles.counter}>{description.trim().length}/300</Text>
        {!!errors.description && <Text style={styles.error}>{errors.description}</Text>}

        <Text style={styles.privacy}>Your name and email are not shown with your report.</Text>

        {!!formError && <Text style={[styles.error, { marginBottom: space.sm }]}>{formError}</Text>}

        <AppButton title="Submit report" loadingTitle="Submitting..." loading={submitting} onPress={handleSubmit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  container: { padding: space.md, paddingBottom: space.xl },
  label: { fontSize: font.body, fontWeight: "700", color: colors.text, marginTop: space.md, marginBottom: space.sm },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    minHeight: 52,
    fontSize: font.body,
    color: colors.text,
  },
  multiline: { minHeight: 120, paddingTop: space.md },
  inputError: { borderColor: colors.error },
  chips: { flexDirection: "row", flexWrap: "wrap" },
  counter: { alignSelf: "flex-end", fontSize: 13, color: colors.textMuted, marginTop: space.xs },
  error: { color: colors.error, fontSize: font.small, marginTop: space.xs },
  privacy: { fontSize: font.small, color: colors.textMuted, marginTop: space.md, marginBottom: space.md },
});
