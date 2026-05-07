import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/colors';
import '../../global.css';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" backgroundColor={Colors.navyDeep} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.navyDeep } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
