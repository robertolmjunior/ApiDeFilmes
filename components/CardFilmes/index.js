import React from "react";
import {View,Image,Text,TouchableOpacity} from 'react-native';
import styles from './style';
import { useNavigation } from "@react-navigation/native";



export default function CardFilmes({titulo,imagem,avaliacao}){

    const navigation = useNavigation();

    return(
        <TouchableOpacity style={styles.containerJogos} onPress={() => navigation.navigate('Detalhes',{titulo,avaliacao,imagem})}>

            <Image style={styles.images} source = {{uri:imagem}}/>
            <Text style={styles.titulo}>{titulo}</Text>
            <Text style={styles.avaliacao}>{avaliacao}</Text>
            
 
        </TouchableOpacity>
    );
}