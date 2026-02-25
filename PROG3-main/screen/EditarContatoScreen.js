import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";

export default function EditarContato({ route, navigation, contatos, setContatos }) {
  const { contato } = route.params;

  const [nome, setNome] = useState(contato.nome);
  const [telefone, setTelefone] = useState(contato.telefone);

  function atualizar() {
    const listaAtualizada = contatos.map((c) =>
      c.id === contato.id ? { ...c, nome, telefone } : c
    );

    setContatos(listaAtualizada);
    navigation.goBack();
  }

  return (
    <View style={{ padding: 20 }}>
      <TextInput value={nome} onChangeText={setNome} />
      <TextInput value={telefone} onChangeText={setTelefone} />
      <Button title="Atualizar" onPress={atualizar} />
    </View>
  );
}