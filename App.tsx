import React, { useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from "react-native";
import { Task } from "./src/types";
import TaskItem from "./src/components/TaskItem";
import StatCard from "./src/components/StatCard";
import EmptyState from "./src/components/EmptyState";

const INITIAL_TASKS: Task[] = [
  { id: "1", text: "Set up React Native Expo project", completed: true, createdAt: Date.now() - 5000 },
  { id: "2", text: "Install NativeWind for styling", completed: true, createdAt: Date.now() - 4000 },
  { id: "3", text: "Build Task List Screen UI", completed: false, createdAt: Date.now() - 3000 },
  { id: "4", text: "Implement add & delete task actions", completed: false, createdAt: Date.now() - 2000 },
  { id: "5", text: "Add statistics panel at the top", completed: false, createdAt: Date.now() - 1000 },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [inputText, setInputText] = useState("");
  const inputRef = useRef<TextInput>(null);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  const handleAddTask = useCallback(() => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      Alert.alert("Empty task", "Please enter a task before adding.");
      return;
    }
    const newTask: Task = {
      id: Date.now().toString(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    setInputText("");
    inputRef.current?.blur();
  }, [inputText]);

  const handleToggle = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const handleDeleteTask = useCallback(
    (id: string) => {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;
      Alert.alert(
        "Delete task?",
        `"${task.text}" will be permanently removed.`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => setTasks((prev) => prev.filter((t) => t.id !== id)),
          },
        ],
        { cancelable: true }
      );
    },
    [tasks]
  );

  const handleMarkAllDone = useCallback(() => {
    if (tasks.length === 0) return;
    setTasks((prev) => prev.map((t) => ({ ...t, completed: true })));
  }, [tasks]);

  const handleClearCompleted = useCallback(() => {
    const count = tasks.filter((t) => t.completed).length;
    if (count === 0) {
      Alert.alert("No completed tasks", "There are no completed tasks to clear.");
      return;
    }
    Alert.alert(
      "Clear completed?",
      `${count} completed task${count > 1 ? "s" : ""} will be permanently removed.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => setTasks((prev) => prev.filter((t) => !t.completed)),
        },
      ],
      { cancelable: true }
    );
  }, [tasks]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View style={{ backgroundColor: "#1e293b", paddingHorizontal: 16, paddingTop: 16, paddingBottom: 14, borderBottomWidth: 0.5, borderBottomColor: "#334155" }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <View>
              <Text style={{ color: "#f1f5f9", fontSize: 22, fontWeight: "700", letterSpacing: -0.5 }}>TaskFlow</Text>
              <Text style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>Stay focused, get things done</Text>
            </View>
            <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#38bdf822", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#38bdf844" }}>
              <Text style={{ color: "#38bdf8", fontSize: 18 }}>✓</Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <StatCard label="Total" value={totalTasks} valueColor="#94a3b8" />
            <StatCard label="Done" value={completedTasks} valueColor="#34d399" />
            <StatCard label="Pending" value={pendingTasks} valueColor="#fb923c" />
          </View>
        </View>

        {/* Bulk Actions */}
        <View style={{ backgroundColor: "#1e293b", flexDirection: "row", paddingHorizontal: 12, paddingVertical: 8, gap: 8, borderBottomWidth: 0.5, borderBottomColor: "#334155" }}>
          <TouchableOpacity onPress={handleMarkAllDone} activeOpacity={0.7} style={{ flex: 1, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: "#334155", alignItems: "center" }}>
            <Text style={{ color: "#94a3b8", fontSize: 12, fontWeight: "600" }}>Mark all done</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleClearCompleted} activeOpacity={0.7} style={{ flex: 1, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: "#7f1d1d", alignItems: "center" }}>
            <Text style={{ color: "#f87171", fontSize: 12, fontWeight: "600" }}>Clear completed</Text>
          </TouchableOpacity>
        </View>

        {/* Task List */}
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TaskItem task={item} onToggle={handleToggle} onDelete={handleDeleteTask} />
            )}
            style={{ flex: 1, backgroundColor: "#0f172a" }}
            contentContainerStyle={{ paddingBottom: 8 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          />
        )}

        {/* Add Task Bar */}
        <View style={{ backgroundColor: "#1e293b", flexDirection: "row", paddingHorizontal: 12, paddingVertical: 12, paddingBottom: Platform.OS === "android" ? 16 : 12, gap: 8, borderTopWidth: 0.5, borderTopColor: "#334155" }}>
          <TextInput
            ref={inputRef}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Add a new task..."
            placeholderTextColor="#475569"
            onSubmitEditing={handleAddTask}
            returnKeyType="done"
            maxLength={100}
            style={{ flex: 1, backgroundColor: "#0f172a", borderWidth: 1, borderColor: inputText.trim() ? "#38bdf8" : "#334155", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, color: "#f1f5f9", fontSize: 14 }}
          />
          <TouchableOpacity
            onPress={handleAddTask}
            activeOpacity={inputText.trim() ? 0.7 : 1}
            style={{ backgroundColor: inputText.trim() ? "#38bdf8" : "#1e3a4a", borderRadius: 10, paddingHorizontal: 18, justifyContent: "center", alignItems: "center" }}
          >
            <Text style={{ color: inputText.trim() ? "#0f172a" : "#334155", fontSize: 14, fontWeight: "700" }}>Add</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
