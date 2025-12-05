import React from "react";
import { View, TextInput, StyleSheet } from "react-native";

export default function NoteForm({ title, setTitle, description, setDescription }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <TextInput
        placeholder="Título"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Descrição"
        value={description}
        onChangeText={setDescription}
        style={[styles.input, styles.textArea]}
        multiline
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 16
  },
  textArea: {
    height: 120
  }
});