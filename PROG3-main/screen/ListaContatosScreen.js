import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

export default function ListaContatos({ navigation }) {
  const [contatos, setContatos] = useState([
    { id: "1", nome: "João", telefone: "99999-1111" },
    { id: "2", nome: "Maria", telefone: "99999-2222" },
  ]);

  function deletar(id) {
    setContatos(contatos.filter(c => c.id !== id));
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.nome}</Text>
            <Text>{item.telefone}</Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("EditarContato", { contato: item })}
            >
              <Text style={{ color: "blue" }}>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deletar(item.id)}>
              <Text style={{ color: "red" }}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("CadastroContato")}
      >
        <Text style={{ color: "#fff" }}>Novo Contato</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 10,
  },
  button: {
    backgroundColor: "green",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});