import React from "react";
import { View, Text, StyleSheet } from "react-native";
const ExemploStyleSheet = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.texto}>
                Este é um texto com estilos do StyleSheet!
            </Text>

            {/* Reutilizando estilos com StyleSheet é muito fácil! */}
            <Text style={styles.textoBase}>TEXTO</Text>
            
            <Text style={[styles.textoBase, styles.textoDestaque]}>TEXTO</Text>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: "lightgreen",
        padding: 20,
    },
    texto: {
        fontSize: 22,
        color: "darkgreen",
        fontWeight: "bold",
    },
    textoBase: {
        fontSize: 16,
        color: 'black',
        },
        textoDestaque: {
        fontWeight: 'bold',
        color: 'red',
        },
        });

export default ExemploStyleSheet;