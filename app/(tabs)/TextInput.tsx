import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

const ExemploTextInput = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        alert(`Tentativa de login com usuário: ${username}`);
    };

    const handleForgotPassword = () => {
        alert('Recuperação de senha solicitada');
    };

    return (
        <ScrollView>
            <View style={styles.container}>

                <Image source={require('@/assets/images/SENAI_São_Paulo_logo.png')} style={styles.logo} />

                <View style={styles.container1}>
                    <Text style={styles.Text}>1-Formulário de Contado</Text>
                </View>

                <Text style={styles.nome}>Nome:</Text>
                <TextInput style={styles.TextInput} placeholder="Digite seu nome..." />

                <Text style={styles.nome}>Email:</Text>
                <TextInput style={styles.TextInput} placeholder="Digite seu Email..." />

                <Text style={styles.nome}>Mensagem:</Text>
                <TextInput style={styles.TextInput} placeholder="Digite uma Mensagem..." />

                <TouchableOpacity onPress={() => alert('Botão Clicado!')} style={styles.Button}>
                    <Text style={styles.TextButton}>Enviar</Text>
                </TouchableOpacity>

                <View style={styles.container1}>
                    <Text style={styles.Text}>2- Lista de Produtos</Text>
                </View>

                <View style={styles.container2}>
                    <Text style={styles.nome}>Fone de ouvido sem fio Sony WH-1000XM4</Text>
                    <Image source={require('@/assets/images/Fone.png')} style={styles.produto} />
                    <Text style={styles.descricao}>Cancelamento de ruído, até 30 horas de bateria, alta qualidade de som</Text>
                    <Text style={styles.preco}>R$ 1.799,99</Text>
                </View>

                <View style={styles.container2}>
                    <Text style={styles.nome}>Smartphone Samsung Galaxy S23</Text>
                    <Image source={require('@/assets/images/Celular.png')} style={styles.produto} />
                    <Text style={styles.descricao}>Câmera de 108MP, processador Snapdragon, 256GB de armazenamento</Text>
                    <Text style={styles.preco}>R$ 4.499,99</Text>
                </View>

                <View style={styles.container2}>
                    <Text style={styles.nome}>Notebook Dell Inspiron 15</Text>
                    <Image source={require('@/assets/images/Notebook.png')} style={styles.produto} />
                    <Text style={styles.descricao}>Intel Core i7, 16GB RAM, SSD 512GB, Windows 11</Text>
                    <Text style={styles.preco}>R$ 5.299,99</Text>
                </View>

                <View style={styles.container1}>
                    <Text style={styles.Text}>3- Tela de Login</Text>
                </View>

                <View style={styles.loginContainer}>

                    <Text style={styles.loginTitulo}>Acesse sua conta</Text>

                    <Text style={styles.nome}>Usuário:</Text>
                    <TextInput
                        style={styles.TextInput}
                        placeholder="Digite seu nome de usuário"
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                    />

                    <Text style={styles.nome}>Senha:</Text>
                    <TextInput
                        style={styles.TextInput}
                        placeholder="Digite sua senha"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />

                    <TouchableOpacity onPress={handleForgotPassword}>
                        <Text style={styles.EsqueSenha}>Esqueceu sua senha?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => alert('Enviado')} style={styles.Button}>
                        <Text style={styles.TextButton}>Entrar</Text>
                    </TouchableOpacity>

                </View>

            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'left',
        padding: 20,
        backgroundColor: '#D9D9D9',
    },
    container1: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#D9D9D9',
    },
    container2: {
        padding: 10,
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#DDDDDD',
    },
    logo: {
        width: 220,
        height: 55,
        borderRadius: 10,
        margin: 20,
    },
    produto: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        resizeMode: 'contain',
        marginTop: 10,
    },
    TextInput: {
        height: 48,
        borderWidth: 1,
        borderColor: '#black',
        borderRadius: 8,
        paddingHorizontal: 12,
        fontSize: 16,
        backgroundColor: '#fff',
        color: '#333',
        marginBottom: 16,
    },
    Text: {
        color: '#0A1F44',
        fontWeight: 'Bold',
        margin: 10,
    },
    nome: {
        color: '#8B0000',
        fontWeight: 'bold',
    },
    descricao: {
        color: '#333333',
        marginTop: 5,
        fontSize: 14,
    },
    preco: {
        color: '#006400',
        fontWeight: 'bold',
        fontSize: 16,
        marginTop: 8,
    },
    Button: {
        backgroundColor: '#3B82F6',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 8,
        alignSelf: 'center',
        marginTop: 15,
        shadowColor: '#8B0000',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 2,
    },
    TextButton: {
        color: '#F3F4F6',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    loginContainer: {
        backgroundColor: '#F5F5F5',
        borderRadius: 10,
        padding: 20,
        marginTop: 15,
        marginBottom: 30,
        borderWidth: 1,
        borderColor: '#DDDDDD',
    },
    loginLogo: {
        width: 180,
        height: 45,
        resizeMode: 'contain',
        alignSelf: 'center',
        marginBottom: 20,
    },
    loginTitulo: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#0A1F44',
        textAlign: 'center',
        marginBottom: 20,
    },
    EsqueSenha: {
        color: '#3B82F6',
        textAlign: 'right',
        marginTop: -10,
        marginBottom: 15,
    },
    registerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    registerText: {
        color: '#333333',
    },
    registerLink: {
        color: '#3B82F6',
        fontWeight: 'bold',
    },
});

export default ExemploTextInput;