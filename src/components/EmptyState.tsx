import React from "react";
import { View, Text } from "react-native";

export default function EmptyState() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, paddingVertical: 64 }}>
      <View
        style={{
          width: 64, height: 64, borderRadius: 16,
          backgroundColor: "#1e293b",
          alignItems: "center", justifyContent: "center",
          marginBottom: 16,
        }}
      >
        <Text style={{ fontSize: 28 }}>📋</Text>
      </View>
      <Text style={{ color: "#94a3b8", fontSize: 16, fontWeight: "600", textAlign: "center", marginBottom: 8 }}>
        No tasks yet
      </Text>
      <Text style={{ color: "#475569", fontSize: 13, textAlign: "center", lineHeight: 20 }}>
        Add your first task below and start getting things done!
      </Text>
    </View>
  );
}
