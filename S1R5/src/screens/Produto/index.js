import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import api from '../../api/api';

export default function ProdutoScreen() {
  const navigation = useNavigation();
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    try {
      const response = await api.get('/produto');
      setProdutos(response.data.result || response.data);
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível carregar os produtos.');
    }
  }

  async function handleDelete(id) {
    Alert.alert('Confirmação', 'Excluir produto', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.delete(`/produto/${id}`);
            Alert.alert('Sucesso', 'Produto excluído com sucesso!');
            await loadData();
          } catch (error) {
            console.log(error);
            Alert.alert('Erro', 'Não foi possível excluir o produto.');
          }
        }
      }
    ]);
  }

  function openEdit(item) {
    navigation.navigate('ProdutoScreenEditar', item);
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.titleScreen}>Gestão de produtos</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('ProdutoScreenIncluir')}>
          <Text style={styles.addButtonText}>+ Novo</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.Id)}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
        <View style={styles.card}>
        <View style={styles.sideBar} />
        <View style={styles.cardInner}>
        <View style={styles.cardContent}>
        <Text style={styles.title}>ID: {item.Id}</Text>
        <Text style={styles.title}>Produto: {item.NomeProduto}</Text>
        <Text style={styles.title}>Valor R$: {Number(item.Valor).toFixed(2)}</Text>
        <Text style={styles.title}>Categoria: {item.NomeCategoria}</Text>
        </View>
        <View style={styles.actions}>
        <TouchableOpacity style={[styles.iconButton, { backgroundColor: "#E3F2FD" }]} onPress={() => openEdit(item)}>
        <Text style={styles.iconText}>✏️ Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.iconButton, { backgroundColor: "#FFEBEE" }]} onPress={() => handleDelete(item.Id)}>
        <Text style={styles.iconText}>🗑️ Excluir</Text>
        </TouchableOpacity>
        </View>
        </View>
        </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#fff' 
  },

  sideBar: { 
    width: 6,
    backgroundColor: "#FF9800" 
  },

  cardInner: {
     flex: 1,
  padding: 16
},

  header: {
     flexDirection: "row",
     justifyContent: "space-between",
     alignItems: "center",
     paddingHorizontal: 16,
     paddingTop: 20 
    },

  titleScreen: {
     fontSize: 18,
     fontWeight: "bold",
     color: "#1E293B" 
    },

  addButton: {
     backgroundColor: "#4CAF50",
     paddingVertical: 6,
     paddingHorizontal: 12, 
     borderRadius: 20 
   },

  addButtonText: { 
    color: "#fff", 
    fontWeight: "600",
    fontSize: 14 
    },

  card: { 
    flexDirection: 'row',
    width: '95%', 
    backgroundColor: "#ffffff",
    borderRadius: 12,
    marginTop: 12, 
    marginHorizontal: 10,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 }         
 },
  cardContent:
   { marginBottom: 12 },

  title: 
  { 
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 2 
},

  actions: { 
    flexDirection: "row",
     justifyContent: "flex-end" 
    },

  iconButton: {
     paddingVertical: 8, 
     paddingHorizontal: 16,
     borderRadius: 6,
     marginLeft: 8,
     justifyContent: 'center', 
     alignItems: 'center' 
    },
    
  iconText: { fontWeight: "600" }
});