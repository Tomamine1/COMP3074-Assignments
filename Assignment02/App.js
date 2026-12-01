
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  Pressable,
} from 'react-native';


export default function App() {
  const [hoursWorked, setHoursWorked] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Pay Calculator</Text>
      <Text style={styles.subtitle}>Calculate your weekly pay</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Hours Worked</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter hours worked"
          value={hoursWorked}
          onChangeText={setHoursWorked}
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Hourly Rate ($)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter hourly rate"
          value={hourlyRate}
          onChangeText={setHourlyRate}
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Tax Rate (%)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter tax rate"
          value={taxRate}
          onChangeText={setTaxRate}
          keyboardType="decimal-pad"
        />

        <Pressable style={styles.calculateButton}>
            <Text style={styles.buttonText}>Calculate Pay</Text>
        </Pressable>

      </View>

      <View style={styles.results}>
        <Text style={styles.resultsTitle}>Results</Text>

        <Text style={styles.resultText}>Pay: $0.00</Text>
        <Text style={styles.resultText}>Overtime Pay: $0.00</Text>
        <Text style={styles.resultText}>Total Pay: $0.00</Text>
        <Text style={styles.resultText}>Tax: $0.00</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F6F9',
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2679CA',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  results: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginTop: 24,
    elevation: 3,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2679CA',
    marginBottom: 16,
  },
  resultText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
  },

  calculateButton: {
  backgroundColor: '#2679CA',
  padding: 16,
  borderRadius: 8,
  alignItems: 'center',
  marginTop: 24,
  },

  buttonText: {
  color: '#FFFFFF',
  frontSize: 16,
  frontWeight: 'bold',
  },

});