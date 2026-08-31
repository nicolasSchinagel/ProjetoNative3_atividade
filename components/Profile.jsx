import { StyleSheet, Text, View, Image, Button } from 'react-native';
import {styles} from "./Profile.styles";
export default function Profile(){
    return(
        <View>
            <Image source={require("../assets/oxford.jpg")} style={styles.image}></Image>
            <Text style = {styles.username}>Nome de Usuário</Text>
            <Text style = {styles.status}>Status</Text>
            <Button title='Clique aqui' onPress={() => alert("Olá")}></Button>
        </View>
    )
}