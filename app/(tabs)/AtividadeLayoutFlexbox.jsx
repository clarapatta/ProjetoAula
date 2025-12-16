import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, TextInput } from 'react-native';

const App = () => {
    const opcoesMenu = [
        { id: '1', titulo: 'Início' },
        { id: '2', titulo: 'Produtos' },
        { id: '3', titulo: 'Serviços' },
        { id: '4', titulo: 'Contato' },
    ];

    const imagens = [
        { id: '1', url: 'https://picsum.photos/id/10/200', titulo: 'Imagem 1' },
        { id: '2', url: 'https://picsum.photos/id/20/200', titulo: 'Imagem 2' },
        { id: '3', url: 'https://picsum.photos/id/30/200', titulo: 'Imagem 3' },
        { id: '4', url: 'https://picsum.photos/id/40/200', titulo: 'Imagem 4' },
    ];

    return (
        <ScrollView style={styles.container}>

            {/* Menu usando Flexbox */}
            <Text style={styles.titulo}>Menu</Text>
            <View style={styles.menu}>
                {opcoesMenu.map((item) => (
                    <TouchableOpacity key={item.id} style={styles.botaoMenu}>
                        <Text style={styles.textoBotao}>{item.titulo}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.titulo}>Galeria de Imagens</Text>

            {/* Galeria com Flexbox e flexWrap */}
            <View style={styles.galeria}>
                {imagens.map((img) => (
                    <View key={img.id} style={styles.cardImagem}>
                        <Image source={{ uri: img.url }} style={styles.imagem} />
                        <Text style={styles.legenda}>{img.titulo}</Text>
                    </View>
                ))}
            </View>

            {/* Formulário de Login */}
            <Text style={styles.titulo}>Formulário de Login</Text>
            <View style={styles.loginContainer}>
                <Text style={styles.loginTitulo}>Login</Text>

                <Text style={styles.label}>E-mail:</Text>
                <TextInput style={styles.input} placeholder="Digite seu e-mail" />

                <Text style={styles.label}>Senha:</Text>
                <TextInput style={styles.input} placeholder="Digite sua senha" secureTextEntry />

                <TouchableOpacity style={styles.botaoLogin}>
                    <Text style={styles.textoBotao}>Entrar</Text>
                </TouchableOpacity>
            </View>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    menu: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#eee',
        padding: 10,
    },
    botaoMenu: {
        backgroundColor: '#3498db',
        padding: 10,
        borderRadius: 5,
    },
    textoBotao: {
        color: '#fff',
        fontWeight: 'bold',
    },
    titulo: {
        fontSize: 20,
        textAlign: 'center',
        marginVertical: 15,
    },
    galeria: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    cardImagem: {
        margin: 10,
        alignItems: 'center',
    },
    imagem: {
        width: 100,
        height: 100,
        borderRadius: 10,
    },
    legenda: {
        marginTop: 5,
        fontWeight: 'bold',
    },
    loginContainer: {
        padding: 20,
        backgroundColor: '#f9f9f9',
      },
      loginTitulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
      },
      label: {
        fontSize: 16,
        marginBottom: 5,
      },
      input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 15,
      },
      botaoLogin: {
        backgroundColor: '#27ae60',
        padding: 12,
        borderRadius: 5,
        alignItems: 'center',
      },
});

export default App;
