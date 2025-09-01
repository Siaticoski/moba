import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 20,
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
      fontSize: 18,
    },
    button:{
      backgroundColor: '#FF0000',
      width: 200,
      height: 45,
      borderRadius: 20,
      fontSize: 20,
      textAlign: "center",
      paddingTop: 7,
    },
  });