// Screen 1: Login / Sign Up (feature 1).
import { useState } from "react";
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "../components/AppButton";
import { useAuth } from "../context/AuthContext";
import { colors, font, radius, space } from "../theme";

export default function LoginScreen() {
  const { signUp, logIn } = useAuth();
  const [mode, setMode] = useState("login"); // "login" or "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit() {
    setError("");
    if (isSignup && !name.trim()) return setError("Enter your name.");
    if (!email.trim()) return setError("Enter your email.");
    if (!password) return setError("Enter your password.");

    setLoading(true);
    try {
      if (isSignup) await signUp(name, email, password);
      else await logIn(email, password);
      // No navigation needed: when the user changes, AppNavigator shows the main app.
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  }

  function switchMode() {
    setMode(isSignup ? "login" : "signup");
    setError("");
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.brand}>
          <Ionicons name="shield-checkmark" size={56} color={colors.primary} />
          <Text style={styles.appName}>ScamShield</Text>
          <Text style={styles.tagline}>Check a number or link before you trust it.</Text>
        </View>

        <Text style={styles.heading}>{isSignup ? "Create an account" : "Log in"}</Text>

        {isSignup && (
          <>
            <Text style={styles.label}>Name</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Your name" autoCapitalize="words" />
          </>
        )}

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder={isSignup ? "At least 6 characters" : "Your password"}
          secureTextEntry
        />

        {!!error && <Text style={styles.error}>{error}</Text>}

        <AppButton
          title={isSignup ? "Create account" : "Log in"}
          loadingTitle={isSignup ? "Creating account..." : "Logging in..."}
          loading={loading}
          onPress={handleSubmit}
          style={{ marginTop: space.md }}
        />

        <Pressable onPress={switchMode} style={styles.switch} accessibilityRole="button">
          <Text style={styles.switchText}>
            {isSignup ? "Already have an account? Log in" : "New here? Create an account"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, paddingTop: 72 },
  brand: { alignItems: "center", marginBottom: space.xl },
  appName: { fontSize: 32, fontWeight: "800", color: colors.primaryDark, marginTop: space.sm },
  tagline: { fontSize: font.body, color: colors.textMuted, marginTop: space.xs, textAlign: "center" },
  heading: { fontSize: font.heading, fontWeight: "700", color: colors.text, marginBottom: space.md },
  label: { fontSize: font.small, fontWeight: "600", color: colors.text, marginBottom: space.xs, marginTop: space.sm },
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
  error: { color: colors.error, fontSize: font.small, marginTop: space.md },
  switch: { alignItems: "center", padding: space.md, marginTop: space.sm },
  switchText: { color: colors.primary, fontSize: font.body, fontWeight: "600" },
});
