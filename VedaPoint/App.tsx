import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { supabase } from './lib/supabase'; // This imports the bridge you built

export default function App() {
  // This function runs automatically when the app loads
  useEffect(() => {
    async function testWrite() {
      // Step 1: Try to insert a row into your 'inventory' table
      const { data, error } = await supabase
        .from('inventory')
        .insert([{ 
          product_name: 'Veda Test Item', 
          barcode: '00000000', 
          health_score: 'A' 
        }]);

      // Step 2: Log the result to your terminal
      if (error) {
        console.error('❌ Database Error:', error.message);
      } else {
        console.log('✅ Success! Data saved to Supabase.');
      }
    }
    
    testWrite();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>VedaPoint: Database Linked!</Text>
      <Text style={styles.subtext}>Check your VS Code terminal for the success message.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fcfaf2', alignItems: 'center', justifyContent: 'center' },
  text: { color: '#4a5d4e', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  subtext: { color: '#666', fontSize: 14 }
});