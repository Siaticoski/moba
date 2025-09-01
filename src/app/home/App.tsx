import { StatusBar } from 'expo-status-bar';
import { Text, TextInput, View, Button, TouchableOpacity, Alert } from 'react-native';
import { styles } from "./styles";
import { Event } from "../components/Event";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>"alguma coisa"</Text>
      <TextInput style={styles.input} placeholder='escreva alguma coisa' placeholderTextColor={"#000"}/>
      <TouchableOpacity onPress={()=>{Alert.alert("O jogo")}}>
        <Text style={styles.button}>Butão 2</Text>
      </TouchableOpacity>
      <Button title='butão'/>
      <Event/>
    </View>
  );
}


