import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

export default function ListaContatos({ navigation, contatos, setContatos }) {

  function deletar(id) {
    setContatos(contatos.filter((c) => c.id !== id));
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}>
            <Text>{item.nome}</Text>
            <Text>{item.telefone}</Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate("EditarContato", { contato: item })
              }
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
        style={{
          backgroundColor: "green",
          padding: 15,
          alignItems: "center",
        }}
        onPress={() => navigation.navigate("CadastroContato")}
      >
        <Text style={{ color: "#fff" }}>Novo Contato</Text>
      </TouchableOpacity>
    </View>
  );
}