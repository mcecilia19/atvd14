import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator, StyleSheet } from 'react-native';

export default function TelaInicio({ navigation }) {
  const [noticias, setNoticias] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarNoticias() {
      try {
        const resposta = await fetch('https://api.spaceflightnewsapi.net/v4/articles/');
        const json = await resposta.json();
        setNoticias(json.results);
      } catch (erro) {
        console.log('Erro ao carregar notícias:', erro);
      } finally {
        setCarregando(false);
      }
    }

    carregarNoticias();
  }, []);

  if (carregando) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  function renderItem({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("TelaNoticia", { url: item.url })}
      >
        <Image source={{ uri: item.image_url }} style={styles.imagem} />

        <View style={{ flex: 1 }}>
          <Text style={styles.titulo}>{item.title}</Text>
          <Text style={styles.resumo} numberOfLines={2}>{item.summary}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={noticias}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    flexDirection: 'row',
    marginBottom: 14,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
    padding: 10
  },
  imagem: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginRight: 12
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  resumo: {
    fontSize: 12,
    color: '#555',
    marginTop: 4
  },
  centered: {
    flex: 1, justifyContent: 'center', alignItems: 'center'
  }
});
