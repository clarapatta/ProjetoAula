// import React from 'react';
// import { View, Text, StyleSheet, } from 'react-native';

// const MeuComponente = () => {
//   return (
//     <View>
//       <Text>Olá mundo</Text>
//     </View>
//   );
// };

// export default MeuComponente;

 import React from 'react';
 import { View, StyleSheet, } from 'react-native';
 import MeuComponente from './MeuComponente'; // Importa o componente

 const App = () => {
   return (
     <View style={styles.conteiner}>
       <MeuComponente /> {/* Usa o componente */}
     </View>
   );
 };

 const styles = StyleSheet.create({
   conteiner: {
     flex: 1,
     justifyContent: 'center',
     alignItems: 'center',
     textAlign: 'center',
   },
 });

 export default App;

