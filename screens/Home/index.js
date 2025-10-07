import { StyleSheet, Text, View,FlatList } from 'react-native';
import BannerFilmes from '../../components/bannerFilmes';
import CardFilmes from '../../components/CardFilmes';
import Header from '../../components/header';
import SearchBar from '../../components/searchbar';
import Filmes from '../../data/filmes';
import Routes from '../../Routes/index.js';
import { useState, useEffect } from 'react';


export default function Home() {

const [filmes,setFilmes] = useState (['']);




useEffect(()=>{
  async function buscarFilmes() {
    
  }
},[])





  return (
    <View style={styles.container}>
      <Header></Header>
      <SearchBar></SearchBar>
      <BannerFilmes></BannerFilmes>
      
     

      <View style = {{width:'90%'}}>

        <FlatList 
        data={Filmes}
        horizontal = {true}
        keyExtractor={(item) => item.id}

        renderItem = {({item}) =>(

          <CardFilmes titulo = {item.nome}  imagem = {item.imagem} avaliacao = {item.avaliacao}></CardFilmes>


        )}
        
        />

      </View>
 
 
     
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#141a29',
    alignItems:"center"
  },
});