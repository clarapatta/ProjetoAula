// AppRestaurante.jsx (ou seu arquivo de tela de login, ex: app/index.jsx)
import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    TextInput,
    Image,
    ScrollView,
    ActivityIndicator,
    Alert
} from "react-native";
import { router } from "expo-router";
import * as FileSystem from 'expo-file-system';
import { getUsersFromFile } from '../(tabs)/utils/fileSystemUsers'; 

const LOGIN_STATE_FILENAME = 'restaurante_login_session_state.json';
const loginStateFilePath = `${FileSystem.documentDirectory}${LOGIN_STATE_FILENAME}`;

const AppRestaurante = () => {
    const [usernameInput, setUsernameInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');
    const [isLoadingSession, setIsLoadingSession] = useState(true);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [loginError, setLoginError] = useState('');

    const saveLoginState = async (loggedIn, user) => {
        try {
            const stateToSave = { isLoggedIn: loggedIn, loggedInUser: user };
            await FileSystem.writeAsStringAsync(loginStateFilePath, JSON.stringify(stateToSave));
        } catch (error) {
            console.error('Erro ao salvar estado de login no restaurante:', error);
        }
    };

    useEffect(() => {
        const loadLoginState = async () => {
            setIsLoadingSession(true);
            try {
                const fileInfo = await FileSystem.getInfoAsync(loginStateFilePath);
                if (fileInfo.exists) {
                    const storedStateString = await FileSystem.readAsStringAsync(loginStateFilePath);
                    if (storedStateString) {
                        const loadedState = JSON.parse(storedStateString);
                        if (loadedState.isLoggedIn && loadedState.loggedInUser) {
                            router.replace("/Inicio"); // Ajuste '/Inicio' se sua rota de início for diferente
                        }
                    }
                }
            } catch (error) {
                console.error('Erro ao carregar estado de login do restaurante:', error);
                try {
                    await FileSystem.deleteAsync(loginStateFilePath, { idempotent: true });
                } catch (deleteError) {
                    console.error('Erro ao tentar limpar estado de login corrompido:', deleteError);
                }
            } finally {
                setIsLoadingSession(false);
            }
        };
        loadLoginState();
    }, []);

    const handleLogin = async () => {
        setLoginError('');
        setIsLoggingIn(true);
        const trimmedUsername = usernameInput.trim();
        try {
            const users = await getUsersFromFile();
            const userFound = users.find(
                user => user.username.toLowerCase() === trimmedUsername.toLowerCase() && user.password === passwordInput
            );

            if (userFound) {
                await saveLoginState(true, userFound);
                setUsernameInput('');
                setPasswordInput('');
                router.push("/Inicio"); // Ajuste '/Inicio' se sua rota de início for diferente
            } else {
                setLoginError('Usuário ou senha inválidos!');
                await saveLoginState(false, null);
            }
        } catch (error) {
            console.error("Erro durante o login:", error);
            setLoginError('Ocorreu um erro ao tentar fazer login. Tente novamente.');
            await saveLoginState(false, null);
        } finally {
            setIsLoggingIn(false);
        }
    };

    // --- NOVA FUNÇÃO PARA EXPORTAR ---
    const handleExportUsersToConsole = async () => {
        try {
          const users = await getUsersFromFile(); // Reutiliza sua função existente
          console.log("\n---- INÍCIO DADOS USERS.JSON DO DISPOSITIVO ----");
          console.log(JSON.stringify(users, null, 2)); // O 'null, 2' formata o JSON para leitura
          console.log("---- FIM DADOS USERS.JSON DO DISPOSITIVO ----\n");
          Alert.alert("Exportado!", "Os dados dos usuários foram impressos no console do Metro Bundler. Copie e cole no seu arquivo data/users.json se desejar.");
        } catch (error) {
          Alert.alert("Erro na Exportação", "Não foi possível ler e exportar os dados dos usuários.");
          console.error("Erro ao exportar usuários para o console:", error);
        }
      };
    // --- FIM DA NOVA FUNÇÃO ---

    if (isLoadingSession) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0f4571" />
                <Text>Verificando sessão...</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.scroll}>
            <View style={styles.header}>
                <Image
                    source={require('@/assets/images/Logo.jpg')}
                    style={styles.logo}
                />
                <Text style={styles.title}>Sabor Gourmet</Text>
            </View>

            <View style={styles.container}>
                <View style={styles.loginContainer}>
                    <Text style={styles.loginTitulo}>Login</Text>

                    <Text style={styles.label}>Usuário:</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Digite seu usuário"
                        placeholderTextColor="#aaa"
                        value={usernameInput}
                        onChangeText={setUsernameInput}
                        autoCapitalize="none"
                        editable={!isLoggingIn}
                    />

                    <Text style={styles.label}>Senha:</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Digite sua senha"
                        placeholderTextColor="#aaa"
                        secureTextEntry
                        value={passwordInput}
                        onChangeText={setPasswordInput}
                        editable={!isLoggingIn}
                    />

                    {loginError ? <Text style={styles.errorText}>{loginError}</Text> : null}

                    <TouchableOpacity
                        style={[styles.botaoLogin, isLoggingIn && styles.botaoLoginDisabled]}
                        onPress={handleLogin}
                        disabled={isLoggingIn}
                    >
                        {isLoggingIn ? (
                            <ActivityIndicator size="small" color="#fff" />
                        ) : (
                            <Text style={styles.textoBotao}>Entrar</Text>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.registerLinkButton}
                        onPress={() => router.push('/Register')} // Ajuste '/Register' se sua rota de cadastro for diferente
                        disabled={isLoggingIn}
                    >
                        <Text style={styles.registerLinkText}>Não tem conta? Cadastre-se</Text>
                    </TouchableOpacity>

                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    // ... (seus estilos existentes permanecem os mesmos)
    scroll: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        backgroundColor: '#0f4571',
        paddingVertical: 30,
        marginBottom: 30,
    },
    logo: {
        width: 90,
        height: 90,
        borderRadius: 45,
        marginBottom: 10,
    },
    title: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
    },
    loginContainer: {
        backgroundColor: '#f1f1f1',
        padding: 20,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    loginTitulo: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#333',
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        fontWeight: '600',
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
        backgroundColor: '#fff',
    },
    botaoLogin: {
        backgroundColor: '#3498db',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
        minHeight: 48,
        justifyContent: 'center',
    },
    botaoLoginDisabled: {
        backgroundColor: '#a9b1b8',
    },
    textoBotao: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    errorText: {
        color: '#e74c3c',
        textAlign: 'center',
        marginBottom: 10,
        fontSize: 14,
    },
    registerLinkButton: {
        marginTop: 20,
        padding: 10,
    },
    registerLinkText: {
        color: '#0f4571',
        textAlign: 'center',
        fontSize: 15,
        fontWeight: '600',
    },
});

export default AppRestaurante;