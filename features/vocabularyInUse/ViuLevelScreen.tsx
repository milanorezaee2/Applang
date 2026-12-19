import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react-native';
import { LearningHomeColors as HomeColors } from '@/components/LearningHomeStyles';
import { Typography } from '@/lib/theme';
import { findViuLevel, totalUnits } from '@/lib/vocabularyInUse';

export default function ViuLevelScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ level?: string }>();
  const level = findViuLevel(typeof params.level === 'string' ? params.level : '');
  if (!level) {
    return (
      <View style={styles.page}>
        <Text style={styles.missing}>این سطح پیدا نشد.</Text>
      </View>
    );
  }
  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="بازگشت"
          onPress={() => router.back()}
          style={styles.back}
        >
          <ChevronLeft size={22} color={HomeColors.accent} />
        </Pressable>
        <View style={styles.headerText}>
          <Text style={styles.title}>{level.title}</Text>
          <Text style={styles.subtitle}>{level.titleEn} · CEFR {level.cefr}</Text>
        </View>
        <View style={styles.headerIcon}>
          <Layers size={20} color={HomeColors.accent} />
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {!level.ready ? (
          <View style={styles.soonCard}>
            <Text style={styles.soonTitle}>این سطح هنوز آماده نیست</Text>
            <Text style={styles.soonText}>
              ساختارِ کتاب همین است و واحدها به‌ترتیب همین بخش‌ها اضافه می‌شوند. بخشِ «{level.title}»
              به‌زودی کامل می‌شود.
            </Text>
          </View>
        ) : (
          <Text style={styles.count}>{totalUnits(level)} واحد · واژه در بافت + تمرین + کلید</Text>
        )}
        {level.sections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.units.length === 0 ? (
              <Text style={styles.sectionEmpty}>واحدهای این بخش به‌زودی اضافه می‌شوند.</Text>
            ) : (
              section.units.map((unit) => (
                <Pressable
                  key={unit.id}
                  accessibilityRole="button"
                  accessibilityLabel={`واحد ${unit.number}: ${unit.title}`}
                  onPress={() => router.push(`/vocabulary-in-use/unit/${unit.id}` as never)}
                  style={({ pressed }) => [styles.unitRow, pressed && styles.pressed]}
                >
                  <View style={styles.unitNumber}>
                    <Text style={styles.unitNumberText}>{unit.number}</Text>
                  </View>
                  <View style={styles.unitTexts}>
                    <Text style={styles.unitTitle}>{unit.title}</Text>
                    <Text style={styles.unitTitleEn}>{unit.titleEn}</Text>
                  </View>
                  <ChevronRight size={18} color="#9CA3AF" />
                </Pressable>
              ))
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  back: { padding: 6 },
  headerText: { flex: 1 },
  title: { fontFamily: Typography.boldFontFamily, fontWeight: '400', fontSize: 19, color: '#111827', textAlign: 'right' },
  subtitle: { fontFamily: Typography.latinFontFamily, fontSize: 12, color: '#6B7280', textAlign: 'right', writingDirection: 'ltr', marginTop: 2 },
  headerIcon: { padding: 6 },
  missing: { fontFamily: Typography.fontFamily, textAlign: 'center', marginTop: 40, color: '#6B7280' },
  body: { padding: 16, gap: 12 },
  count: { fontFamily: Typography.fontFamily, color: '#4B5563', fontSize: 13, textAlign: 'right', writingDirection: 'rtl' },
  soonCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#FDE68A',
    gap: 6,
  },
  soonTitle: { fontFamily: Typography.boldFontFamily, fontWeight: '400', color: '#92400E', textAlign: 'right', fontSize: 14 },
  soonText: { fontFamily: Typography.fontFamily, color: '#92400E', fontSize: 13, lineHeight: 22, textAlign: 'right', writingDirection: 'rtl' },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
  },
  sectionTitle: {
    fontFamily: Typography.boldFontFamily,
    fontWeight: '400',
    color: HomeColors.accent,
    textAlign: 'right',
    fontSize: 14,
    marginBottom: 2,
  },
  sectionEmpty: { fontFamily: Typography.fontFamily, color: '#9CA3AF', fontSize: 12, textAlign: 'right', writingDirection: 'rtl' },
  unitRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
  },
  pressed: { opacity: 0.85 },
  unitNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: HomeColors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitNumberText: { fontFamily: Typography.numberFontFamily, color: HomeColors.accent, fontSize: 12 },
  unitTexts: { flex: 1 },
  unitTitle: { fontFamily: Typography.boldFontFamily, fontWeight: '400', color: '#111827', fontSize: 14, textAlign: 'right' },
  unitTitleEn: { fontFamily: Typography.latinFontFamily, color: '#6B7280', fontSize: 11, textAlign: 'right', writingDirection: 'ltr' },
});
