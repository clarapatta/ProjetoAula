import 'react-native-gesture-handler';
import { router, useRouter } from 'expo-router';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function App() {

  return (

    //Deixa estilizar a página
    <ScrollView>
      <View style={styles.container}>

        <Image source={require('@/assets/images/senai-logo.png')} style={styles.logo} />

        <Text style={styles.texto}>Meus APP's</Text>

        <Text style={styles.description}>Feitos por Maria Clara De A. Patta</Text>

        <Image source={require('@/assets/images/eu.png')} style={styles.Image} />

        <Text style={styles.description1}>Abaixo clique nos botões para acessar os projetos:</Text>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/Fundamentos")}>Fundamentos</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/MeuComponente")}>Meu Componente</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/Saudacao")}>Saudação</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/ExemploJSX")}>ExemploJSX</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/TextInput")}>Atividade Form, Lista e Login</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/ExemploOnline")}>Exemplo Inline</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/ExemploStyleSheet")}>Exemplo StyleSheets</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/AtividadeEstilos")}>Atividade Estilos</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/LayoutFlexbox")}>Layout com Flexbox</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/AtividadeLayoutFlexbox")}>Ativida de Layout com Flexbox</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/AppRestaurante")}>App Restaurante</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/ListaReceitas")}>Lista de Receitas (Vó Lindaura)</TouchableOpacity>

        <TouchableOpacity style={styles.Button} onPress={() => router.push("/ListaLivros")}>Café&Livros</TouchableOpacity>



      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1, // Ocupa toda a tela
    alignItems: 'center', // Centraliza horizontalmente
    padding: 20, // Espaço entre a imagem e as bordas
    backgroundColor: '#f0f0f0',
  },

  texto: {
    fontSize: 24,
    color: '#3a3132',
    fontWeight: 'bold',
  },

  Image: {
    width: 90,
    height: 90,
    borderRadius: 100,
  },

  logo: {
    width: 220,
    height: 55,
    borderRadius: 10,
    margin: 20,
  },

  description: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f4571',
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },

  description1: {
    fontSize: 14,
    color: '#3a3132',
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },

  Button: {
    backgroundColor: '#386dbd',
    color: '#fff',
    fontFamily: 'Arial',
    padding: 10,
    borderRadius: 5,
    width: 120,
    marginTop: 10,
    alignItems: 'center',
    shadowColor: '#0f4571',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  Link: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },


})