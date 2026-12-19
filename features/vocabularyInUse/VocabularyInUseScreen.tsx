import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, ChevronLeft, GraduationCap } from 'lucide-react-native';
import { LearningHomeColors as HomeColors } from '@/components/LearningHomeStyles';
import { Typography } from '@/lib/theme';
import { VOCABULARY_LEVELS, totalUnits } from '@/lib/vocabularyInUse';

export default function VocabularyInUseScreen() {
  const router = useRouter();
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
          <Text style={styles.title}>واژگان در عمل</Text>
          <Text style={styles.subtitle}>English Vocabulary in Use</Text>
        </View>
        <View style={styles.headerIcon}>
          <BookOpen size={20} color={HomeColors.accent} />
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.introCard}>
          <Text style={styles.introText}>
            هر واحد دقیقاً مثل کتاب کار می‌کند: اول واژه‌ها را «در بافت» یاد می‌گیری (واژه + معنی +
            مثال)، بعد تمرین می‌دهی و در پایان کلید پاسخ‌ها را بررسی می‌کنی.
          </Text>
        </View>
        {VOCABULARY_LEVELS.map((level) => (
          <Pressable
            key={level.id}
            accessibilityRole="button"
            accessibilityLabel={`سطح ${level.title}`}
            onPress={() => router.push(`/vocabulary-in-use/${level.id}` as never)}
            style={({ pressed }) => [styles.levelCard, pressed && styles.pressed]}
          >
            <View style={styles.levelTop}>
              <View style={styles.cefrBadge}>
                <Text style={styles.cefrText}>{level.cefr}</Text>
              </View>
              <View style={styles.levelTitles}>
                <Text style={styles.levelTitle}>{level.title}</Text>
                <Text style={styles.levelTitleEn}>{level.titleEn}</Text>
              </View>
              <GraduationCap size={20} color={HomeColors.accent} />
            </View>
            <Text style={styles.levelDescription}>{level.description}</Text>
            <View style={styles.levelFooter}>
              <Text style={styles.levelStatus}>
                {level.ready ? `${totalUnits(level)} واحد · کامل` : 'به‌زودی'}
              </Text>
            </View>
          </Pressable>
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
  title: { fontFamily: Typography.boldFontFamily, fontWeight: '400', fontSize: 20, color: '#111827', textAlign: 'right' },
  subtitle: { fontFamily: Typography.latinFontFamily, fontSize: 13, color: '#6B7280', textAlign: 'right', writingDirection: 'ltr', marginTop: 2 },
  headerIcon: { padding: 6 },
  body: { padding: 16, gap: 12 },
  introCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  introText: { fontFamily: Typography.fontFamily, color: '#3730A3', fontSize: 13, lineHeight: 22, textAlign: 'right', writingDirection: 'rtl' },
  levelCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 8,
  },
  pressed: { opacity: 0.85 },
  levelTop: { flexDirection: 'row-reverse', alignItems: 'center', gap: 10 },
  cefrBadge: {
    backgroundColor: HomeColors.accentSoft,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  cefrText: { fontFamily: Typography.latinFontFamily, color: HomeColors.accent, fontWeight: '800', fontSize: 12 },
  levelTitles: { flex: 1 },
  levelTitle: { fontFamily: Typography.boldFontFamily, fontWeight: '400', fontSize: 16, color: '#111827', textAlign: 'right' },
  levelTitleEn: { fontFamily: Typography.latinFontFamily, fontSize: 12, color: '#6B7280', textAlign: 'right', writingDirection: 'ltr' },
  levelDescription: { fontFamily: Typography.fontFamily, color: '#4B5563', fontSize: 13, lineHeight: 22, textAlign: 'right', writingDirection: 'rtl' },
  levelFooter: { flexDirection: 'row-reverse' },
  levelStatus: { fontFamily: Typography.mediumFontFamily, color: HomeColors.accent, fontSize: 12 },
});
