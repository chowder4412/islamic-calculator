import { router } from 'expo-router';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  CircleDollarSign,
  Heart,
  Landmark,
  Scale,
  Sparkles,
  Wallet,
} from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppFrame, BrandHeader, ProfilePill } from '../components/AppFrame';
import { guidanceLabel, useGuidance } from '../context/GuidanceContext';
import { colors } from '../theme';

const calculators = [
  { id: 'zakat', label: 'Zakat', detail: 'Wealth & giving', icon: CircleDollarSign, tone: colors.greenLight },
  { id: 'diyah', label: 'Diyah', detail: 'Compensation', icon: Landmark, tone: colors.goldLight },
  { id: 'sadaqah', label: 'Sadaqah', detail: 'Voluntary giving', icon: Heart, tone: '#F6E9E3' },
];

export default function HomeScreen() {
  const { profile } = useGuidance();
  const hasGuidance = profile.school !== null;

  return (
    <AppFrame activeTab="home">
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <BrandHeader />

        <View style={styles.greeting}>
          <Text style={styles.eyebrow}>PEACE BE UPON YOU</Text>
          <Text style={styles.title}>Assalamu alaikum</Text>
          <Text style={styles.subtitle}>Make thoughtful decisions with confidence.</Text>
        </View>

        <ProfilePill onPress={() => router.push('/guidance')} />

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/calculator/inheritance')}
          style={({ pressed }) => [styles.heroCard, pressed && styles.pressed]}
        >
          <View style={styles.heroTopline}>
            <View style={styles.heroBadge}>
              <Sparkles size={13} color={colors.gold} />
              <Text style={styles.heroBadgeText}>START HERE</Text>
            </View>
            <ArrowUpRight size={20} color="#CAD7CD" />
          </View>
          <View style={styles.heroIcon}>
            <Scale size={23} color={colors.gold} strokeWidth={1.8} />
          </View>
          <Text style={styles.heroTitle}>Inheritance,{"\n"}made thoughtful.</Text>
          <Text style={styles.heroDescription}>A guided path for understanding an estate.</Text>
          <View style={styles.heroAction}>
            <Text style={styles.heroActionText}>Explore inheritance</Text>
            <ArrowRight size={16} color={colors.green} />
          </View>
          <View style={styles.heroOrnament} />
        </Pressable>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Your calculators</Text>
            <Text style={styles.sectionCaption}>Choose what you need today</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>04</Text>
          </View>
        </View>

        <View style={styles.grid}>
          {calculators.map(({ id, label, detail, icon: Icon, tone }) => (
            <Pressable
              accessibilityRole="button"
              key={id}
              onPress={() => router.push(`/calculator/${id}`)}
              style={({ pressed }) => [styles.toolCard, pressed && styles.pressed]}
            >
              <View style={[styles.toolIcon, { backgroundColor: tone }]}>
                <Icon size={20} color={id === 'sadaqah' ? '#9D644C' : colors.green} strokeWidth={1.9} />
              </View>
              <Text style={styles.toolTitle}>{label}</Text>
              <Text style={styles.toolDetail}>{detail}</Text>
              <View style={styles.toolArrow}>
                <ArrowDownRight size={16} color={colors.muted} />
              </View>
            </Pressable>
          ))}
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/activity')}
            style={({ pressed }) => [styles.toolCard, styles.moreCard, pressed && styles.pressed]}
          >
            <View style={[styles.toolIcon, { backgroundColor: '#ECECE5' }]}>
              <BookOpenCheck size={20} color={colors.green} strokeWidth={1.9} />
            </View>
            <Text style={styles.toolTitle}>My activity</Text>
            <Text style={styles.toolDetail}>Saved & recent</Text>
            <View style={styles.toolArrow}>
              <ArrowDownRight size={16} color={colors.muted} />
            </View>
          </Pressable>
        </View>

        <View style={styles.note}>
          <View style={styles.noteIcon}>
            <Wallet size={17} color={colors.green} />
          </View>
          <View style={styles.noteCopy}>
            <Text style={styles.noteTitle}>{hasGuidance ? guidanceLabel(profile) : 'Your practice, your guidance'}</Text>
            <Text style={styles.noteBody}>
              {hasGuidance
                ? 'Your chosen school and local authority help shape your guidance.'
                : 'Choose a school of thought and region to personalize your experience.'}
            </Text>
          </View>
          <ArrowRight size={16} color={colors.muted} />
        </View>

        <Text style={styles.disclaimer}>
          Islamic rulings can vary by school and jurisdiction. Mizan is building each calculation with care.
        </Text>
      </ScrollView>
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 22, paddingTop: 14, paddingBottom: 26 },
  greeting: { marginBottom: 18 },
  eyebrow: { color: '#927448', fontSize: 9, fontWeight: '700', letterSpacing: 1.8, marginBottom: 7 },
  title: { color: colors.ink, fontFamily: 'Georgia', fontSize: 29, fontWeight: '700', letterSpacing: -0.6 },
  subtitle: { color: colors.muted, fontSize: 13, marginTop: 6 },
  heroCard: {
    backgroundColor: colors.green,
    borderRadius: 26,
    marginTop: 18,
    minHeight: 262,
    overflow: 'hidden',
    padding: 21,
  },
  pressed: { opacity: 0.88, transform: [{ scale: 0.99 }] },
  heroTopline: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  heroBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderRadius: 20,
    flexDirection: 'row',
    gap: 7,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  heroBadgeText: { color: '#E5D3AE', fontSize: 9, fontWeight: '700', letterSpacing: 1.3 },
  heroIcon: {
    alignItems: 'center',
    backgroundColor: 'rgba(217,185,120,0.14)',
    borderColor: 'rgba(217,185,120,0.26)',
    borderRadius: 17,
    borderWidth: 1,
    height: 43,
    justifyContent: 'center',
    marginTop: 15,
    width: 43,
  },
  heroTitle: { color: '#FFFCF5', fontFamily: 'Georgia', fontSize: 25, fontWeight: '700', lineHeight: 30, marginTop: 12 },
  heroDescription: { color: '#C4D0C7', fontSize: 12, marginTop: 7 },
  heroAction: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#F4EBD8',
    borderRadius: 14,
    flexDirection: 'row',
    gap: 11,
    marginTop: 18,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  heroActionText: { color: colors.green, fontSize: 12, fontWeight: '700' },
  heroOrnament: {
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 110,
    borderWidth: 1,
    height: 175,
    position: 'absolute',
    right: -79,
    top: 72,
    width: 175,
  },
  sectionHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 13, marginTop: 27 },
  sectionTitle: { color: colors.ink, fontFamily: 'Georgia', fontSize: 20, fontWeight: '700' },
  sectionCaption: { color: colors.muted, fontSize: 11, marginTop: 4 },
  countBadge: { alignItems: 'center', backgroundColor: colors.goldLight, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  countText: { color: '#8C7042', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  toolCard: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 20,
    borderWidth: 1,
    minHeight: 144,
    padding: 14,
    width: '48%',
  },
  moreCard: { backgroundColor: '#F0F1EA' },
  toolIcon: { alignItems: 'center', borderRadius: 14, height: 39, justifyContent: 'center', width: 39 },
  toolTitle: { color: colors.ink, fontFamily: 'Georgia', fontSize: 16, fontWeight: '700', marginTop: 15 },
  toolDetail: { color: colors.muted, fontSize: 10, marginTop: 4 },
  toolArrow: { position: 'absolute', right: 12, top: 14 },
  note: {
    alignItems: 'center',
    backgroundColor: '#EEF1E9',
    borderRadius: 18,
    flexDirection: 'row',
    gap: 11,
    marginTop: 20,
    padding: 14,
  },
  noteIcon: { alignItems: 'center', backgroundColor: '#DEE7DB', borderRadius: 12, height: 36, justifyContent: 'center', width: 36 },
  noteCopy: { flex: 1 },
  noteTitle: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  noteBody: { color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  disclaimer: { color: colors.muted, fontSize: 10, lineHeight: 15, marginHorizontal: 5, marginTop: 17, textAlign: 'center' },
});
