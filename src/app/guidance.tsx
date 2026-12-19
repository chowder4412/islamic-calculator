import { useState } from 'react';
import { router } from 'expo-router';
import { Check, Info, MapPin, Scale } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AppFrame, PageHeader } from '../components/AppFrame';
import { schools, useGuidance, type School } from '../context/GuidanceContext';
import { colors } from '../theme';

export default function GuidanceScreen() {
  const { profile, setProfile } = useGuidance();
  const [school, setSchool] = useState<School | null>(profile.school);
  const [jurisdiction, setJurisdiction] = useState(profile.jurisdiction);

  function saveProfile() {
    setProfile({ school, jurisdiction: jurisdiction.trim() });
    router.replace('/');
  }

  return (
    <AppFrame activeTab="guidance">
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <PageHeader title="Your guidance" onBack={() => router.replace('/')} />
        <View style={styles.introIcon}>
          <Scale size={25} color={colors.green} strokeWidth={1.8} />
        </View>
        <Text style={styles.title}>Choose what guides you.</Text>
        <Text style={styles.subtitle}>
          Select a jurisprudential school and, if relevant, your country or trusted local authority.
        </Text>

        <Text style={styles.sectionLabel}>SCHOOL OF THOUGHT</Text>
        <View style={styles.schoolList}>
          {schools.map((option) => {
            const selected = school === option;
            return (
              <Pressable
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                key={option}
                onPress={() => setSchool(option)}
                style={[styles.schoolOption, selected && styles.schoolOptionSelected]}
              >
                <View style={[styles.radio, selected && styles.radioSelected]}>
                  {selected && <View style={styles.radioDot} />}
                </View>
                <Text style={[styles.schoolName, selected && styles.schoolNameSelected]}>{option}</Text>
                {selected && <Check size={17} color={colors.green} />}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionLabel}>COUNTRY OR LOCAL AUTHORITY</Text>
        <View style={styles.inputWrap}>
          <MapPin size={17} color={colors.muted} />
          <TextInput
            accessibilityLabel="Country or local authority"
            autoCapitalize="words"
            onChangeText={setJurisdiction}
            placeholder="e.g. Malaysia, Egypt, or local council"
            placeholderTextColor="#A0A69F"
            returnKeyType="done"
            style={styles.input}
            value={jurisdiction}
          />
        </View>

        <View style={styles.infoCard}>
          <Info size={18} color="#8C7042" />
          <Text style={styles.infoText}>
            Location does not always determine a person’s school or local rulings. Diyyah and estate law can also
            depend on national law. Choose the guidance you trust.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          disabled={!school}
          onPress={saveProfile}
          style={({ pressed }) => [styles.saveButton, (!school || pressed) && styles.saveButtonMuted]}
        >
          <Text style={styles.saveText}>{school ? 'Save my guidance' : 'Choose a school to continue'}</Text>
          {school && <Check size={18} color="#FFFFFF" />}
        </Pressable>
        <Text style={styles.footnote}>You can change your guidance at any time.</Text>
      </ScrollView>
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 22, paddingTop: 14, paddingBottom: 28 },
  introIcon: { alignItems: 'center', backgroundColor: colors.goldLight, borderRadius: 18, height: 52, justifyContent: 'center', marginBottom: 17, width: 52 },
  title: { color: colors.ink, fontFamily: 'Georgia', fontSize: 27, fontWeight: '700', letterSpacing: -0.5 },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 8, maxWidth: 360 },
  sectionLabel: { color: colors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 1.5, marginBottom: 10, marginTop: 25 },
  schoolList: { gap: 8 },
  schoolOption: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 52,
    paddingHorizontal: 14,
  },
  schoolOptionSelected: { backgroundColor: '#EEF2EC', borderColor: '#A8B9A6' },
  radio: { alignItems: 'center', borderColor: '#BEC4BB', borderRadius: 9, borderWidth: 1.5, height: 18, justifyContent: 'center', marginRight: 12, width: 18 },
  radioSelected: { borderColor: colors.green },
  radioDot: { backgroundColor: colors.green, borderRadius: 4, height: 8, width: 8 },
  schoolName: { color: colors.ink, flex: 1, fontSize: 13, fontWeight: '500' },
  schoolNameSelected: { color: colors.green, fontWeight: '700' },
  inputWrap: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    minHeight: 52,
    paddingHorizontal: 14,
  },
  input: { color: colors.ink, flex: 1, fontSize: 12, minHeight: 50 },
  infoCard: { alignItems: 'flex-start', backgroundColor: colors.goldLight, borderRadius: 16, flexDirection: 'row', gap: 11, marginTop: 20, padding: 14 },
  infoText: { color: '#65583F', flex: 1, fontSize: 11, lineHeight: 17 },
  saveButton: {
    alignItems: 'center',
    backgroundColor: colors.green,
    borderRadius: 16,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 22,
    minHeight: 52,
  },
  saveButtonMuted: { opacity: 0.48 },
  saveText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  footnote: { color: colors.muted, fontSize: 10, marginTop: 12, textAlign: 'center' },
});
