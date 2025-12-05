import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function NoteItem({ title, description, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{description}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.edit} onPress={onEdit}>
          <Text style={styles.editText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.del} onPress={onDelete}>
          <Text style={styles.delText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    boxShadow: "0px 2px 6px rgba(0,0,0,0.15)"
  },
  title: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
  desc: { color: "#555" },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15
  },
  edit: { backgroundColor: "#40C4FF", padding: 10, borderRadius: 8 },
  editText: { color: "#fff", fontWeight: "bold" },
  del: { backgroundColor: "#D50000", padding: 10, borderRadius: 8 },
  delText: { color: "#fff", fontWeight: "bold" }
});