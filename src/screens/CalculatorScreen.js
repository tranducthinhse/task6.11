import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

export default function CalculatorScreen() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handlePress = (label) => setExpression(prev => prev + label);
  const handleDelete = () => setExpression(prev => prev.slice(0, -1));

  const safeCalculate = (expr) => {
    if (!expr) return "";
    let safe = expr.replace(/X/g, "*").replace(/÷/g, "/").replace(/%/g, "/100");
    safe = safe.replace(/[\+\-\*\/\.]+$/g, "");
    try {
      const val = Function(`"use strict"; return (${safe})`)();
      return String(val);
    } catch { return "Error"; }
  };

  const handleAnswer = () => setResult(safeCalculate(expression));

  const renderKey = (label, extraStyle = {}) => (
    <TouchableOpacity
      key={label + Math.random()}
      style={[styles.keyBtn, extraStyle]}
      onPress={() => handlePress(label)}
    >
      <Text style={styles.keyText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.headerText}>Calculator</Text>
        </View>

        <View style={styles.displayWrap}>
          <Text style={styles.exprText}>{expression || " "}</Text>
          <Text style={styles.resultText}>{result || " "}</Text>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleDelete}>
            <Text style={styles.actionText}>Delete</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={handleAnswer}>
            <Text style={styles.actionText}>Answer</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keypad}>
          {renderKey("1")}
          {renderKey("2")}
          {renderKey("3")}
          {renderKey("/", styles.opBtn)}

          {renderKey("4")}
          {renderKey("5")}
          {renderKey("6")}
          {renderKey("-", styles.opBtn)}

          {renderKey("7")}
          {renderKey("8")}
          {renderKey("9")}
          {renderKey("X", styles.opBtn)}

          {renderKey(".")}
          {renderKey("0")}
          {renderKey("%", styles.opBtn)}
          {renderKey("+", styles.opBtn)}
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF"
  },

  container: {
    flex: 1,
    paddingHorizontal: 12,
  },

  header: {
    backgroundColor: "#00A79D",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginTop: 10,
  },

  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },

  displayWrap: {
    marginTop: 20,
    marginBottom: 10,
    padding: 18,
    backgroundColor: "#fff",
    minHeight: 110,
    borderRadius: 6,
    justifyContent: "center",
  },

  exprText: {
    fontSize: 24,
    color: "#555",
    textAlign: "right",
  },

  resultText: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "right",
    marginTop: 6,
    color: "#111",
  },

  actionRow: {
    flexDirection: "row",
    marginTop: 15,
    marginBottom: 15,
  },

  actionBtn: {
    flex: 1,
    backgroundColor: "#42A5F5",
    paddingVertical: 18,
    marginHorizontal: 6,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  actionText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  keypad: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  keyBtn: {
    width: "22.5%",
    aspectRatio: 1,
    backgroundColor: "#0D6EFD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderRadius: 6,
  },

  keyText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
  },

  opBtn: {
    backgroundColor: "#8AD5D3",
  },
});
