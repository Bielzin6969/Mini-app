import React, { useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import NoteForm from "../components/NoteForm";

export default function Create({ navigation, notes, setNotes }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const saveNote = () => {
    setNotes([...notes, { title, description }]);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <NoteForm
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
      />

      <TouchableOpacity style={styles.btn} onPress={saveNote}>
        <Text style={styles.btnText}>Salvar✅</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F5F5F5" },
  btn: {
    backgroundColor: "#00C853",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 }
});