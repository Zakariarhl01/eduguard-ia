import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

export default function Home() {
  const [isRecording, setIsRecording] = useState(false);

  // Fonction simulée pour l'import de fichier
  const handleFileUpload = (type: string) => {
    Alert.alert("Import de fichier", `Ouverture du sélecteur pour : ${type}`);
  };

  return (
    <View style={styles.container}>
      {/* Header avec Profil */}
      <View style={styles.topRow}>
        <View>
          <Text style={styles.greeting}>EduGuard AI 👋</Text>
          <Text style={styles.subtitle}>Quelle source pour ton cours ?</Text>
        </View>
        <Link href="/profile" asChild>
          <TouchableOpacity style={styles.profileBtn}>
            <Ionicons name="person" size={20} color="white" />
          </TouchableOpacity>
        </Link>
      </View>

      {/* Section Principale : Enregistrement Audio */}
      <View style={styles.mainAction}>
        <TouchableOpacity 
          style={[styles.micCircle, isRecording && styles.micActive]} 
          onPress={() => setIsRecording(!isRecording)}
        >
          <View style={[styles.micInner, isRecording && styles.micInnerActive]}>
            <Ionicons name={isRecording ? "stop" : "mic"} size={50} color="white" />
          </View>
        </TouchableOpacity>
        <Text style={styles.micLabel}>
          {isRecording ? "Enregistrement en cours..." : "Démarrer l'enregistrement vocal"}
        </Text>
      </View>

      {/* Nouvelle Section : Import de documents */}
      <View style={styles.importSection}>
        <Text style={styles.sectionTitle}>Ou importer un document</Text>
        <View style={styles.importGrid}>
          <TouchableOpacity style={styles.importCard} onPress={() => handleFileUpload('PDF')}>
            <Ionicons name="document-text" size={28} color="#EF4444" />
            <Text style={styles.importText}>Fichier PDF</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.importCard} onPress={() => handleFileUpload('Audio')}>
            <Ionicons name="musical-notes" size={28} color="#10B981" />
            <Text style={styles.importText}>Audio existant</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Navigation Basse */}
      <View style={styles.gridNav}>
        <Link href="/library" asChild>
          <TouchableOpacity style={styles.navSmallCard}>
            <Ionicons name="library" size={20} color="#3B82F6" />
            <Text style={styles.navSmallText}>Mes Cours</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/gatekeeper" asChild>
          <TouchableOpacity style={styles.navSmallCard}>
            <Ionicons name="lock-closed" size={20} color="#F59E0B" />
            <Text style={styles.navSmallText}>Mode Focus</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 25, paddingTop: 60 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 30 },
  greeting: { fontSize: 26, fontWeight: 'bold', color: 'white' },
  subtitle: { color: '#94A3B8', fontSize: 14, marginTop: 4 },
  profileBtn: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#1E293B', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  
  mainAction: { alignItems: 'center', marginVertical: 20 },
  micCircle: { width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(59, 130, 246, 0.1)', justifyContent: 'center', alignItems: 'center' },
  micActive: { backgroundColor: 'rgba(239, 68, 68, 0.1)' },
  micInner: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center', elevation: 10 },
  micInnerActive: { backgroundColor: '#EF4444' },
  micLabel: { color: '#F8FAFC', marginTop: 15, fontSize: 15, fontWeight: '500' },

  importSection: { marginTop: 30 },
  sectionTitle: { color: '#94A3B8', fontSize: 13, fontWeight: '800', marginBottom: 15, letterSpacing: 1, textTransform: 'uppercase' },
  importGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  importCard: { backgroundColor: '#1E293B', width: '48%', padding: 20, borderRadius: 20, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  importText: { color: 'white', marginTop: 10, fontSize: 14, fontWeight: '600' },

  gridNav: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 'auto', marginBottom: 10 },
  navSmallCard: { backgroundColor: '#1E293B', width: '48%', padding: 15, borderRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  navSmallText: { color: 'white', marginLeft: 10, fontWeight: '500', fontSize: 13 }
});