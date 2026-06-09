import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import api from '../../api/api';

export default function CategoriaScreenEditar() {
  const route = useRoute();
  const navigation = useNavigation();

  const [nomeCategoria, setNomeCategoria] = useState('');
  const [idCategoria, setIdCategoria] = useState(null);
  
  useEffect(() => {    
    if (route.params) {
      setIdCategoria(route.params.Id);
      setNomeCategoria(route.params.NomeCategoria);
    }
  }, [route.params]);

  async function salvar() {
    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert('Atenção', 'Informe corretamente o nome da categoria');
      return;
    }

    try {
      await api.put(`/categoria/${idCategoria}`, { NomeCategoria: nomeCategoria });
      Alert.alert('Sucesso', 'Categoria atualizada com sucesso!');
      navigation.goBack();
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível atualizar a categoria.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Categoria</Text>
      <StatusBar style="auto" />

      {/*Input de ID desabilitado*/}
      <Text style={styles.label}>ID da Categoria:</Text>
      <TextInput
        value={idCategoria ? String(idCategoria) : ''}
        style={[styles.input, styles.disabledInput]}
        editable={false} 
      />

      <Text style={styles.label}>Nome da Categoria:</Text>
      <TextInput
        placeholder="Digite o nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria}
        style={styles.input}
      />

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => navigation.goBack()}>
          <Text>Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={salvar}>
          <Text style={{ color: "#fff" }}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    alignItems: 'center', 
    padding: 10 
  },

  titulo: { 
    marginTop: 25, 
    marginBottom: 25, 
    fontSize: 16, 
    fontWeight: 'bold' 
  },

  label: {
     alignSelf: 'flex-start',
     marginLeft: '2.5%', 
     marginBottom: 5, 
     fontWeight: '600'
     },

  input: { 
    borderWidth: 1, 
    borderColor: "#ddd", 
    borderRadius: 10, 
    padding: 10, 
    marginBottom: 16, 
    width: '95%'
   },

  disabledInput: {
     backgroundColor: '#f5f5f5', 
     color: '#999'
     },

  actions: {
     flexDirection: "row", 
     justifyContent: "flex-end", 
     width: '95%'
     },

  button: { 
    paddingVertical: 10, 
    paddingHorizontal: 20, 
    borderRadius: 8, 
    marginLeft: 8
  },

  cancelButton: { 
    backgroundColor: "#eee"
   },

  saveButton: {
     backgroundColor: "#4CAF50" 
    },

  });