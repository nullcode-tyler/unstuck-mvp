import { useCallback, useState } from "react";
import { View, Text } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getCompletedTodayCount } from "../../lib/completions";

export default function HomeScreen() {
  const [doneToday, setDoneToday] = useState(0);

  useFocusEffect(
    useCallback(() => {
      getCompletedTodayCount().then(setDoneToday);
    }, [])
  );

  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 28, fontWeight: "700" }}>Get Unstuck — MVP</Text>
      <Text style={{ fontSize: 16 }}>Completed today: {doneToday}</Text>
      <Text style={{ fontSize: 14, opacity: 0.7 }}>
        Use the Interventions tab to pick one.
      </Text>
    </View>
  );
}