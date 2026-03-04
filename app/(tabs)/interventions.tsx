import { ScrollView, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { interventions } from "../../data/interventions";

export default function InterventionsTab() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Interventions</Text>

      {interventions.map((i) => (
        <Link
          key={i.id}
          href={{ pathname: "/interventions/[id]", params: { id: i.id } }}
          asChild
        >
          <Pressable
            style={{
              padding: 14,
              borderRadius: 10,
              backgroundColor: "#eee",
              gap: 6,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "700" }}>{i.title}</Text>
            <Text style={{ fontSize: 13 }}>
              {i.minutes} min · {i.tags.join(", ")}
            </Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}