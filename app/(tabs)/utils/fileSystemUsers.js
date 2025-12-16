import * as FileSystem from 'expo-file-system';
import { Alert, Platform } from 'react-native';

const USERS_FILENAME = 'users.json';
// Este é o caminho DENTRO DO AMBIENTE DO APLICATIVO (dispositivo/emulador)
export const usersFilePath = `${FileSystem.documentDirectory}${USERS_FILENAME}`;

// O arquivo users.json no dispositivo/emulador começará vazio,
// e será populado pelos cadastros feitos no app.
const INITIAL_USERS_CONTENT = [];


export const getUsersFromFile = async () => {
    // Para web, usa localStorage como fallback simples.
    // Em um projeto real para web, considere soluções mais robustas se necessário.
    if (Platform.OS === 'web') {
        try {
            const storedUsers = localStorage.getItem(USERS_FILENAME + '_web');
            if (storedUsers) {
                return JSON.parse(storedUsers);
            }
            localStorage.setItem(USERS_FILENAME + '_web', JSON.stringify(INITIAL_USERS_CONTENT));
            return INITIAL_USERS_CONTENT;
        } catch (e) {
            console.warn("localStorage não está disponível ou erro ao usar no ambiente web. Retornando usuários iniciais.", e);
            return INITIAL_USERS_CONTENT; // Retorna o array vazio
        }
    }

    // Lógica Nativa (Android/iOS)
    try {
        const fileInfo = await FileSystem.getInfoAsync(usersFilePath);

        if (!fileInfo.exists) {
            console.log(`Arquivo ${USERS_FILENAME} não encontrado em ${FileSystem.documentDirectory}. Criando com conteúdo inicial.`);
            await FileSystem.writeAsStringAsync(usersFilePath, JSON.stringify(INITIAL_USERS_CONTENT, null, 2));
            return INITIAL_USERS_CONTENT;
        }

        const fileContents = await FileSystem.readAsStringAsync(usersFilePath);
        if (!fileContents || fileContents.trim() === "") {
            console.log(`Arquivo ${USERS_FILENAME} está vazio ou só com espaços. Restaurando para conteúdo inicial.`);
            await FileSystem.writeAsStringAsync(usersFilePath, JSON.stringify(INITIAL_USERS_CONTENT, null, 2));
            return INITIAL_USERS_CONTENT;
        }

        try {
            return JSON.parse(fileContents);
        } catch (parseError) {
            console.error("Erro ao fazer parse do JSON de usuários:", parseError, "\nConteúdo do arquivo:", fileContents);
            Alert.alert(
                "Erro de Dados",
                "O arquivo de usuários parece estar corrompido e não pôde ser lido. Ele será restaurado para o estado inicial (vazio). Por favor, cadastre-se novamente se necessário."
            );
            await FileSystem.writeAsStringAsync(usersFilePath, JSON.stringify(INITIAL_USERS_CONTENT, null, 2));
            return INITIAL_USERS_CONTENT;
        }
    } catch (error) {
        console.error("Erro crítico ao ler/inicializar arquivo de usuários:", error);
        Alert.alert("Erro no Sistema", "Não foi possível acessar os dados de usuários. Tentando restaurar para o estado inicial.");
        try {
            await FileSystem.writeAsStringAsync(usersFilePath, JSON.stringify(INITIAL_USERS_CONTENT, null, 2));
            return INITIAL_USERS_CONTENT;
        } catch (restoreError) {
            console.error("Falha crítica ao tentar restaurar arquivo de usuários:", restoreError);
            // Como último recurso, retorna um array vazio em memória para não quebrar o app,
            // mas o arquivo pode continuar problemático.
            return [];
        }
    }
};

/**
 * Salva o array de usuários fornecido no arquivo users.json
 * dentro do FileSystem.documentDirectory.
 */
export const saveUsersToFile = async (users) => {
    if (Platform.OS === 'web') {
        try {
            localStorage.setItem(USERS_FILENAME + '_web', JSON.stringify(users, null, 2));
            console.log("Usuários salvos com sucesso no localStorage (web)");
            return;
        } catch (e) {
            console.warn("localStorage não está disponível ou erro ao usar no ambiente web para salvar.");
            throw e;
        }
    }

    // Lógica Nativa (Android/iOS)
    try {
        await FileSystem.writeAsStringAsync(usersFilePath, JSON.stringify(users, null, 2));
        console.log("Usuários salvos com sucesso em:", usersFilePath);
    } catch (error) {
        console.error("Erro ao salvar arquivo de usuários:", error);
        Alert.alert("Erro no Sistema", "Não foi possível salvar as alterações nos dados de usuários.");
        throw error;
    }
};

/**
 * Função para garantir que o armazenamento de usuários seja verificado/inicializado
 * ao iniciar o app. A lógica de criação/verificação já está em getUsersFromFile,
 * então chamar getUsersFromFile é suficiente.
 */
export const initializeUsersStorage = async () => {
    console.log("Verificando e inicializando o armazenamento de usuários se necessário...");
    await getUsersFromFile(); // Isso já trata a criação do arquivo se não existir.
    console.log(`Armazenamento de usuários (${usersFilePath}) verificado/inicializado.`);
};