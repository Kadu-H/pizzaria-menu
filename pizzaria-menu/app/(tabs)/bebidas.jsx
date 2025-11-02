import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

export default function BebidasScreen() {
  const bebidas = [
    {
      id: 1,
      nome: 'Coca-Cola 2L',
      descricao: 'Refrigerante',
      preco: 'R$ 10,00',
      imagem: 'https://superprix.vteximg.com.br/arquivos/ids/210608-600-600/BMo6Zlso.png?v=638083543189830000'
    },
    {
      id: 2,
      nome: 'Guaraná 2L',
      descricao: 'Refrigerante',
      preco: 'R$ 9,00',
      imagem: 'https://io.convertiez.com.br/m/superpaguemenos/shop/products/images/14062/medium/refrigerante-antarctica-guarana-2l_18875.png'
    },
    {
      id: 3,
      nome: 'Suco de Laranja',
      descricao: 'Natural 500ml',
      preco: 'R$ 8,00',
      imagem: 'https://www.padariapampulha.com.br/wp-content/uploads/2023/12/95587.png'
    },
    {
      id: 4,
      nome: 'Água Mineral',
      descricao: 'Sem gás 500ml',
      preco: 'R$ 3,00',
      imagem: 'https://io.convertiez.com.br/m/superpaguemenos/shop/products/images/15890/medium/agua-mineral-crystal-sem-gas-500ml_89544.png'
    },
    {
      id: 5,
      nome: 'Cerveja Heineken',
      descricao: 'Long neck 330ml',
      preco: 'R$ 7,00',
      imagem: 'https://acdn-us.mitiendanube.com/stores/001/165/503/products/heineken-355ml1-1e6ab1b6f9c20186e915917365662226-1024-1024.jpg'
    },
    {
      id: 6,
      nome: 'Limonada',
      descricao: 'Suíça 500ml',
      preco: 'R$ 9,00',
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSctjAXPRSDnMiHsCDpAOs_bEB7yFd_8yYHug&s'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bebidas</Text>
        <Text style={styles.headerSubtitle}>Para acompanhar sua pizza</Text>
      </View>

      <View style={styles.bebidaList}>
        {bebidas.map((bebida) => (
          <View key={bebida.id} style={styles.bebidaCard}>
            <Image source={{ uri: bebida.imagem }} style={styles.bebidaImage} />
            <View style={styles.bebidaInfo}>
              <Text style={styles.bebidaNome}>{bebida.nome}</Text>
              <Text style={styles.bebidaDescricao}>{bebida.descricao}</Text>
              <Text style={styles.bebidaPreco}>{bebida.preco}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#d32f2f',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    marginTop: 5,
  },
  bebidaList: {
    padding: 15,
  },
  bebidaCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bebidaImage: {
    width: 120,
    height: 120,
  },
  bebidaInfo: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  bebidaNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  bebidaDescricao: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  bebidaPreco: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
});