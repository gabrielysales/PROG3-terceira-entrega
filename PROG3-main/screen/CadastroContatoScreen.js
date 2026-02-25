import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";

export default function CadastroContato({ navigation, contatos, setContatos }) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");

  function salvar() {
    const novoContato = {
      id: Date.now().toString(),
      nome,
      telefone,
    };

    setContatos([...contatos, novoContato]);
    navigation.goBack();
  }

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
      />

      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}