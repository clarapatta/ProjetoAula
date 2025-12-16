import React from "react";
import { Text, View, Image, TouchableOpacity } from "react-native";

const ExemploJSX = () => { 
    const nome = "João";
    const idade = 20;
    const curso = "Tecnico em Desenvolvimento de Sistemas";
    const urlImagem = "https://www.atakinteractive.com/hubfs/react-native%20%281%29.png";


    return (
        <View>
            <Text>Olá, {nome}!</Text> {/* Usando uma expressão JavaScript */}
            <Text>Você tem {idade} anos.</Text>
            <Text>Você está cursando o curso de {curso}.</Text>
            <Image source={{uri: urlImagem}} style={{ width: 150, height: 150}}></Image>
            <TouchableOpacity onPress={() => alert('Botão Clicado!')}>
                <Text>Clique Aqui!</Text>
            </TouchableOpacity>
        </View>
    );
}

export default ExemploJSX;