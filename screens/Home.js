import React from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import NoteItem from "../components/NoteItem";

export default function Home({ navigation, notes, setNotes }) {
  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Create")}>
        <Text style={styles.btnText}>Nova Anotação</Text>
      </TouchableOpacity>

      {notes.length === 0 && <Text style={styles.empty}>Nenhuma anotação.</Text>}

      <FlatList
        style={{ marginTop: 20 }}
        data={notes}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <NoteItem
            title={item.title}
            description={item.description}
            onEdit={() => navigation.navigate("Edit", { index })}
            onDelete={() => deleteNote(index)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F5F5F5" },
  btn: {
    backgroundColor: "#6C63FF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center"
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  empty: { marginTop: 20, fontSize: 16, color: "#666" }
});