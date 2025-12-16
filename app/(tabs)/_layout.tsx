import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" />
      <Stack.Screen name="Aula1" />
      <Stack.Screen name="Fundamentos" />
      <Stack.Screen name="Saudacao" />
      <Stack.Screen name="ExemploJSX" />
      <Stack.Screen name="ListaReceitas" />
    </Stack>
  );
}