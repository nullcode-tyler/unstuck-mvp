import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "completions:v1";

export type Completion = {
  interventionId: string;
  completedAt: string; // ISO string
};

export async function getCompletions(): Promise<Completion[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Completion[];
  } catch {
    return [];
  }
}

export async function logCompletion(interventionId: string): Promise<void> {
  const current = await getCompletions();
  const next: Completion[] = [
    { interventionId, completedAt: new Date().toISOString() },
    ...current,
  ];
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
}

export async function getCompletedTodayCount(): Promise<number> {
  const all = await getCompletions();
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth();
  const d = today.getDate();

  return all.filter((c) => {
    const t = new Date(c.completedAt);
    return t.getFullYear() === y && t.getMonth() === m && t.getDate() === d;
  }).length;
}

export async function clearCompletions(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}