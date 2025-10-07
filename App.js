import { StyleSheet, Text, View,FlatList } from 'react-native';
import BannerFilmes from './components/bannerFilmes';
import CardFilmes from './components/CardFilmes';
import Header from './components/header';
import SearchBar from './components/searchbar';
import Filmes from './data/filmes.js';
import Routes from './Routes/index.js';


export default function App() {
  return (
    <Routes>
      
    </Routes>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#141a29',
    alignItems:"center"
  },
});