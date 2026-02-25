import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function Senha({ navigation }) {
  const [email, setEmail] = useState("");

  return (
    <View style={{ padding: 20 }}>
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} />

      <Button
        title="Enviar"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}