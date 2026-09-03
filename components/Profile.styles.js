import {StyleSheet, Text, View, Image, Button } from 'react-native';

export const styles = StyleSheet.create({
    username:{
        fontSize: 20,
        width: '100%',
        textAlign: 'center',
        color: 'black',
        height: 'auto',
        fontWeight: 'bold',
    },
    status:{
        fontSize: 18,
        color: 'gray',
        width: '100%',
        height: 'auto',
        textAlign: 'center',
    },
    image:{
        width: 300,
        height: 300,
        borderRadius: 250,
    },
    container:{
        width: '100%',
        height: 'auto',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        paddingTop: 150,
    },

});