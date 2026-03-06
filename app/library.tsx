import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

export default function Library() {
  // États pour gérer la modale et le nouveau cours
  const [modalVisible, setModalVisible] = useState(false);
  const [courseName, setCourseName] = useState('');

  const handleCreateCourse = () => {
    if (courseName.trim() === '') {
      Alert.alert("Erreur", "Donne un nom à ton cours !");
      return;
    }
    Alert.alert("Succès", `Le cours "${courseName}" est en cours d'analyse par l'IA...`);
    setModalVisible(false);
    setCourseName('');
  };

  const courses = [
    { id: 1, title: 'Physique: Lois de Newton', date: 'Hier, 14:00', subject: 'Histoire', color: '#EF4444' },
    { id: 2, title: 'Histoire: Guerre Froide', date: '2 Mars, 09:30', subject: 'Physique', color: '#3B82F6' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>Mes Cours</Text>
        {courses.map(course => (
          <Link key={course.id} href={`/course/${course.id}`} asChild>
            <TouchableOpacity style={styles.courseCard}>
              <View style={[styles.indicator, { backgroundColor: course.color }]} />
              <View>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.courseMeta}>{course.subject} • {course.date}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#475569" style={{ marginLeft: 'auto' }} />
            </TouchableOpacity>
          </Link>
        ))}
      </ScrollView>

      {/* BOUTON FLOTTANT + NOUVEAU */}
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={28} color="white" />
        <Text style={styles.fabText}>Nouveau</Text>
      </TouchableOpacity>

      {/* MODALE D'AJOUT DE COURS */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Nouveau Cours</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#94A3B8" />
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Nom du cours (ex: Algèbre)"
              placeholderTextColor="#64748B"
              value={courseName}
              onChangeText={setCourseName}
            />

            <Text style={styles.uploadLabel}>Ajouter une source :</Text>
            
            <View style={styles.dropZone}>
              <Ionicons name="cloud-upload-outline" size={40} color="#3B82F6" />
              <Text style={styles.dropZoneText}>Glisse ton PDF ou ton Audio ici</Text>
              <View style={styles.dropZoneButtons}>
                <TouchableOpacity style={styles.miniBtn} onPress={() => Alert.alert("Fichier", "Sélecteur PDF ouvert")}>
                  <Ionicons name="document-text" size={18} color="white" />
                  <Text style={styles.miniBtnText}>PDF</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.miniBtn, {backgroundColor: '#10B981'}]} onPress={() => Alert.alert("Audio", "Sélecteur Audio ouvert")}>
                  <Ionicons name="musical-notes" size={18} color="white" />
                  <Text style={styles.miniBtnText}>Audio</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.createBtn} onPress={handleCreateCourse}>
              <Text style={styles.createBtnText}>Générer le résumé IA</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  title: { color: 'white', fontSize: 28, fontWeight: 'bold', marginBottom: 20, paddingTop: 40 },
  courseCard: { backgroundColor: '#1E293B', padding: 18, borderRadius: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
  indicator: { width: 4, height: 40, borderRadius: 2, marginRight: 15 },
  courseTitle: { color: 'white', fontSize: 16, fontWeight: '700' },
  courseMeta: { color: '#94A3B8', fontSize: 13, marginTop: 4 },
  
  fab: { position: 'absolute', bottom: 30, right: 20, backgroundColor: '#3B82F6', flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 30, elevation: 10, shadowColor: '#3B82F6', shadowOpacity: 0.5, shadowRadius: 10 },
  fabText: { color: 'white', fontWeight: 'bold', fontSize: 16, marginLeft: 8 },

  // Styles de la Modale
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#1E293B', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, paddingBottom: 50 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  input: { backgroundColor: '#0F172A', color: 'white', padding: 15, borderRadius: 12, fontSize: 16, marginBottom: 20, borderWidth: 1, borderColor: '#334155' },
  uploadLabel: { color: '#94A3B8', fontSize: 14, fontWeight: '600', marginBottom: 10, textTransform: 'uppercase' },
  dropZone: { backgroundColor: '#0F172A', borderStyle: 'dashed', borderWidth: 2, borderColor: '#3B82F6', borderRadius: 20, padding: 30, alignItems: 'center', marginBottom: 25 },
  dropZoneText: { color: '#64748B', marginTop: 10, marginBottom: 20 },
  dropZoneButtons: { flexDirection: 'row', gap: 10 },
  miniBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EF4444', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 10 },
  miniBtnText: { color: 'white', marginLeft: 5, fontWeight: 'bold' },
  createBtn: { backgroundColor: '#3B82F6', padding: 18, borderRadius: 15, alignItems: 'center' },
  createBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});