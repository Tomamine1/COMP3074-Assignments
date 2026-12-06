import 'react-native-gesture-handler';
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

//Drawer container
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();

//Drawer page
export default function App() {
return (
  <NavigationContainer>
    <Drawer.Navigator initialRouteName="Pay Calculator">
      <Drawer.Screen
        name="Pay Calculator"
        component={PayCalculatorScreen}
      />
      <Drawer.Screen
        name="About"
        component={AboutScreen}
      />
    </Drawer.Navigator>
  </NavigationContainer>
);
}
//Calculation logic
function PayCalculatorScreen({ navigation }) {
const [hoursWorked, setHoursWorked] = useState('');
const [hourlyRate, setHourlyRate] = useState('');
const [taxRate, setTaxRate] = useState('');
const [pay, setPay] = useState(0);
const [overtimePay, setOvertimePay] = useState(0);
const [totalPay, setTotalPay] = useState(0);
const [tax, setTax] = useState(0);

  const calculatePay = () => {
    const hours = Number(hoursWorked);
    const rate = Number(hourlyRate);
    const taxPercentage = Number(taxRate);

  let regularPay = 0;
  let extraPay = 0;

  if (hours <= 40) {
    regularPay = hours * rate;
  } else {
    regularPay = 40 * rate;
    extraPay = (hours - 40) * rate * 1.5;
  }

  const total = regularPay + extraPay;
  const taxAmount = regularPay * (taxPercentage / 100);

  setPay(regularPay);
  setOvertimePay(extraPay)
  setTotalPay(total);
  setTax(taxAmount);
}

//UI for user input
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

{/*button Calculate Pay */}

        <Pressable style={styles.calculateButton}
        onPress={calculatePay}>
            <Text style={styles.buttonText}>Calculate Pay</Text>
        </Pressable>

      </View>

{/*Show the result */}

      <View style={styles.results}>
        <Text style={styles.resultsTitle}>Results</Text>

        <Text style={styles.resultText}>Pay: ${pay.toFixed(2)}</Text>
        <Text style={styles.resultText}>Overtime Pay: ${overtimePay.toFixed(2)}</Text>
        <Text style={styles.resultText}>Total Pay: ${totalPay.toFixed(2)}</Text>
        <Text style={styles.resultText}>Tax: ${tax.toFixed(2)}</Text>
      </View>
    {/* About button*/}
        <Pressable
          style={styles.calculateButton}
          onPress={() => navigation.navigate('About')}
        >
          <Text style={styles.buttonText}>About</Text>
        </Pressable>

    </ScrollView>
  );

}

//About Page

function AboutScreen({ navigation  }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About</Text>

      <Text style={styles.resultText}>Name: Mohamed Amine OUATAR</Text>
      <Text style={styles.resultText}>Student ID: 101579629</Text>

      <Pressable
        style={styles.calculateButton}
        onPress={() => navigation.navigate('Pay Calculator')}
      >
        <Text style={styles.buttonText}>Back to Main</Text>
      </Pressable>
    </View>
  );
}

//Style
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
  fontSize: 16,
  fontWeight: 'bold',
  },

});