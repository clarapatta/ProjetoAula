import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

const AtividadeEstilos = () => {
    return (

        <ScrollView>
            <View style={styles.container}>

                <Text style={styles.textoBase, styles.titulo}>Título</Text>

                <Text style={styles.textoBase, styles.subtitulo}>Subtítulo</Text>

                <Text style={styles.textoBase}>Texto Base</Text>

            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: "lightblue",
        padding: 20,
    },
    textoBase: {
        fontSize: 16,
        color: 'black',
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'blue',
    },
    subtitulo: {
        fontSize: 20,
        fontStyle: 'italic',
        color: 'darkblue',
    },
});

export default AtividadeEstilos;