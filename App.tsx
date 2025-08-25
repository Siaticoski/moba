import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>"Mamem o próximo, pq nunca sabe quando ele vai morrer, então mamem pensando
         que essa pode ser sua ultíma mamada em alguém"</Text>
      <TextInput style={styles.input} placeholder='escreva alguma coisa' placeholderTextColor={"#000"}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color:"#fff",
    fontSize:26
  },
  input: {
    backgroundColor:'#fff',
    borderRadius: 20,
    width: "50%",
    height: 50,
    marginTop: 30,

  }
});
