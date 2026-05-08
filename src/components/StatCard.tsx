import React from "react";
import { View, Text } from "react-native";

interface StatCardProps {
  label: string;
  value: number;
  valueColor: string;
}

export default function StatCard({ label, value, valueColor }: StatCardProps) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0f172a",
        borderRadius: 10,
        paddingVertical: 8,
        paddingHorizontal: 10,
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "700", color: valueColor, lineHeight: 24 }}>
        {value}
      </Text>
      <Text style={{ fontSize: 10, color: "#64748b", marginTop: 3, textTransform: "uppercase", letterSpacing: 0.5 }}>
        {label}
      </Text>
    </View>
  );
}
