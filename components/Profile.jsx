import {StyleSheet, Text, View, Image, Button } from 'react-native';
import {styles} from "./Profile.styles";
export default function Profile(){
    return(
        <View style={styles.container}>
            <Image source={require("../assets/imageProfile.jpg")} style={styles.image}></Image>
            <Text style = {styles.username}>Nome de Usuário</Text>
            <Text style = {styles.status}>Status</Text>
            <Button title='Clique aqui' onPress={() => alert("Olá")}></Button>
        </View>
    )
}