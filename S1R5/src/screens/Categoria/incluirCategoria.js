import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import api from '../../api/api';

export default function CategoriaScreenIncluir() {
  const navigation = useNavigation();
  const [nomeCategoria, setNomeCategoria] = useState('');

  async function salvar() {
    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert('Atenção', 'Informe corretamente o nome da categoria (mínimo 3 caracteres)');
      return;
    }

    try {
      // envia os dados pra api
      await api.post('/categoria', { NomeCategoria: nomeCategoria });
      Alert.alert('Sucesso', 'Categoria incluída com sucesso!');
      navigation.goBack();
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível salvar a categoria.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Incluir Categoria</Text>
      <StatusBar style="auto" />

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
    alignItems: 'center' },

  titulo: { 
    marginTop: 25, 
    marginBottom: 25, 
    fontSize: 16, 
    fontWeight: 'bold' 
  },

  input: { 
    borderWidth: 1, 
    borderColor: "#ddd", 
    borderRadius: 10, 
    padding: 10, 
    marginBottom: 16, 
    width: '95%'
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
    backgroundColor: "#eee" },

  saveButton: { 
    backgroundColor: "#4CAF50" },
    
});