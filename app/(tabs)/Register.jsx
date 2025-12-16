// Register.jsx
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
    ActivityIndicator // Adicionado para feedback de loading no botão
} from 'react-native';
import { router } from 'expo-router';
// CORREÇÃO NO CAMINHO DO IMPORT:
import { getUsersFromFile, saveUsersToFile } from './utils/fileSystemUsers';

const RegisterScreen = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async () => {
        setError('');
        setIsLoading(true);

        const trimmedUsername = username.trim();

        if (!trimmedUsername || !password || !confirmPassword) {
            setError('Todos os campos são obrigatórios.');
            setIsLoading(false);
            return;
        }
        if (trimmedUsername.length < 3) {
            setError('O nome de usuário deve ter pelo menos 3 caracteres.');
            setIsLoading(false);
            return;
        }
        if (password.length < 4) { // Exemplo de validação de senha
            setError('A senha deve ter pelo menos 4 caracteres.');
            setIsLoading(false);
            return;
        }
        if (password !== confirmPassword) {
            setError('As senhas não coincidem.');
            setIsLoading(false);
            return;
        }

        try {
            // Os usuários são lidos do users.json DENTRO DO FileSystem.documentDirectory do app
            const existingUsers = await getUsersFromFile();

            const userExists = existingUsers.find(
                (user) => user.username.toLowerCase() === trimmedUsername.toLowerCase()
            );
            if (userExists) {
                setError('Este nome de usuário já está em uso.');
                setIsLoading(false);
                return;
            }

            const newUser = {
                username: trimmedUsername,
                password: password, // Em um app real, a senha deve ser hasheada!
            };
            const updatedUsers = [...existingUsers, newUser];

            // Salva os usuários atualizados no users.json DENTRO DO FileSystem.documentDirectory
            await saveUsersToFile(updatedUsers);

            Alert.alert(
                "Cadastro Realizado!",
                "Seu usuário foi cadastrado com sucesso. Você será redirecionado para o login.",
                [{ text: "OK", onPress: () => router.replace('/') }] // '/' deve ser sua rota de login
            );
            setUsername('');
            setPassword('');
            setConfirmPassword('');

        } catch (e) {
            console.error("Erro no processo de cadastro:", e);
            setError('Ocorreu um erro ao tentar cadastrar. Tente novamente.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
            <View style={styles.container}>
                <Text style={styles.title}>Cadastre-se</Text>

                {error ? <Text style={styles.errorText}>{error}</Text> : null}

                <Text style={styles.label}>Nome de Usuário:</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Mínimo 3 caracteres"
                    placeholderTextColor="#aaa"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    editable={!isLoading}
                />

                <Text style={styles.label}>Senha:</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Mínimo 4 caracteres"
                    placeholderTextColor="#aaa"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    editable={!isLoading}
                />

                <Text style={styles.label}>Confirme sua Senha:</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Repita a senha"
                    placeholderTextColor="#aaa"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                    editable={!isLoading}
                />

                <TouchableOpacity
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    onPress={handleRegister}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator size="small" color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>Cadastrar</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.loginLink, isLoading && styles.linkDisabled]}
                    onPress={() => !isLoading && router.back()} // Volta para a tela anterior (Login)
                    disabled={isLoading}
                >
                    <Text style={styles.loginLinkText}>Já tem uma conta? Faça login</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        backgroundColor: '#f0f2f5', // Um cinza claro para o fundo
        paddingVertical: 20, // Espaço vertical
    },
    container: {
        padding: 25, // Aumentado padding
        backgroundColor: '#fff',
        marginHorizontal: 20,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    title: {
        fontSize: 28, // Aumentado
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 30, // Aumentado
    },
    label: {
        fontSize: 16,
        color: '#555',
        marginBottom: 8,
        fontWeight: '600',
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 15,
        marginBottom: 20,
        fontSize: 16,
        color: '#333', // Cor do texto digitado
    },
    button: {
        backgroundColor: '#0f4571', // Cor primária (azul escuro)
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
        minHeight: 50, // Para acomodar o ActivityIndicator
        justifyContent: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#a9b1b8', // Cinza para desabilitado
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 17, // Aumentado
    },
    errorText: {
        color: '#e74c3c', // Vermelho para erro
        textAlign: 'center',
        marginBottom: 15,
        fontSize: 14,
        fontWeight: '500',
    },
    loginLink: {
        marginTop: 25, // Aumentado
        paddingVertical: 10, // Área de toque maior
        alignItems: 'center',
    },
    loginLinkText: {
        color: '#0f4571', // Cor primária
        fontSize: 15,
        fontWeight: '600',
    },
    linkDisabled: {
        opacity: 0.6,
    }
});

export default RegisterScreen;