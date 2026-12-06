// Screen 5: Scam Feed (feature 5).
import { useCallback, useState } from "react";
import { View, FlatList, ScrollView, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Chip from "../components/Chip";
import ReportRow from "../components/ReportRow";
import StateMessage from "../components/StateMessage";
import { getFeed } from "../services/reportsService";
import { CATEGORIES } from "../data/categories";
import { colors, space } from "../theme";

export default function FeedScreen({ navigation }) {
  const [category, setCategory] = useState("all");
  const [reports, setReports] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | done | error
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (isPullToRefresh = false) => {
    if (isPullToRefresh) setRefreshing(true);
    else setStatus("loading");
    try {
      const data = await getFeed(category);
      setReports(data);
      setStatus("done");
    } catch (e) {
      setStatus("error");
    } finally {
      setRefreshing(false);
    }
  }, [category]);

  // Loads once each time the Feed tab is opened, or when the category changes.
  // Not on every render: this keeps Firestore reads low later (see 7.4).
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  function emptyText() {
    return category === "all" ? "No reports yet. Be the first to report a scam." : "No reports in this category yet.";
  }

  return (
    <View style={styles.screen}>
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <Chip label="All" selected={category === "all"} onPress={() => setCategory("all")} />
          {CATEGORIES.map((c) => (
            <Chip key={c.id} label={c.label} selected={category === c.id} onPress={() => setCategory(c.id)} />
          ))}
        </ScrollView>
      </View>

      {status === "loading" && <StateMessage kind="loading" text="Loading reports..." />}
      {status === "error" && (
        <StateMessage kind="error" text="Could not connect. Check your internet and try again." actionTitle="Retry" onAction={() => load()} />
      )}
      {status === "done" && (
        <FlatList
          data={reports}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ReportRow report={item} onPress={() => navigation.navigate("ReportDetails", { report: item })} />}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <StateMessage
              kind="empty"
              text={emptyText()}
              actionTitle={category === "all" ? "Report a scam" : undefined}
              onAction={() => navigation.navigate("Report")}
            />
          }
          refreshing={refreshing}
          onRefresh={() => load(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  chips: { paddingHorizontal: space.md, paddingTop: space.md, paddingBottom: space.sm },
  list: { padding: space.md, paddingTop: space.xs, flexGrow: 1 },
});
