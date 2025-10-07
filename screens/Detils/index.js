import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";

export default function Detalhes() {

    const route = useRoute();

  return (
    <ScrollView style={styles.container}>
      <Image
        style={styles.image}
        source={route.params.imagem}
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{route.params.titulo}</Text>
        <Text style={styles.rating}>{route.params.avaliacao}</Text>
        <Text style={styles.description}>{route.params.descricao}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#121212", 
      paddingTop: 20,
      paddingBottom: 20,
    },
    image: {
      width: "90%", 
      height: 350,
      resizeMode: "cover",
      borderRadius: 12, 
      marginHorizontal: "5%", 
      marginBottom: 20, 
      shadowColor: "#000", 
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.5,
      shadowRadius: 10,
    },
    textContainer: {
      padding: 20,
    },
    title: {
      fontSize: 32,
      fontWeight: "bold",
      color: "#fff", 
      marginBottom: 10,
    },
    rating: {
      fontSize: 18,
      color: "#bbb", 
      marginBottom: 15,
    },
    description: {
      fontSize: 16,
      color: "#ddd", 
      lineHeight: 24,
      textAlign: "justify",
    },
  });