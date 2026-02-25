import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, Button, TextInput, Image, Alert } from 'react-native';

export function App() {
  const [email, botarEmail] = React.useState('');
  const [senha, botarSenha] = React.useState('');

  return (
    <View style={styles.container}>
      <Image
        style={styles.img}
        source={{
          uri: 'https://marketplace.canva.com/cGFI8/MAEeRgcGFI8/1/tl/canva-user-profile-icon-MAEeRgcGFI8.png',
        }}
      />

      <Text style={styles.text}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={botarEmail}
      />

      <Text style={styles.text}>Senha</Text>
      <TextInput
        style={styles.input}
        value={senha}
        onChangeText={botarSenha}
      />

      <Button
      color="#7f7ff8"
        title="                        Logar                        "
        onPress={() => Alert.alert('Email: ' + email)}
      />

        <Text></Text>

      <Button
      color="#7f7ff8"
        title="                 Cadastrar-se                 "
        onPress={() => Alert.alert('Botão de cadastrar')}
      />
      <Text style = {styles.senha}>Esqueceu a senha?</Text>

      <StatusBar style="auto" />
    </View>
  );
}

export function Cadastro(){
  const [email, botarEmail] = React.useState('');
  const [senha, botarSenha] = React.useState('');
  const [nome, botarNome] = React.useState('');
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Cadastro</Text>
      

      <Text style={styles.text}>Nome</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={botarNome}
      />

      <Text style={styles.text}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={botarEmail}
      />

      <Text  style={styles.text}>Senha</Text>
      <TextInput
        style={styles.input}
        value={senha}
        onChangeText={botarSenha}
      />

      <Button
      color="#7f7ff8"
        title="                    Cadastrar                    "
        onPress={() => Alert.alert('Cadastro')}
      />
      <StatusBar style="auto" />
    </View>
  );
}

export default function Senha(){
  const [email, botarEmail] = React.useState('');
  return (
    <View style={styles.container}>
      <Text style={styles.SenhaSite}>Esqueceu a senha?</Text>
      <Text style={styles.text}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={botarEmail}
      />
      <Button
      color="#7f7ff8"
        title="                       Enviar                       "
        onPress={() => Alert.alert('Enviar')}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff7aff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    width: 180,
    height: 180
  },
  button: {
    height: 40,
    borderWidth: 1,
    padding: 10,
    width: 250,
    borderRadius: '10px'
  },
  input: {
    height: 30,
    margin: 12,
    padding: 10,
    width: 250,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 80,
    textAlign: "center",
    marginBottom: '20px',
    color: '#000000'
  },  
  SenhaSite: {
    fontSize: 45,
    width: '100%',
    textAlign: "center",
    marginBottom: '20px',
    color: '#000000'
  },
  text: {
    fontSize: '24px',
    marginRight: '185px',
    color: '#000000'
  },
  senha: {
    fontSize: '24px',
    color: '#000000'
  },

});