import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: "numeric" | "default";
};

export default function NumberInput({
  label,
  value,
  onChangeText,
  keyboardType = "numeric",
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        value={value}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 18,
  },

  label: {
    fontSize: 15,
    color: Colors.text,
    marginBottom: 6,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 17,
  },
});