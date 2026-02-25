import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <View style={{ padding: 20 }}>
      <Text>Nome</Text>
      <TextInput value={nome} onChangeText={setNome} />

      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} />

      <Text>Senha</Text>
      <TextInput value={senha} onChangeText={setSenha} />

      <Button
        title="Cadastrar"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}