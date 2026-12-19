import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GuidanceProvider } from '../context/GuidanceContext';
import { colors } from '../theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <GuidanceProvider>
        <SafeAreaView edges={['top']} style={{ backgroundColor: colors.background, flex: 1 }}>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: colors.background },
              headerShown: false,
            }}
          />
        </SafeAreaView>
      </GuidanceProvider>
    </SafeAreaProvider>
  );
}
