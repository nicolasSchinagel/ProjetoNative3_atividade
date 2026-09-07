import {StyleSheet, Text, View, Image, Button } from 'react-native';
import {styles} from "./Profile.styles";
export default function Profile(){
    return(
        <View style={styles.container}>
            <Image source={require("../assets/imageProfile.jpg")} style={styles.image}></Image>
            <Text style = {styles.username}>Nome de Usuário: Nícolas Lima Schinagel do Nascimento</Text>
            <Text style = {styles.status}>Status: Online</Text>
            <Button title='Clique aqui' onPress={() => alert("Olá")}></Button>
        </View>
    )
}