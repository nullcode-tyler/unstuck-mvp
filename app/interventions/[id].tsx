import { useMemo, useState } from "react";
import { ScrollView, Text, Pressable, View, Alert } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { interventions } from "../../data/interventions";
import { logCompletion } from "../../lib/completions";

export default function InterventionDetailScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const id = params.id;

  const [saving, setSaving] = useState(false);

  const intervention = useMemo(() => {
    if (!id) return undefined;
    return interventions.find((x) => x.id === id);
  }, [id]);

  if (!id || !intervention) {
    return (
      <View style={{ flex: 1, padding: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>Not found</Text>
        <Text>Unknown intervention id: {String(id)}</Text>
      </View>
    );
  }

  const interventionId = intervention.id;

  async function onComplete() {
    try {
      setSaving(true);
      await logCompletion(interventionId);
      Alert.alert("Logged", "Marked as complete.");
      router.back();
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>{intervention.title}</Text>
      <Text style={{ fontSize: 13 }}>
        {intervention.minutes} min · {intervention.tags.join(", ")}
      </Text>

      {intervention.steps.map((s, idx) => (
        <Text key={idx} style={{ fontSize: 16 }}>
          {idx + 1}. {s}
        </Text>
      ))}

      <Pressable
        onPress={onComplete}
        disabled={saving}
        style={{
          marginTop: 10,
          padding: 14,
          borderRadius: 10,
          backgroundColor: saving ? "#ccc" : "#ddd",
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "700" }}>
          {saving ? "Saving..." : "Mark complete"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}