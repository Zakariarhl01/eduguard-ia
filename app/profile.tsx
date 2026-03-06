import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Profile() {
  const router = useRouter();
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.userSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarLabel}>JD</Text>
        </View>
        <Text style={styles.name}>Jean Dupont</Text>
        <Text style={styles.email}>jean.dupont@edu.fr</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}><Text style={styles.statVal}>14</Text><Text style={styles.statLab}>Cours</Text></View>
        <View style={styles.statItem}><Text style={styles.statVal}>8</Text><Text style={styles.statLab}>Séries</Text></View>
        <View style={styles.statItem}><Text style={styles.statVal}>92%</Text><Text style={styles.statLab}>Quiz</Text></View>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="settings-outline" size={22} color="#3B82F6" />
          <Text style={styles.menuText}>Paramètres</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => router.replace('/login')}>
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
          <Text style={[styles.menuText, { color: '#EF4444' }]}>Déconnexion</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  userSection: { alignItems: 'center', padding: 40 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  avatarLabel: { color: 'white', fontSize: 30, fontWeight: 'bold' },
  name: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  email: { color: '#64748B' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#1E293B' },
  statItem: { alignItems: 'center' },
  statVal: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  statLab: { color: '#64748B', fontSize: 12 },
  menu: { padding: 25 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', padding: 18, borderRadius: 15, marginBottom: 10 },
  menuText: { color: 'white', marginLeft: 15, fontSize: 16 }
});