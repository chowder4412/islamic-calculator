import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft, BookOpenCheck, Compass, House, MoonStar, Scale, Settings2 } from 'lucide-react-native';
import { colors } from '../theme';
import { guidanceLabel, useGuidance } from '../context/GuidanceContext';

type Tab = 'home' | 'activity' | 'guidance';

export function AppFrame({ children, activeTab }: PropsWithChildren<{ activeTab: Tab }>) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.frame}>
      <View style={styles.content}>{children}</View>
      <View style={{ paddingBottom: Math.max(insets.bottom, 8) }}>
        <BottomNav activeTab={activeTab} />
      </View>
    </View>
  );
}

export function BrandHeader() {
  const { profile } = useGuidance();
  return (
    <View style={styles.brandHeader}>
      <View style={styles.brandLockup}>
        <View style={styles.brandMark}>
          <MoonStar size={20} color={colors.gold} strokeWidth={1.8} />
        </View>
        <View>
          <Text style={styles.brandName}>mizan</Text>
          <Text style={styles.brandCaption}>FAITHFUL FINANCE</Text>
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open guidance profile"
        onPress={() => router.push('/guidance')}
        style={styles.profileButton}
      >
        <Text style={styles.profileInitial}>{profile.school?.[0] ?? 'M'}</Text>
      </Pressable>
    </View>
  );
}

export function PageHeader({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <View style={styles.pageHeader}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={onBack ?? (() => router.back())}
        style={styles.backButton}
      >
        <ArrowLeft size={20} color={colors.ink} />
      </Pressable>
      <Text style={styles.pageTitle}>{title}</Text>
      <View style={styles.headerSpacer} />
    </View>
  );
}

export function ProfilePill({ onPress }: { onPress: () => void }) {
  const { profile } = useGuidance();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.profilePill}>
      <Scale size={17} color={colors.green} />
      <View style={styles.profilePillCopy}>
        <Text style={styles.profilePillLabel}>YOUR GUIDANCE</Text>
        <Text style={styles.profilePillValue}>{guidanceLabel(profile)}</Text>
      </View>
      <Settings2 size={17} color={colors.muted} />
    </Pressable>
  );
}

function BottomNav({ activeTab }: { activeTab: Tab }) {
  const items = [
    { key: 'home' as const, label: 'Home', icon: House, path: '/' },
    { key: 'activity' as const, label: 'Activity', icon: BookOpenCheck, path: '/activity' },
    { key: 'guidance' as const, label: 'Guidance', icon: Compass, path: '/guidance' },
  ];
  return (
    <View style={styles.nav}>
      {items.map(({ key, label, icon: Icon, path }) => {
        const selected = activeTab === key;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={key}
            onPress={() => router.replace(path)}
            style={styles.navItem}
          >
            <Icon size={20} color={selected ? colors.green : colors.muted} strokeWidth={selected ? 2.2 : 1.8} />
            <Text style={[styles.navLabel, selected && styles.navLabelSelected]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1 },
  brandHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  brandLockup: { alignItems: 'center', flexDirection: 'row', gap: 10 },
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.green,
    borderRadius: 16,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  brandName: { color: colors.green, fontFamily: 'Georgia', fontSize: 24, fontWeight: '700', letterSpacing: -0.5 },
  brandCaption: { color: colors.muted, fontSize: 8, fontWeight: '700', letterSpacing: 1.8, marginTop: 1 },
  profileButton: {
    alignItems: 'center',
    backgroundColor: colors.goldLight,
    borderColor: '#E8D9B8',
    borderRadius: 20,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  profileInitial: { color: colors.green, fontFamily: 'Georgia', fontSize: 17, fontWeight: '700' },
  pageHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 22 },
  backButton: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 14,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  pageTitle: { color: colors.ink, fontFamily: 'Georgia', fontSize: 22, fontWeight: '700' },
  headerSpacer: { width: 44 },
  profilePill: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    minHeight: 68,
    paddingHorizontal: 15,
  },
  profilePillCopy: { flex: 1 },
  profilePillLabel: { color: colors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 1.4, marginBottom: 4 },
  profilePillValue: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  nav: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderTopColor: colors.line,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 10,
  },
  navItem: { alignItems: 'center', gap: 4, minWidth: 74, paddingVertical: 3 },
  navLabel: { color: colors.muted, fontSize: 10, fontWeight: '500' },
  navLabelSelected: { color: colors.green, fontWeight: '700' },
});
