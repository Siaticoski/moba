import { styles } from "./styles";
import { View, Text, TouchableOpacity, Alert } from "react-native";

export function Event() {
    return(
        <View>
            <Text style={styles.text}>Evento dos Talentos</Text>
            <TouchableOpacity onPress={()=>{Alert.alert("O jogo 2")}}>
                <Text style={styles.buttontext}>Pabens</Text>
            </TouchableOpacity>
        </View>
    )
}