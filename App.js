import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  KeyboardAvoidingView, 
  Platform, 
  SafeAreaView,
  ScrollView
} from 'react-native';

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');
  const [mensagem, setMensagem] = useState('');

  const calcularIMC = () => {
    if (!peso || !altura) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }

    const p = parseFloat(peso.replace(',', '.'));
    let a = parseFloat(altura.replace(',', '.'));

    if (isNaN(p) || isNaN(a) || p <= 0 || a <= 0) {
      Alert.alert('Erro', 'Insira valores válidos.');
      return;
    }

    if (a > 3) a = a / 100;

    const valorImc = (p / (a * a)).toFixed(2);
    setImc(valorImc);

    if (valorImc < 18.5) {
      setClassificacao('Abaixo do peso');
      setMensagem('Procure orientação nutricional.');
    } else if (valorImc < 24.9) {
      setClassificacao('Peso normal');
      setMensagem('Mantenha seus hábitos saudáveis.');
    } else if (valorImc < 29.9) {
      setClassificacao('Sobrepeso');
      setMensagem('Pratique exercícios regularmente.');
    } else if (valorImc < 34.9) {
      setClassificacao('Obesidade Grau I');
      setMensagem('Procure orientação profissional.');
    } else if (valorImc < 39.9) {
      setClassificacao('Obesidade Grau II');
      setMensagem('Monitore sua saúde de perto.');
    } else {
      setClassificacao('Obesidade Grau III');
      setMensagem('Busque ajuda médica imediata.');
    }
  };

  const limpar = () => {
    setPeso('');
    setAltura('');
    setImc(null);
    setClassificacao('');
    setMensagem('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <Text style={styles.title}>Calculadora de IMC</Text>
          
          <View style={styles.card}>
            <Text style={styles.label}>Peso (kg)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 70"
              keyboardType="numeric"
              value={peso}
              onChangeText={setPeso}
            />

            <Text style={styles.label}>Altura (m ou cm)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 1.75"
              keyboardType="numeric"
              value={altura}
              onChangeText={setAltura}
            />

            <TouchableOpacity style={styles.button} onPress={calcularIMC}>
              <Text style={styles.buttonText}>CALCULAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonClear} onPress={limpar}>
              <Text style={styles.buttonClearText}>Limpar</Text>
            </TouchableOpacity>
          </View>

          {imc && (
            <View style={styles.resultCard}>
              <Text style={styles.resultValue}>{imc}</Text>
              <Text style={styles.resultStatus}>{classificacao}</Text>
              <Text style={styles.resultMsg}>{mensagem}</Text>
            </View>
          )}
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4FF',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  label: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#F8FAFC',
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  button: {
    backgroundColor: '#2563EB',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonClear: {
    marginTop: 15,
    alignItems: 'center',
  },
  buttonClearText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  resultCard: {
    backgroundColor: '#FFF',
    marginTop: 20,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    borderTopWidth: 5,
    borderTopColor: '#2563EB',
  },
  resultValue: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  resultStatus: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2563EB',
    marginVertical: 5,
  },
  resultMsg: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 14,
  },
});
