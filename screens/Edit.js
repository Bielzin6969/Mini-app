import React, { useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import NoteForm from "../components/NoteForm";

export default function Edit({ route, navigation, notes, setNotes }) {
  const index = route.params.index;

  const [title, setTitle] = useState(notes[index].title);
  const [description, setDescription] = useState(notes[index].description);

  const updateNote = () => {
    const newNotes = [...notes];
    newNotes[index] = { title, description };
    setNotes(newNotes);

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

      <TouchableOpacity style={styles.btn} onPress={updateNote}>
        <Text style={styles.btnText}>Atualizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F5F5F5" },
  btn: {
    backgroundColor: "#FFD600",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10
  },
  btnText: { color: "#000", fontWeight: "bold", fontSize: 16 }
});