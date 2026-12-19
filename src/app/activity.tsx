import { router } from 'expo-router';
import { ArrowRight, BookOpenCheck } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppFrame, PageHeader } from '../components/AppFrame';
import { colors } from '../theme';

export default function ActivityScreen() {
  return (
    <AppFrame activeTab="activity">
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <PageHeader title="My activity" onBack={() => router.replace('/')} />
        <View style={styles.emptyIcon}>
          <BookOpenCheck size={28} color={colors.green} strokeWidth={1.7} />
        </View>
        <Text style={styles.title}>Your journey starts here.</Text>
        <Text style={styles.subtitle}>Once reviewed calculators are available, your saved work will live here.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/')}
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <Text style={styles.actionText}>Explore calculators</Text>
          <ArrowRight size={17} color="#FFFFFF" />
        </Pressable>
      </ScrollView>
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 30, paddingTop: 14, paddingBottom: 30 },
  emptyIcon: { alignItems: 'center', alignSelf: 'center', backgroundColor: colors.greenLight, borderRadius: 24, height: 72, justifyContent: 'center', marginBottom: 22, width: 72 },
  title: { color: colors.ink, fontFamily: 'Georgia', fontSize: 26, fontWeight: '700', textAlign: 'center' },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 9, textAlign: 'center' },
  action: { alignItems: 'center', alignSelf: 'center', backgroundColor: colors.green, borderRadius: 15, flexDirection: 'row', gap: 10, marginTop: 22, paddingHorizontal: 17, paddingVertical: 13 },
  actionText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});
