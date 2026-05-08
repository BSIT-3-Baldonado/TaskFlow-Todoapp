import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 0.5,
        borderBottomColor: "#1e293b",
        opacity: task.completed ? 0.5 : 1,
      }}
    >
      {/* Checkbox */}
      <TouchableOpacity
        onPress={() => onToggle(task.id)}
        activeOpacity={0.7}
        style={{
          width: 24, height: 24, borderRadius: 12,
          borderWidth: 2,
          borderColor: task.completed ? "#34d399" : "#475569",
          backgroundColor: task.completed ? "#34d399" : "transparent",
          alignItems: "center", justifyContent: "center",
          marginRight: 12,
        }}
      >
        {task.completed && (
          <View
            style={{
              width: 10, height: 6,
              borderLeftWidth: 2, borderBottomWidth: 2,
              borderColor: "#0f172a",
              transform: [{ rotate: "-45deg" }, { translateY: -1 }],
            }}
          />
        )}
      </TouchableOpacity>

      {/* Task text */}
      <Text
        numberOfLines={2}
        style={{
          flex: 1,
          fontSize: 14,
          lineHeight: 20,
          color: task.completed ? "#475569" : "#e2e8f0",
          textDecorationLine: task.completed ? "line-through" : "none",
        }}
      >
        {task.text}
      </Text>

      {/* Delete button */}
      <TouchableOpacity
        onPress={() => onDelete(task.id)}
        activeOpacity={0.7}
        style={{
          width: 32, height: 32, borderRadius: 6,
          alignItems: "center", justifyContent: "center",
          marginLeft: 8,
        }}
      >
        <Text style={{ color: "#475569", fontSize: 16 }}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
}
