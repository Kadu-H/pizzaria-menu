import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function PizzasScreen() {
  const pizzas = [
    {
      id: 1,
      nome: 'Margherita',
      descricao: 'Molho de tomate, mussarela e manjericão',
      precos: {
        pequena: 25.00,
        media: 35.00,
        grande: 45.00
      },
      imagem: 'https://www.comidaereceitas.com.br/wp-content/uploads/2024/02/pizza-marguerita-com-mozzarella-de-bufala-780x782.jpg'
    },
    {
      id: 2,
      nome: 'Calabresa',
      descricao: 'Molho de tomate, mussarela e calabresa',
      precos: {
        pequena: 28.00,
        media: 38.00,
        grande: 48.00
      },
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRARDAerKioZxW6TKiKAPVWqDZPMCmplzG01Q&s'
    },
    {
      id: 3,
      nome: 'Portuguesa',
      descricao: 'Presunto, ovos, cebola, azeitona e mussarela',
      precos: {
        pequena: 32.00,
        media: 42.00,
        grande: 52.00
      },
      imagem: 'https://www.clonepizza.com.br/wp-content/uploads/PORTUGUESA-1.jpg'
    },
    {
      id: 4,
      nome: 'Quatro Queijos',
      descricao: 'Mussarela, gorgonzola, provolone e parmesão',
      precos: {
        pequena: 35.00,
        media: 45.00,
        grande: 55.00
      },
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGC7nae_1sfmJfbr9CSl2lPgwXHyNFjZtilA&s'
    },
    {
      id: 5,
      nome: 'Frango com Catupiry',
      descricao: 'Frango desfiado, catupiry e mussarela',
      precos: {
        pequena: 30.00,
        media: 40.00,
        grande: 50.00
      },
      imagem: 'https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg'
    },
    {
      id: 6,
      nome: 'Pepperoni',
      descricao: 'Molho de tomate, mussarela e pepperoni',
      precos: {
        pequena: 38.00,
        media: 48.00,
        grande: 58.00
      },
      imagem: 'https://images.pexels.com/photos/2619970/pexels-photo-2619970.jpeg'
    }
  ];

  const [tamanhosSelecionados, setTamanhosSelecionados] = useState({});

  const selecionarTamanho = (pizzaId, tamanho) => {
    setTamanhosSelecionados({
      ...tamanhosSelecionados,
      [pizzaId]: tamanho
    });
  };

  const getTamanhoSelecionado = (pizzaId) => {
    return tamanhosSelecionados[pizzaId] || 'media';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nossas Pizzas</Text>
        <Text style={styles.headerSubtitle}>Feitas com ingredientes frescos</Text>
      </View>

      <View style={styles.pizzaList}>
        {pizzas.map((pizza) => {
          const tamanhoAtual = getTamanhoSelecionado(pizza.id);
          const precoAtual = pizza.precos[tamanhoAtual];

          return (
            <View key={pizza.id} style={styles.pizzaCard}>
              <Image source={{ uri: pizza.imagem }} style={styles.pizzaImage} />
              <View style={styles.pizzaInfo}>
                <Text style={styles.pizzaNome}>{pizza.nome}</Text>
                <Text style={styles.pizzaDescricao}>{pizza.descricao}</Text>

                <View style={styles.tamanhoContainer}>
                  <TouchableOpacity
                    style={[
                      styles.tamanhoButton,
                      tamanhoAtual === 'pequena' && styles.tamanhoButtonAtivo
                    ]}
                    onPress={() => selecionarTamanho(pizza.id, 'pequena')}
                  >
                    <Text style={[
                      styles.tamanhoTexto,
                      tamanhoAtual === 'pequena' && styles.tamanhoTextoAtivo
                    ]}>P</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.tamanhoButton,
                      tamanhoAtual === 'media' && styles.tamanhoButtonAtivo
                    ]}
                    onPress={() => selecionarTamanho(pizza.id, 'media')}
                  >
                    <Text style={[
                      styles.tamanhoTexto,
                      tamanhoAtual === 'media' && styles.tamanhoTextoAtivo
                    ]}>M</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.tamanhoButton,
                      tamanhoAtual === 'grande' && styles.tamanhoButtonAtivo
                    ]}
                    onPress={() => selecionarTamanho(pizza.id, 'grande')}
                  >
                    <Text style={[
                      styles.tamanhoTexto,
                      tamanhoAtual === 'grande' && styles.tamanhoTextoAtivo
                    ]}>G</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.pizzaPreco}>
                  R$ {precoAtual.toFixed(2).replace('.', ',')}
                </Text>
              </View>
            </View>
          );
        })}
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
  pizzaList: {
    padding: 15,
  },
  pizzaCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  pizzaImage: {
    width: '100%',
    height: 200,
  },
  pizzaInfo: {
    padding: 15,
  },
  pizzaNome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  pizzaDescricao: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  pizzaPreco: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  tamanhoContainer: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 12,
  },
  tamanhoButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#d32f2f',
    backgroundColor: '#fff',
  },
  tamanhoButtonAtivo: {
    backgroundColor: '#d32f2f',
  },
  tamanhoTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  tamanhoTextoAtivo: {
    color: '#fff',
  },
});