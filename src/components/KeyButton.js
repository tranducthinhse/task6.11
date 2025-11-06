import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function KeyButton({ label, onPress }) {
  return (
    <TouchableOpacity style={styles.keyBtn} onPress={() => onPress(label)}>
      <Text style={styles.keyText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  keyBtn: {
    width: "22%",
    aspectRatio: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  keyText: {
    fontSize: 26,
    fontWeight: "600",
    color: "#222",
  },
});
