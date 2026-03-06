import { Stack } from 'expo-router';
import { ThemeProvider, DarkTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <Stack screenOptions={{ 
        headerStyle: { backgroundColor: '#0F172A' },
        headerTintColor: '#F8FAFC',
        headerShadowVisible: false,
      }}>
        {/* On commence par la connexion */}
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="library" options={{ title: 'Ma Bibliothèque' }} />
        <Stack.Screen name="profile" options={{ title: 'Mon Profil' }} />
        <Stack.Screen name="course/[id]" options={{ title: 'Détail du Cours' }} />
        <Stack.Screen name="gatekeeper" options={{ presentation: 'fullScreenModal', headerShown: false }} />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}