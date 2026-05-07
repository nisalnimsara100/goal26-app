import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { 
  useFonts, 
  Raleway_400Regular, 
  Raleway_500Medium, 
  Raleway_600SemiBold,
  Raleway_700Bold, 
  Raleway_800ExtraBold,
  Raleway_900Black 
} from '@expo-google-fonts/raleway';
import { Colors } from '../constants/colors';
import '../../global.css';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Raleway_400Regular,
    Raleway_500Medium,
    Raleway_600SemiBold,
    Raleway_700Bold,
    Raleway_800ExtraBold,
    Raleway_900Black,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
      <StatusBar style="light" backgroundColor={Colors.navyDeep} />
      <Stack screenOptions={{ 
        headerShown: false, 
        contentStyle: { backgroundColor: Colors.navyDeep } 
      }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
