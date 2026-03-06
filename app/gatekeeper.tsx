import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Gatekeeper() {
  const router = useRouter();

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="lock-closed" size={50} color="#F59E0B" />
        <Text style={styles.title}>Temps écoulé !</Text>
        <Text style={styles.subtitle}>Prouve que tu as révisé pour débloquer tes applications.</Text>
        
        <View style={styles.quizBox}>
          <Text style={styles.question}>Explique en une phrase la loi d'Inertie :</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Écris ta réponse ici..." 
            placeholderTextColor="#64748B"
            multiline
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Valider la réponse</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', justifyContent: 'center', padding: 25 },
  card: { backgroundColor: '#1E293B', padding: 30, borderRadius: 30, alignItems: 'center' },
  title: { color: '#F8FAFC', fontSize: 26, fontWeight: 'bold', marginTop: 15 },
  subtitle: { color: '#94A3B8', textAlign: 'center', marginTop: 10, fontSize: 15 },
  quizBox: { width: '100%', marginTop: 30 },
  question: { color: '#3B82F6', fontWeight: '700', marginBottom: 12 },
  input: { backgroundColor: '#0F172A', color: 'white', padding: 15, borderRadius: 15, height: 100, textAlignVertical: 'top', borderWeight: 1, borderColor: '#334155' },
  button: { backgroundColor: '#3B82F6', width: '100%', padding: 18, borderRadius: 15, marginTop: 25, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});