
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// EXERCÍCIO 1 - BOAS-VINDAS
function BoasVindas() {
  useEffect(() => {
    Alert.alert('Bem-vindo ao sistema!');
  }, []);

  return null;
}

// EXERCÍCIO 2 - CONTADOR
function Contador() {
  const [contador, setContador] = useState(0);
  const primeiraRenderizacao = useRef(true);

  useEffect(() => {
    if (primeiraRenderizacao.current) {
      primeiraRenderizacao.current = false;
      return;
    }

    console.log('O contador foi alterado!');
  }, [contador]);

  return (
    <View style={styles.card}>
      <Text style={styles.subtitulo}>Exercício 2 - Contador</Text>

      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.botoes}>
        <Button
          title="Aumentar +"
          onPress={() => setContador(contador + 1)}
        />

        <Button
          title="Diminuir -"
          onPress={() => setContador(contador - 1)}
        />
      </View>
    </View>
  );
}

// EXERCÍCIO 3 - ALTERANDO O TÍTULO
function AlterarTitulo() {
  const [nome, setNome] = useState('');
  const [titulo, setTitulo] = useState('Olá!');

  useEffect(() => {
    const nomeFormatado = nome.trim();

    if (nomeFormatado) {
      setTitulo(`Olá, ${nomeFormatado}!`);
    } else {
      setTitulo('Olá!');
    }
  }, [nome]);

  return (
    <View style={styles.card}>
      <Text style={styles.subtitulo}>Exercício 3 - Alterar título</Text>

      <Text style={styles.titulo}>{titulo}</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />
    </View>
  );
}

// TELA PRINCIPAL
export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <BoasVindas />

      <Text style={styles.cabecalho}>Meu Aplicativo</Text>
      <Text style={styles.descricao}>
        Exercícios de React Native
      </Text>

      <Contador />

      <AlterarTitulo />
    </ScrollView>
  );
}

// ESTILIZAÇÃO
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5EFE6',
    padding: 20,
    paddingTop: 60,
  },

  cabecalho: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#593B2C',
    textAlign: 'center',
  },

  descricao: {
    fontSize: 16,
    color: '#806451',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 3,
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#754C35',
    marginBottom: 15,
  },

  numero: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#593B2C',
    textAlign: 'center',
    marginBottom: 15,
  },

  botoes: {
    gap: 10,
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#593B2C',
    marginBottom: 15,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#B9A18D',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#FFFFFF',
  },
});
