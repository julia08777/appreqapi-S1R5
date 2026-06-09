import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import api from '../../api/api';

export default function ProdutoScreenEditar() {
  const route = useRoute();
  const navigation = useNavigation();

  const [idProduto, setIdProduto] = useState(null);
  const [nomeProduto, setNomeProduto] = useState('');
  const [valorProduto, setValorProduto] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState(null);

  useEffect(() => {
    async function loadCategoriasEProduto() {
      try {
        const response = await api.get('/categoria');
        setCategorias(response.data.result || response.data);

        if (route.params) {
          setIdProduto(route.params.Id);
          setNomeProduto(route.params.NomeProduto);
          setValorProduto(String(route.params.Valor));
          setCategoriaId(route.params.CategoriaId || route.params.IdCategoria); 
        }
      } catch (error) {
        console.log(error);
        Alert.alert('Erro', 'Não foi possível carregar dados da API.');
      }
    }
    loadCategoriasEProduto();
  }, [route.params]);

  async function salvar() {
    if (!nomeProduto || nomeProduto.trim().length < 3) {
      Alert.alert('Atenção', 'Informe corretamente o nome do produto');
      return;
    }
    if (!categoriaId) {
      Alert.alert('Atenção', 'Selecione uma categoria');
      return;
    }
    if (!valorProduto || Number(valorProduto) <= 0) {
      Alert.alert('Atenção', 'Informe um valor válido');
      return;
    }

    try {
      await api.put(`/produto/${idProduto}`, {
        NomeProduto: nomeProduto,
        Valor: Number(valorProduto),
        CategoriaId: Number(categoriaId)
      });
      Alert.alert('Sucesso', 'Produto atualizado com sucesso!');
      navigation.goBack();
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível atualizar o produto.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Produto</Text>
      <StatusBar style="auto" />

      <Text style={styles.label}>ID do Produto:</Text>
      <TextInput value={idProduto ? String(idProduto) : ''} style={[styles.input, styles.disabledInput]} editable={false} />

      <Text style={styles.label}>Nome do Produto:</Text>
      <TextInput placeholder="Digite o nome do produto" value={nomeProduto} onChangeText={setNomeProduto} style={styles.input} />

      <Text style={styles.label}>Valor R$:</Text>
      <TextInput
        placeholder="Digite valor do produto"
        value={valorProduto}
        style={styles.input}
        keyboardType="numeric"
        onChangeText={(text) => setValorProduto(text.replace(/[^0-9.]/g, ''))}
      />

      <Text style={styles.label}>Categoria:</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={categoriaId} onValueChange={(itemValue) => setCategoriaId(itemValue)}>
          <Picker.Item label='Selecione uma categoria' value={null} />
          {categorias.map((cat) => (
            <Picker.Item key={cat.Id} label={cat.NomeCategoria} value={cat.Id} />
          ))}
        </Picker>
      </View>

      <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => navigation.goBack()}>
        <Text style={styles.textButton}>Cancelar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={salvar}>
        <Text style={[styles.textButton, { color: '#fff' }]}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({

  container:  { 
    flex: 1,
     backgroundColor: '#fff',
     alignItems: 'center', 
     padding: 10
     },

  titulo: {
     marginTop: 25, 
     marginBottom: 20, 
     fontSize: 16, 
     fontWeight: 'bold' 
    },

  label: {
     alignSelf: 'flex-start', 
     marginLeft: '2.5%', 
     marginBottom: 4, 
     fontWeight: '600' 
    },

  input: {
     borderWidth: 1, 
     borderColor: "#ddd", 
     borderRadius: 10, 
     padding: 10, 
     marginBottom: 16, 
     width: '95%', 
     height: 50 
    },

  disabledInput: { 
    backgroundColor: '#f5f5f5', 
    color: '#999'
 },

  button: {
     paddingVertical: 8, 
     paddingHorizontal: 14, 
     borderRadius: 8, 
     width: '95%', 
     height: 48, 
     alignItems: 'center', 
     justifyContent: 'center', 
     marginTop: 10 
    },

  cancelButton: { 
    backgroundColor: "#eee"
 },

  saveButton: { 
    backgroundColor: "#4CAF50" 
},

  pickerContainer: { 
    width: '95%', 
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 12, 
    marginBottom: 16 
},

  textButton: { fontSize: 16 }
});