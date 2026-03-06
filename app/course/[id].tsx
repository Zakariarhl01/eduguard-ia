import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// 1. On définit une base de données fictive avec du contenu réel
const COURSE_DATA: Record<string, any> = {
  '1': {
    title: 'Physique : Lois de Newton',
    summary: "Ce cours explore les bases de la dynamique classique. Nous avons vu comment les forces agissent sur les objets en mouvement et pourquoi un objet conserve son état de mouvement sans intervention extérieure.",
    concepts: [
      { 
        term: "Principe d'Inertie", 
        definition: "Tout corps persévère dans l'état de repos ou de mouvement uniforme en ligne droite dans lequel il se trouve, à moins qu'une force n'agisse sur lui." 
      },
      { 
        term: "F = ma", 
        definition: "La force nette exercée sur un objet est égale au produit de sa masse par son accélération. C'est la loi fondamentale de la dynamique." 
      },
      { 
        term: "Action-Réaction", 
        definition: "Pour chaque action, il existe une réaction égale et opposée. Si vous poussez un mur, le mur vous repousse avec la même force." 
      }
    ]
  },
  '2': {
    title: 'Histoire : Guerre Froide',
    summary: "Analyse de la période de tension entre 1947 et 1991. Le cours se concentre sur l'opposition idéologique, technologique et nucléaire entre les deux superpuissances : les USA et l'URSS.",
    concepts: [
      { 
        term: "Le Rideau de Fer", 
        definition: "Frontière idéologique et physique coupant l'Europe en deux entre les pays sous influence soviétique et les pays occidentaux." 
      },
      { 
        term: "Dissuasion Nucléaire", 
        definition: "Stratégie consistant à posséder l'arme atomique pour empêcher l'adversaire d'attaquer, par peur d'une destruction mutuelle assurée (MAD)." 
      },
      { 
        term: "Plan Marshall", 
        definition: "Aide financière massive des États-Unis pour la reconstruction de l'Europe après 1945, visant aussi à limiter l'influence du communisme." 
      }
    ]
  },
  '3': {
    title: 'Macroéconomie 101',
    summary: "Introduction aux grands agrégats économiques. Nous avons étudié comment la richesse d'un pays est mesurée et quels facteurs influencent la croissance à long terme.",
    concepts: [
      { 
        term: "PIB (Produit Intérieur Brut)", 
        definition: "Indicateur économique qui mesure la valeur totale de la production de richesses (biens et services) à l'intérieur d'un pays sur une année." 
      },
      { 
        term: "Inflation", 
        definition: "Perte du pouvoir d'achat de la monnaie qui se traduit par une augmentation générale et durable des prix des biens et services." 
      },
      { 
        term: "Offre et Demande", 
        definition: "Modèle qui explique comment les prix se forment sur un marché selon la quantité de produits disponibles et le désir des acheteurs." 
      }
    ]
  }
};

export default function Notebook() {
  const { id } = useLocalSearchParams();
  
  // 2. On récupère les données selon l'ID, ou on met un contenu par défaut
  const course = COURSE_DATA[id as string] || COURSE_DATA['1'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.label}>RÉSUMÉ DU COURS</Text>
        <Text style={styles.courseTitleHeader}>{course.title}</Text>
        <Text style={styles.body}>{course.summary}</Text>
      </View>

      <Text style={styles.sectionTitle}>Concepts à retenir</Text>
      
      {course.concepts.map((item: any, index: number) => (
        <View key={index} style={styles.conceptCard}>
          <Text style={styles.conceptTitle}>{item.term}</Text>
          <Text style={styles.conceptDesc}>{item.definition}</Text>
        </View>
      ))}
      
      <View style={{ height: 40 }} /> 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 20 },
  headerCard: { backgroundColor: '#1E293B', padding: 20, borderRadius: 20, marginBottom: 30, borderWidth: 1, borderColor: '#334155' },
  courseTitleHeader: { color: '#F8FAFC', fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  label: { color: '#3B82F6', fontWeight: '800', fontSize: 12, marginBottom: 8, letterSpacing: 1 },
  body: { color: '#CBD5E1', fontSize: 15, lineHeight: 22 },
  sectionTitle: { color: '#F8FAFC', fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  conceptCard: { backgroundColor: '#1E293B', padding: 18, borderRadius: 15, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#3B82F6', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  conceptTitle: { color: '#3B82F6', fontSize: 17, fontWeight: '700' },
  conceptDesc: { color: '#94A3B8', fontSize: 14, marginTop: 8, lineHeight: 20 }
});