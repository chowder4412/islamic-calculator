import { useLocalSearchParams, router } from 'expo-router';
import { ArrowRight, CircleAlert, CircleDollarSign, Heart, Landmark, Scale } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppFrame, PageHeader } from '../../components/AppFrame';
import { useGuidance } from '../../context/GuidanceContext';
import { colors } from '../../theme';

const details = {
  inheritance: {
    title: 'Inheritance',
    eyebrow: 'MIRATH',
    description: 'Understand the information that may be needed when settling an estate.',
    icon: Scale,
    color: colors.greenLight,
    steps: ['List the estate and obligations', 'Identify surviving relatives', 'Confirm local legal requirements'],
    caution: 'Heir eligibility, fixed shares, residuary rules, bequests, and local statutes require a verified method.',
  },
  zakat: {
    title: 'Zakat',
    eyebrow: 'WEALTH & GIVING',
    description: 'Prepare to review the assets and conditions relevant to your zakat.',
    icon: CircleDollarSign,
    color: colors.greenLight,
    steps: ['Gather eligible assets', 'Review nisab and lunar-year conditions', 'Check liabilities and local guidance'],
    caution: 'Asset categories, nisab basis, and deductions can vary by school and authority.',
  },
  diyah: {
    title: 'Diyah',
    eyebrow: 'COMPENSATION',
    description: 'Learn what details may matter before seeking qualified local guidance.',
    icon: Landmark,
    color: colors.goldLight,
    steps: ['Confirm the applicable jurisdiction', 'Document the case and injury category', 'Consult qualified legal and religious authorities'],
    caution: 'Diyah is not a universal flat amount; applicable law and case details are essential.',
  },
  sadaqah: {
    title: 'Sadaqah',
    eyebrow: 'VOLUNTARY GIVING',
    description: 'Plan voluntary giving in a way that feels clear and intentional.',
    icon: Heart,
    color: '#F6E9E3',
    steps: ['Choose a cause or recipient', 'Set an amount that suits your means', 'Record or revisit your intention'],
    caution: 'Sadaqah is voluntary giving; this tool will not prescribe a religiously required amount.',
  },
} as const;

type CalculatorType = keyof typeof details;

export default function CalculatorScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const { profile } = useGuidance();
  const calculator = type && type in details ? details[type as CalculatorType] : null;

  if (!calculator) {
    return (
      <AppFrame activeTab="home">
        <View style={styles.notFound}>
          <Text style={styles.title}>Tool not found</Text>
          <Pressable onPress={() => router.replace('/')}><Text style={styles.backLink}>Return home</Text></Pressable>
        </View>
      </AppFrame>
    );
  }

  const Icon = calculator.icon;

  return (
    <AppFrame activeTab="home">
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <PageHeader title={calculator.title} onBack={() => router.replace('/')} />
        <View style={[styles.icon, { backgroundColor: calculator.color }]}>
          <Icon size={25} color={colors.green} strokeWidth={1.8} />
        </View>
        <Text style={styles.eyebrow}>{calculator.eyebrow}</Text>
        <Text style={styles.title}>{calculator.title}, with care.</Text>
        <Text style={styles.description}>{calculator.description}</Text>

        <View style={styles.profileCard}>
          <Text style={styles.profileLabel}>YOUR GUIDANCE</Text>
          <Text style={styles.profileValue}>
            {profile.school
              ? `${profile.school}${profile.jurisdiction ? ` · ${profile.jurisdiction}` : ''}`
              : 'Not selected'}
          </Text>
          <Pressable accessibilityRole="button" onPress={() => router.push('/guidance')} style={styles.profileAction}>
            <Text style={styles.profileActionText}>{profile.school ? 'Edit' : 'Choose guidance'}</Text>
            <ArrowRight size={14} color={colors.green} />
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>A clear first step</Text>
        <View style={styles.stepsCard}>
          {calculator.steps.map((step, index) => (
            <View key={step} style={styles.stepRow}>
              <View style={styles.stepNumber}><Text style={styles.stepNumberText}>{index + 1}</Text></View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={styles.cautionCard}>
          <CircleAlert size={18} color="#9B7740" />
          <View style={styles.cautionCopy}>
            <Text style={styles.cautionTitle}>Built with care, not assumptions</Text>
            <Text style={styles.cautionText}>{calculator.caution}</Text>
          </View>
        </View>

        <View style={styles.reviewCard}>
          <View style={styles.reviewDot} />
          <Text style={styles.reviewText}>Calculation rules are being reviewed before results are enabled.</Text>
        </View>
      </ScrollView>
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 22, paddingTop: 14, paddingBottom: 28 },
  icon: { alignItems: 'center', borderRadius: 18, height: 55, justifyContent: 'center', marginBottom: 15, width: 55 },
  eyebrow: { color: '#927448', fontSize: 9, fontWeight: '700', letterSpacing: 1.8, marginBottom: 7 },
  title: { color: colors.ink, fontFamily: 'Georgia', fontSize: 27, fontWeight: '700', letterSpacing: -0.4 },
  description: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 8 },
  profileCard: { backgroundColor: colors.surface, borderColor: colors.line, borderRadius: 17, borderWidth: 1, marginTop: 22, padding: 16 },
  profileLabel: { color: colors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 1.4 },
  profileValue: { color: colors.ink, fontSize: 14, fontWeight: '700', marginTop: 6 },
  profileAction: { alignItems: 'center', alignSelf: 'flex-start', flexDirection: 'row', gap: 6, marginTop: 10 },
  profileActionText: { color: colors.green, fontSize: 11, fontWeight: '700' },
  sectionTitle: { color: colors.ink, fontFamily: 'Georgia', fontSize: 19, fontWeight: '700', marginBottom: 11, marginTop: 25 },
  stepsCard: { backgroundColor: colors.surface, borderColor: colors.line, borderRadius: 18, borderWidth: 1, paddingHorizontal: 15 },
  stepRow: { alignItems: 'center', borderBottomColor: colors.line, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', gap: 12, minHeight: 55 },
  stepNumber: { alignItems: 'center', backgroundColor: colors.soft, borderRadius: 11, height: 27, justifyContent: 'center', width: 27 },
  stepNumberText: { color: colors.green, fontSize: 11, fontWeight: '700' },
  stepText: { color: colors.ink, flex: 1, fontSize: 12, lineHeight: 18 },
  cautionCard: { alignItems: 'flex-start', backgroundColor: colors.goldLight, borderRadius: 17, flexDirection: 'row', gap: 11, marginTop: 17, padding: 15 },
  cautionCopy: { flex: 1 },
  cautionTitle: { color: '#65583F', fontSize: 12, fontWeight: '700' },
  cautionText: { color: '#73654C', fontSize: 11, lineHeight: 17, marginTop: 5 },
  reviewCard: { alignItems: 'center', flexDirection: 'row', gap: 9, marginTop: 17, paddingHorizontal: 4 },
  reviewDot: { backgroundColor: '#C19A53', borderRadius: 4, height: 8, width: 8 },
  reviewText: { color: colors.muted, flex: 1, fontSize: 10, lineHeight: 15 },
  notFound: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  backLink: { color: colors.green, fontSize: 13, fontWeight: '700', marginTop: 12 },
});
