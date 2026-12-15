import { LocalizedText as Text } from '@/components/LocalizedText';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Brain,
  Check,
  CheckCircle2,
  ChevronLeft,
  Download,
  ExternalLink,
  FileAudio,
  Globe,
  Headphones,
  Play,
  Podcast,
  Radio,
  Rss,
  Volume2,
} from 'lucide-react-native';
import { MiloGlobeHeadphoneMark } from '@/components/MiloBrandMark';
import { PageNavigation } from '@/components/PageNavigation';
import { Typography } from '@/lib/theme';
import { toPersianDigits as fa } from '@/lib/format';
import {
  PODCAST_EPISODES,
  PODCAST_LEVELS,
  getPodcastEpisode,
  isVoaEpisode,
  loadPodcastProgress,
  speakPodcastLine,
  type PodcastProgress,
} from '@/lib/englishPodcast';
import {
  ELLLO_ATTRIBUTION_FA,
  ELLLO_BEGINNER_ITEMS,
  ELLLO_OFFICIAL_LINKS,
  VOA_ATTRIBUTION_FA,
  VOA_BEGINNER_EPISODES,
  VOA_DIRECTORY_URL,
  VOA_OFFICIAL_SERIES,
  fetchVoaLiveFeed,
  loadEllloCompleted,
  toggleEllloCompleted,
  type VoaLiveFeedItem,
} from '@/lib/englishPodcastBeginner';
import { listDownloadedEpisodes } from '@/lib/englishPodcastAudio';

const P = {
  ink: '#191919',
  muted: '#6B675F',
  soft: '#F4F1EA',
  border: '#E8E3DA',
  accent: '#5146E5',
  accentSoft: '#E9E7FF',
  emerald: '#047857',
  emeraldDark: '#064E3B',
  emeraldSoft: '#DCFCE7',
  emeraldBorder: '#A7F3D0',
  emeraldBg: '#F0FDF4',
  sky: '#0369A1',
  skyDark: '#0C4A6E',
  skySoft: '#E0F2FE',
  skyBorder: '#BAE6FD',
  skyBg: '#F0F9FF',
  success: '#2E8B57',
  successSoft: '#E6F4EC',
  white: '#FFFFFF',
};

type BeginnerTab = 'voa' | 'elllo';

const ELLLO_PODCAST_ONLY = ELLLO_BEGINNER_ITEMS.filter(item => item.kind === 'podcast');
const ELLLO_LIBRARY_ONLY = ELLLO_BEGINNER_ITEMS.filter(item => item.kind === 'library');
const VOA_RSS_SERIES = VOA_OFFICIAL_SERIES.filter(series => !!series.rssUrl);

function openExternal(url: string, label: string) {
  void Linking.openURL(url).catch(() =>
    Alert.alert('باز کردن لینک', `امکان باز کردن صفحهٔ «${label}» وجود نداشت.`),
  );
}

export default function EnglishPodcastList() {
  const router = useRouter();
  const [progress, setProgress] = useState<PodcastProgress>({ episodes: {} });
  const [openLevel, setOpenLevel] = useState<number | null>(null);
  const [downloaded, setDownloaded] = useState<Set<string>>(new Set());
  const [beginnerTab, setBeginnerTab] = useState<BeginnerTab>('voa');
  const [ellloDone, setEllloDone] = useState<Set<string>>(new Set());
  const [showEllloLibrary, setShowEllloLibrary] = useState(false);
  const [showVoaArchive, setShowVoaArchive] = useState(false);
  const [activeFeedId, setActiveFeedId] = useState<string>(VOA_RSS_SERIES[0]?.id ?? 'voa-words-stories');
  const [feedItems, setFeedItems] = useState<Record<string, VoaLiveFeedItem[]>>({});
  const [feedLoading, setFeedLoading] = useState(false);
  const [feedError, setFeedError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadPodcastProgress()
        .then(state => {
          if (!active) return;
          setProgress(state);
          if (openLevel === null) {
            const lastMilo = state.lastEpisodeId
              ? PODCAST_EPISODES.find(episode => episode.id === state.lastEpisodeId)
              : undefined;
            setOpenLevel(lastMilo ? lastMilo.levelId : PODCAST_LEVELS[0]?.level.id ?? 0);
          }
        })
        .catch(() => undefined);
      listDownloadedEpisodes()
        .then(set => {
          if (active) setDownloaded(set);
        })
        .catch(() => undefined);
      loadEllloCompleted()
        .then(set => {
          if (active) setEllloDone(set);
        })
        .catch(() => undefined);
      return () => {
        active = false;
      };
    }, [openLevel]),
  );

  const miloCompleted = PODCAST_EPISODES.filter(ep => progress.episodes[ep.id]?.completed).length;
  const voaCompleted = VOA_BEGINNER_EPISODES.filter(ep => progress.episodes[ep.id]?.completed).length;
  const ellloCompleted = ELLLO_BEGINNER_ITEMS.filter(item => ellloDone.has(item.id)).length;
  const totalCompleted = miloCompleted + voaCompleted + ellloCompleted;

  const lastEpisode = progress.lastEpisodeId ? getPodcastEpisode(progress.lastEpisodeId) : undefined;
  const continueEpisode =
    lastEpisode && !progress.episodes[lastEpisode.id]?.completed
      ? lastEpisode
      : VOA_BEGINNER_EPISODES.find(ep => !progress.episodes[ep.id]?.completed) ??
        PODCAST_EPISODES.find(ep => !progress.episodes[ep.id]?.completed);
  const continueIsVoa = isVoaEpisode(continueEpisode);

  const handleToggleElllo = (id: string) => {
    void toggleEllloCompleted(id).then(updated => setEllloDone(new Set(updated)));
  };

  const handleLoadFeed = (seriesId: string) => {
    setActiveFeedId(seriesId);
    setFeedError(null);
    const series = VOA_RSS_SERIES.find(item => item.id === seriesId);
    if (!series?.rssUrl) return;
    if (feedItems[seriesId]?.length) return;
    setFeedLoading(true);
    fetchVoaLiveFeed(series.rssUrl, 8)
      .then(items => {
        setFeedItems(prev => ({ ...prev, [seriesId]: items }));
      })
      .catch(() => {
        setFeedError('بارگذاری مستقیم آرشیو ممکن نشد (محدودیت اینترنت، فیلترشکن یا مرورگر). می‌توانید صفحهٔ رسمی این برنامه را مستقیم باز کنید.');
      })
      .finally(() => setFeedLoading(false));
  };

  const activeSeries = VOA_RSS_SERIES.find(item => item.id === activeFeedId) ?? VOA_RSS_SERIES[0];
  const currentFeedItems = feedItems[activeFeedId] ?? [];

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.page}>
          <View style={styles.brandRow}>
            <MiloGlobeHeadphoneMark size={48} />
            <PageNavigation backFallback="/lang" />
          </View>

          <LinearGradient
            colors={['#1E1B4B', '#312E81', '#4338CA']}
            start={{ x: 0.95, y: 0 }}
            end={{ x: 0.05, y: 1 }}
            style={styles.hero}
          >
            <View style={styles.heroIconWrap}>
              <Podcast size={26} color={P.white} />
            </View>
            <Text style={styles.heroEyebrow}>MILO ENGLISH PODCAST</Text>
            <Text style={styles.heroTitle}>پادکست انگلیسی</Text>
            <Text style={styles.heroDesc}>
              پادکست‌های واقعی سطح مبتدی (VOA با فایل MP3 واقعی و ELLLO) در کنار تمام {fa(PODCAST_EPISODES.length)} اپیزود آفلاین درس‌های میلو — با متن، ترجمهٔ فارسی و آزمون درک مطلب.
            </Text>
            <View style={styles.heroStats}>
              <View style={styles.heroStat}>
                <Text style={styles.heroStatValue}>{fa(VOA_BEGINNER_EPISODES.length + ELLLO_BEGINNER_ITEMS.length)}</Text>
                <Text style={styles.heroStatLabel}>مبتدی جدید</Text>
              </View>
              <View style={styles.heroStat}>
                <Text style={styles.heroStatValue}>{fa(PODCAST_EPISODES.length)}</Text>
                <Text style={styles.heroStatLabel}>اپیزود میلو</Text>
              </View>
              <View style={styles.heroStat}>
                <Text style={styles.heroStatValue}>{fa(totalCompleted)}</Text>
                <Text style={styles.heroStatLabel}>شنیده‌شده</Text>
              </View>
            </View>
            {continueEpisode ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`ادامهٔ اپیزود ${continueEpisode.title}`}
                style={({ pressed }) => [styles.continueButton, pressed && styles.pressed]}
                onPress={() =>
                  router.push({ pathname: '/lang/podcast/[id]', params: { id: continueEpisode.id } } as never)
                }
              >
                <Play
                  size={16}
                  color={continueIsVoa ? P.emerald : P.accent}
                  fill={continueIsVoa ? P.emerald : P.accent}
                />
                <Text
                  style={[styles.continueText, continueIsVoa && { color: P.emerald }]}
                  numberOfLines={1}
                >
                  {progress.episodes[continueEpisode.id] ? 'ادامهٔ' : 'شروع'}{' '}
                  {continueIsVoa
                    ? `VOA درس ${fa(continueEpisode.number)} · ${continueEpisode.titleFa}`
                    : `اپیزود ${fa(continueEpisode.number)} · ${continueEpisode.title}`}
                </Text>
              </Pressable>
            ) : null}
          </LinearGradient>

          {/* ==================== 🟢 BEGINNER REAL PODCASTS ==================== */}
          <View style={styles.beginnerSection}>
            <View style={styles.sectionHeaderRow}>
              <View style={styles.greenPill}>
                <View style={styles.greenDot} />
                <Text style={styles.greenPillText}>مبتدی · A1–A2 (جدید)</Text>
              </View>
              <Text style={styles.sectionEyebrow}>REAL BEGINNER PODCASTS</Text>
            </View>
            <Text style={styles.sectionTitle}>پادکست‌های واقعی سطح مبتدی</Text>
            <Text style={styles.sectionSub}>
              دو منبع معتبر با گفتار آهسته و واضح برای شروع گوش‌دادن به انگلیسی واقعی. همهٔ محتوای قبلی نیز بدون تغییر در ادامهٔ همین صفحه قرار دارد.
            </Text>

            {/* Channel switcher tabs */}
            <View style={styles.tabRow}>
              <Pressable
                accessibilityRole="tab"
                accessibilityState={{ selected: beginnerTab === 'voa' }}
                style={[styles.tabBtn, beginnerTab === 'voa' && styles.tabBtnVoa]}
                onPress={() => setBeginnerTab('voa')}
              >
                <Radio size={15} color={beginnerTab === 'voa' ? P.white : P.emerald} />
                <View style={styles.tabCopy}>
                  <Text style={[styles.tabTitle, beginnerTab === 'voa' && styles.tabTextOn]}>
                    VOA Learning English
                  </Text>
                  <Text style={[styles.tabMeta, beginnerTab === 'voa' && styles.tabMetaOn]}>
                    {fa(VOA_BEGINNER_EPISODES.length)} اپیزود کامل · {fa(voaCompleted)} شنیده
                  </Text>
                </View>
              </Pressable>

              <Pressable
                accessibilityRole="tab"
                accessibilityState={{ selected: beginnerTab === 'elllo' }}
                style={[styles.tabBtn, beginnerTab === 'elllo' && styles.tabBtnElllo]}
                onPress={() => setBeginnerTab('elllo')}
              >
                <Globe size={15} color={beginnerTab === 'elllo' ? P.white : P.sky} />
                <View style={styles.tabCopy}>
                  <Text style={[styles.tabTitle, beginnerTab === 'elllo' && styles.tabTextOn]}>
                    ELLLO Beginner
                  </Text>
                  <Text style={[styles.tabMeta, beginnerTab === 'elllo' && styles.tabMetaOn]}>
                    {fa(ELLLO_PODCAST_ONLY.length)} پادکست + {fa(ELLLO_LIBRARY_ONLY.length)} درس · {fa(ellloCompleted)} شنیده
                  </Text>
                </View>
              </Pressable>
            </View>

            {beginnerTab === 'voa' ? (
              <View style={styles.channelPanel}>
                <View style={styles.channelBannerVoa}>
                  <Text style={styles.bannerTitleVoa}>
                    دورهٔ Let’s Learn English — سطح ۱ (آنا در واشنگتن)
                  </Text>
                  <Text style={styles.bannerDescVoa}>
                    لهجهٔ آمریکایی آهسته و واضح · پخش MP3 واقعی داخل اپ + دانلود آفلاین · در صورت نبود اینترنت یا فیلترشکن با صدای آفلاین دستگاه (TTS) پخش می‌شود.
                  </Text>
                  <View style={styles.badgeWrap}>
                    <View style={styles.miniBadgeVoa}>
                      <FileAudio size={11} color={P.emerald} />
                      <Text style={styles.miniBadgeTextVoa}>MP3 واقعی + TTS آفلاین</Text>
                    </View>
                    <View style={styles.miniBadgeVoa}>
                      <Brain size={11} color={P.emerald} />
                      <Text style={styles.miniBadgeTextVoa}>آزمون ۵ سؤالی</Text>
                    </View>
                    <View style={styles.miniBadgeVoa}>
                      <Text style={styles.miniBadgeTextVoa}>مالکیت عمومی (رایگان و قانونی)</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.listBox}>
                  {VOA_BEGINNER_EPISODES.map((episode, idx) => {
                    const state = progress.episodes[episode.id];
                    const percent = state
                      ? Math.min(
                          100,
                          Math.round(
                            ((state.completed ? episode.segments.length : state.segmentIndex) /
                              episode.segments.length) *
                              100,
                          ),
                        )
                      : 0;
                    const isOffline = downloaded.has(episode.id);
                    return (
                      <Pressable
                        key={episode.id}
                        accessibilityRole="button"
                        accessibilityLabel={`درس ${fa(episode.number)} VOA: ${episode.titleFa}`}
                        style={({ pressed }) => [
                          styles.episodeRow,
                          idx === 0 && { borderTopWidth: 0 },
                          pressed && styles.pressed,
                        ]}
                        onPress={() =>
                          router.push({ pathname: '/lang/podcast/[id]', params: { id: episode.id } } as never)
                        }
                      >
                        <View
                          style={[
                            styles.episodeIcon,
                            { backgroundColor: state?.completed ? P.successSoft : P.emeraldSoft },
                          ]}
                        >
                          {state?.completed ? (
                            <CheckCircle2 size={18} color={P.success} />
                          ) : (
                            <Text style={styles.voaNum}>{fa(episode.number)}</Text>
                          )}
                        </View>
                        <View style={styles.episodeCopy}>
                          <Text style={styles.episodeNumber}>
                            VOA · {episode.cefr} · {episode.title.toUpperCase()}
                          </Text>
                          <Text style={styles.episodeTitle}>{episode.titleFa}</Text>
                          <Text style={styles.episodeMeta}>
                            {fa(episode.estimatedMinutes)} دقیقه · {episode.grammarFocusFa}
                          </Text>
                          <View style={styles.tagRow}>
                            <View style={[styles.tag, { backgroundColor: P.emeraldSoft }]}>
                              <FileAudio size={10} color={P.emerald} />
                              <Text style={[styles.tagText, { color: P.emerald }]}>
                                {isOffline ? 'دانلودشده (آفلاین)' : 'MP3 واقعی'}
                              </Text>
                            </View>
                            {state?.quizTotal ? (
                              <View style={[styles.tag, { backgroundColor: P.successSoft }]}>
                                <Brain size={10} color={P.success} />
                                <Text style={[styles.tagText, { color: P.success }]}>
                                  آزمون {fa(state.quizScore ?? 0)}/{fa(state.quizTotal)}
                                </Text>
                              </View>
                            ) : null}
                          </View>
                          {percent > 0 ? (
                            <View style={styles.bar}>
                              <View
                                style={[
                                  styles.barFill,
                                  { width: `${percent}%`, backgroundColor: P.emerald },
                                ]}
                              />
                            </View>
                          ) : null}
                        </View>
                        <Play size={16} color={P.emerald} />
                      </Pressable>
                    );
                  })}
                </View>

                {/* Optional expandable live VOA RSS archive + full 52-lesson link */}
                <View style={styles.archiveBox}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: showVoaArchive }}
                    style={styles.archiveHeader}
                    onPress={() => {
                      const next = !showVoaArchive;
                      setShowVoaArchive(next);
                      if (next && !feedItems[activeFeedId]?.length) {
                        handleLoadFeed(activeFeedId);
                      }
                    }}
                  >
                    <Rss size={15} color={P.emerald} />
                    <View style={styles.archiveHeaderCopy}>
                      <Text style={styles.archiveTitle}>آرشیو آنلاین سایر برنامه‌های VOA</Text>
                      <Text style={styles.archiveSub}>
                        ۵۲ درس کامل + Words and Their Stories · Ask a Teacher · Everyday Grammar
                      </Text>
                    </View>
                    <ChevronLeft
                      size={17}
                      color={P.emerald}
                      style={{ transform: [{ rotate: showVoaArchive ? '-90deg' : '0deg' }] }}
                    />
                  </Pressable>

                  {showVoaArchive ? (
                    <View style={styles.archiveBody}>
                      <Pressable
                        accessibilityRole="button"
                        style={styles.fullCourseLink}
                        onPress={() => openExternal(VOA_OFFICIAL_SERIES[0].pageUrl, 'Let’s Learn English')}
                      >
                        <ExternalLink size={13} color={P.emerald} />
                        <Text style={styles.fullCourseLinkText}>
                          باز کردن همهٔ ۵۲ درس Let’s Learn English (ویدیو + تمرین رسمی)
                        </Text>
                      </Pressable>

                      <View style={styles.rssTabRow}>
                        {VOA_RSS_SERIES.map(series => {
                          const selected = series.id === activeFeedId;
                          return (
                            <Pressable
                              key={series.id}
                              accessibilityRole="button"
                              style={[styles.rssPill, selected && styles.rssPillOn]}
                              onPress={() => handleLoadFeed(series.id)}
                            >
                              <Text style={[styles.rssPillText, selected && styles.rssPillTextOn]}>
                                {series.titleFa}
                              </Text>
                            </Pressable>
                          );
                        })}
                      </View>

                      {activeSeries ? (
                        <Text style={styles.rssDesc}>
                          {activeSeries.title} ({activeSeries.levelLabel} · {activeSeries.durationLabel}): {activeSeries.descFa}
                        </Text>
                      ) : null}

                      {feedLoading ? (
                        <View style={styles.rssStateRow}>
                          <ActivityIndicator size="small" color={P.emerald} />
                          <Text style={styles.rssStateText}>در حال دریافت فهرست رسمی از VOA…</Text>
                        </View>
                      ) : feedError ? (
                        <View style={styles.rssErrorBox}>
                          <Text style={styles.rssErrorText}>{feedError}</Text>
                          {activeSeries ? (
                            <Pressable
                              accessibilityRole="button"
                              style={styles.rssOpenBtn}
                              onPress={() => openExternal(activeSeries.pageUrl, activeSeries.title)}
                            >
                              <ExternalLink size={12} color={P.white} />
                              <Text style={styles.rssOpenBtnText}>باز کردن در سایت رسمی VOA</Text>
                            </Pressable>
                          ) : null}
                        </View>
                      ) : (
                        currentFeedItems.map(item => (
                          <View key={item.id} style={styles.rssItemRow}>
                            <View style={styles.rssItemCopy}>
                              <Text style={styles.rssItemTitle} numberOfLines={2}>
                                {item.title}
                              </Text>
                              {item.duration ? (
                                <Text style={styles.rssItemMeta}>مدت: {item.duration}</Text>
                              ) : null}
                            </View>
                            <View style={styles.rssItemActions}>
                              {item.audioUrl ? (
                                <Pressable
                                  accessibilityRole="button"
                                  style={styles.rssChipBtn}
                                  onPress={() => openExternal(item.audioUrl!, item.title)}
                                >
                                  <Play size={11} color={P.emerald} />
                                  <Text style={styles.rssChipText}>MP3</Text>
                                </Pressable>
                              ) : null}
                              <Pressable
                                accessibilityRole="button"
                                style={styles.rssChipBtn}
                                onPress={() => openExternal(item.link, item.title)}
                              >
                                <ExternalLink size={11} color={P.emerald} />
                                <Text style={styles.rssChipText}>متن</Text>
                              </Pressable>
                            </View>
                          </View>
                        ))
                      )}

                      <Pressable
                        accessibilityRole="button"
                        style={styles.allDirLink}
                        onPress={() => openExternal(VOA_DIRECTORY_URL, 'فهرست پادکست‌های VOA')}
                      >
                        <Text style={styles.allDirLinkText}>فهرست کامل همهٔ پادکست‌های VOA</Text>
                        <ExternalLink size={12} color={P.muted} />
                      </Pressable>
                    </View>
                  ) : null}
                </View>

                <Text style={styles.attribution}>{VOA_ATTRIBUTION_FA}</Text>
              </View>
            ) : (
              /* ==================== ELLLO BEGINNER TAB ==================== */
              <View style={styles.channelPanel}>
                <View style={styles.channelBannerElllo}>
                  <Text style={styles.bannerTitleElllo}>
                    ELLLO Beginner English Podcast + درس‌های منتخب A1
                  </Text>
                  <Text style={styles.bannerDescElllo}>
                    لهجه‌های واقعی از کشورهای مختلف با گفتار آهسته. چون خود پادکست رسمی فعلاً {fa(ELLLO_PODCAST_ONLY.length)} قسمت دارد، {fa(ELLLO_LIBRARY_ONLY.length)} گفت‌وگوی رایگان A1 دیگر از سایت رسمی elllo.org را هم زیرش گذاشته‌ایم.
                  </Text>
                  <View style={styles.badgeWrap}>
                    <View style={styles.miniBadgeElllo}>
                      <ExternalLink size={11} color={P.sky} />
                      <Text style={styles.miniBadgeTextElllo}>بازشدن در صفحهٔ رسمی (قانونی)</Text>
                    </View>
                    <View style={styles.miniBadgeElllo}>
                      <Check size={11} color={P.sky} />
                      <Text style={styles.miniBadgeTextElllo}>تیکِ پیشرفت داخل میلو</Text>
                    </View>
                  </View>
                </View>

                {/* 3 Official ELLLO Beginner Podcast Episodes */}
                <Text style={styles.subGroupTitle}>
                  قسمت‌های رسمی پادکست ({fa(ELLLO_PODCAST_ONLY.length)} اپیزود)
                </Text>
                {ELLLO_PODCAST_ONLY.map(item => {
                  const done = ellloDone.has(item.id);
                  return (
                    <View key={item.id} style={[styles.ellloCard, done && styles.ellloCardDone]}>
                      <View style={styles.ellloTop}>
                        <View style={styles.ellloCodePill}>
                          <Text style={styles.ellloCodeText}>{item.code} · {item.cefr}</Text>
                        </View>
                        <Text style={styles.ellloDuration}>{item.durationLabel} · {item.accentFa}</Text>
                        <Pressable
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: done }}
                          accessibilityLabel={`ثبت «${item.titleFa}» به‌عنوان شنیده‌شده`}
                          style={[styles.doneToggle, done && styles.doneToggleOn]}
                          onPress={() => handleToggleElllo(item.id)}
                        >
                          <Check size={12} color={done ? P.white : P.sky} />
                          <Text style={[styles.doneToggleText, done && styles.doneToggleTextOn]}>
                            {done ? 'شنیدم' : 'ثبت شنیدن'}
                          </Text>
                        </Pressable>
                      </View>
                      <Text style={styles.ellloTitleEn}>{item.title}</Text>
                      <Text style={styles.ellloTitleFa}>{item.titleFa}</Text>
                      <Text style={styles.ellloSummary}>{item.summaryFa}</Text>
                      <Text style={styles.ellloGoal}>هدف شنیداری: {item.listeningGoalFa}</Text>

                      <View style={styles.prepWrap}>
                        {item.prepWords.map(w => (
                          <Pressable
                            key={w.word}
                            accessibilityRole="button"
                            accessibilityLabel={`تلفظ ${w.word}`}
                            style={styles.prepChip}
                            onPress={() => void speakPodcastLine(w.word, 0.9)}
                          >
                            <Volume2 size={10} color={P.sky} />
                            <Text style={styles.prepEn}>{w.word}</Text>
                            <Text style={styles.prepFa}>{w.meaning}</Text>
                          </Pressable>
                        ))}
                      </View>

                      <View style={styles.ellloActions}>
                        {item.podbeanUrl ? (
                          <Pressable
                            accessibilityRole="button"
                            style={styles.ellloBtnPrimary}
                            onPress={() => openExternal(item.podbeanUrl!, `${item.title} (Podbean)`)}
                          >
                            <Play size={12} color={P.white} fill={P.white} />
                            <Text style={styles.ellloBtnPrimaryText}>گوش دادن (Podbean)</Text>
                          </Pressable>
                        ) : null}
                        <Pressable
                          accessibilityRole="button"
                          style={styles.ellloBtnSecondary}
                          onPress={() => openExternal(item.officialUrl, `${item.title} (ELLLO)`)}
                        >
                          <ExternalLink size={12} color={P.sky} />
                          <Text style={styles.ellloBtnSecondaryText}>متن و تمرین رسمی (ELLLO)</Text>
                        </Pressable>
                      </View>
                    </View>
                  );
                })}

                {/* 10 Curated Free A1 Lessons (Expandable) */}
                <View style={styles.ellloLibBox}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: showEllloLibrary }}
                    style={styles.ellloLibHeader}
                    onPress={() => setShowEllloLibrary(value => !value)}
                  >
                    <Headphones size={15} color={P.sky} />
                    <View style={styles.archiveHeaderCopy}>
                      <Text style={[styles.archiveTitle, { color: P.skyDark }]}>
                        {fa(ELLLO_LIBRARY_ONLY.length)} درس شنیداری منتخب A1 از کتابخانهٔ ELLLO
                      </Text>
                      <Text style={styles.archiveSub}>
                        هر درس دارای فایل صوتی، متن انگلیسی و آزمون آنلاین رایگان در elllo.org
                      </Text>
                    </View>
                    <ChevronLeft
                      size={17}
                      color={P.sky}
                      style={{ transform: [{ rotate: showEllloLibrary ? '-90deg' : '0deg' }] }}
                    />
                  </Pressable>

                  {showEllloLibrary
                    ? ELLLO_LIBRARY_ONLY.map(item => {
                        const done = ellloDone.has(item.id);
                        return (
                          <View key={item.id} style={styles.ellloLibRow}>
                            <Pressable
                              accessibilityRole="checkbox"
                              accessibilityState={{ checked: done }}
                              accessibilityLabel={`تیک شنیدن ${item.titleFa}`}
                              style={[styles.checkCircle, done && styles.checkCircleOn]}
                              onPress={() => handleToggleElllo(item.id)}
                            >
                              {done ? <Check size={12} color={P.white} /> : null}
                            </Pressable>
                            <Pressable
                              accessibilityRole="button"
                              style={styles.ellloLibCopy}
                              onPress={() => openExternal(item.officialUrl, item.title)}
                            >
                              <Text style={styles.episodeNumber}>
                                {item.code} · {item.title.toUpperCase()}
                              </Text>
                              <Text style={styles.ellloLibTitle}>{item.titleFa}</Text>
                              <Text style={styles.episodeMeta}>
                                {item.grammarFocusFa} · {item.accentFa} · {item.durationLabel}
                              </Text>
                            </Pressable>
                            <Pressable
                              accessibilityRole="button"
                              accessibilityLabel={`باز کردن ${item.title} در elllo.org`}
                              style={styles.openIconBtn}
                              onPress={() => openExternal(item.officialUrl, item.title)}
                            >
                              <ExternalLink size={14} color={P.sky} />
                            </Pressable>
                          </View>
                        );
                      })
                    : null}
                </View>

                {/* Official platform portals */}
                <View style={styles.portalWrap}>
                  {ELLLO_OFFICIAL_LINKS.map(link => (
                    <Pressable
                      key={link.id}
                      accessibilityRole="button"
                      style={styles.portalChip}
                      onPress={() => openExternal(link.url, link.label)}
                    >
                      <ExternalLink size={11} color={P.sky} />
                      <Text style={styles.portalChipText}>{link.label}</Text>
                    </Pressable>
                  ))}
                </View>

                <Text style={styles.attribution}>{ELLLO_ATTRIBUTION_FA}</Text>
              </View>
            )}

            <View style={styles.scopeNote}>
              <Text style={styles.scopeNoteText}>
                فعلاً فقط بخش مبتدی (VOA و ELLLO) اضافه شده است؛ سطوح متوسط و پیشرفته تغییری نکرده‌اند و همهٔ {fa(PODCAST_EPISODES.length)} اپیزود قبلی در پایین دست‌نخورده باقی مانده‌اند.
              </Text>
            </View>
          </View>

          {/* ==================== EXISTING MILO PODCAST (266 EPISODES UNTOUCHED) ==================== */}
          <View style={styles.miloDivider}>
            <Text style={styles.miloDividerTitle}>
              پادکست درس‌های میلو ({fa(PODCAST_EPISODES.length)} اپیزود آفلاین)
            </Text>
            <Text style={styles.miloDividerSub}>
              {fa(PODCAST_LEVELS.length)} فصل از Pre-A1 تا C1 · {fa(miloCompleted)} اپیزود شنیده‌شده
            </Text>
          </View>

          {PODCAST_LEVELS.map(({ level, episodes }) => {
            const done = episodes.filter(episode => progress.episodes[episode.id]?.completed).length;
            const open = openLevel === level.id;
            return (
              <View key={level.id} style={styles.levelCard}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ expanded: open }}
                  style={styles.levelHeader}
                  onPress={() => setOpenLevel(open ? null : level.id)}
                >
                  <View style={[styles.levelDot, { backgroundColor: level.color }]} />
                  <View style={styles.levelCopy}>
                    <Text style={styles.levelEyebrow}>
                      {level.id === 0 ? 'PRE-A1' : `LEVEL ${level.id}`} · {level.title.toUpperCase()}
                    </Text>
                    <Text style={styles.levelTitle}>{level.cefr}</Text>
                    <Text style={styles.levelMeta}>
                      {fa(episodes.length)} اپیزود · {fa(done)} شنیده‌شده
                    </Text>
                  </View>
                  <ChevronLeft
                    size={18}
                    color={P.muted}
                    style={{ transform: [{ rotate: open ? '-90deg' : '0deg' }] }}
                  />
                </Pressable>
                {open
                  ? episodes.map(episode => {
                      const state = progress.episodes[episode.id];
                      const percent = state
                        ? Math.min(
                            100,
                            Math.round(
                              ((state.completed ? episode.segments.length : state.segmentIndex) /
                                episode.segments.length) *
                                100,
                            ),
                          )
                        : 0;
                      return (
                        <Pressable
                          key={episode.id}
                          accessibilityRole="button"
                          accessibilityLabel={`اپیزود ${fa(episode.number)}: ${episode.title}`}
                          style={({ pressed }) => [styles.episodeRow, pressed && styles.pressed]}
                          onPress={() =>
                            router.push({ pathname: '/lang/podcast/[id]', params: { id: episode.id } } as never)
                          }
                        >
                          <View
                            style={[styles.episodeIcon, state?.completed && { backgroundColor: P.successSoft }]}
                          >
                            {state?.completed ? (
                              <CheckCircle2 size={18} color={P.success} />
                            ) : (
                              <Headphones size={18} color={P.accent} />
                            )}
                          </View>
                          <View style={styles.episodeCopy}>
                            <Text style={styles.episodeNumber}>EPISODE {episode.number}</Text>
                            <Text style={styles.episodeTitle}>{episode.title}</Text>
                            <Text style={styles.episodeMeta}>
                              {fa(episode.estimatedMinutes)} دقیقه ·{' '}
                              {fa(episode.segments.filter(segment => segment.kind === 'sentence').length)} جمله
                              {percent > 0 && !state?.completed ? ` · ${fa(percent)}٪ شنیده‌شده` : ''}
                            </Text>
                            <View style={styles.tagRow}>
                              {downloaded.has(episode.id) ? (
                                <View style={styles.tag}>
                                  <Download size={10} color={P.accent} />
                                  <Text style={styles.tagText}>آفلاین</Text>
                                </View>
                              ) : null}
                              {state?.quizTotal ? (
                                <View style={[styles.tag, { backgroundColor: P.successSoft }]}>
                                  <Brain size={10} color={P.success} />
                                  <Text style={[styles.tagText, { color: P.success }]}>
                                    آزمون {fa(state.quizScore ?? 0)}/{fa(state.quizTotal)}
                                  </Text>
                                </View>
                              ) : null}
                            </View>
                            <View style={styles.bar}>
                              <View
                                style={[
                                  styles.barFill,
                                  { width: `${percent}%` },
                                  state?.completed && { backgroundColor: P.success },
                                ]}
                              />
                            </View>
                          </View>
                          <Play size={16} color={P.muted} />
                        </Pressable>
                      );
                    })
                  : null}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: P.white },
  scroll: { flexGrow: 1 },
  page: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 14,
  },
  brandRow: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 3 },
  hero: { borderRadius: 26, padding: 20, gap: 8, overflow: 'hidden' },
  heroIconWrap: {
    alignSelf: 'flex-start',
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  heroEyebrow: {
    fontFamily: Typography.latinFontFamily,
    color: 'rgba(255,255,255,0.72)',
    fontSize: 9,
    letterSpacing: 1.6,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  heroTitle: { fontFamily: Typography.boldFontFamily, color: P.white, fontSize: 24, lineHeight: 34, textAlign: 'right', writingDirection: 'rtl' },
  heroDesc: { fontFamily: Typography.fontFamily, color: 'rgba(255,255,255,0.86)', fontSize: 12, lineHeight: 21, textAlign: 'right', writingDirection: 'rtl' },
  heroStats: { flexDirection: 'row-reverse', gap: 8, marginTop: 6 },
  heroStat: { flex: 1, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.12)', paddingVertical: 8, alignItems: 'center' },
  heroStatValue: { fontFamily: Typography.boldFontFamily, color: P.white, fontSize: 18 },
  heroStatLabel: { fontFamily: Typography.fontFamily, color: 'rgba(255,255,255,0.76)', fontSize: 10 },
  continueButton: {
    marginTop: 6,
    minHeight: 46,
    borderRadius: 16,
    backgroundColor: P.white,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 14,
  },
  continueText: { flexShrink: 1, fontFamily: Typography.boldFontFamily, color: P.accent, fontSize: 13, writingDirection: 'rtl' },

  // Beginner Showcase
  beginnerSection: {
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: P.emeraldBorder,
    backgroundColor: '#FAFFFC',
    padding: 14,
    gap: 10,
  },
  sectionHeaderRow: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  greenPill: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    backgroundColor: P.emeraldSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#10B981' },
  greenPillText: { fontFamily: Typography.boldFontFamily, color: P.emeraldDark, fontSize: 11, writingDirection: 'rtl' },
  sectionEyebrow: { fontFamily: 'Times New Roman', color: P.muted, fontSize: 8, letterSpacing: 1.4, writingDirection: 'ltr' },
  sectionTitle: { fontFamily: Typography.boldFontFamily, color: P.ink, fontSize: 18, lineHeight: 26, textAlign: 'right', writingDirection: 'rtl' },
  sectionSub: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 12, lineHeight: 20, textAlign: 'right', writingDirection: 'rtl' },

  tabRow: { flexDirection: 'row-reverse', gap: 8 },
  tabBtn: {
    flex: 1,
    minHeight: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: P.border,
    backgroundColor: P.white,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  tabBtnVoa: { backgroundColor: P.emerald, borderColor: P.emerald },
  tabBtnElllo: { backgroundColor: P.sky, borderColor: P.sky },
  tabCopy: { flex: 1, minWidth: 0, gap: 1 },
  tabTitle: { fontFamily: Typography.latinFontFamily, fontWeight: '700', color: P.ink, fontSize: 11.5, textAlign: 'right', writingDirection: 'ltr' },
  tabTextOn: { color: P.white },
  tabMeta: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 10, textAlign: 'right', writingDirection: 'rtl' },
  tabMetaOn: { color: 'rgba(255,255,255,0.88)' },

  channelPanel: { gap: 10 },
  channelBannerVoa: { borderRadius: 16, borderWidth: 1, borderColor: P.emeraldBorder, backgroundColor: P.emeraldBg, padding: 12, gap: 6 },
  bannerTitleVoa: { fontFamily: Typography.boldFontFamily, color: P.emeraldDark, fontSize: 13, textAlign: 'right', writingDirection: 'rtl' },
  bannerDescVoa: { fontFamily: Typography.fontFamily, color: '#14532D', fontSize: 11.5, lineHeight: 19, textAlign: 'right', writingDirection: 'rtl' },
  channelBannerElllo: { borderRadius: 16, borderWidth: 1, borderColor: P.skyBorder, backgroundColor: P.skyBg, padding: 12, gap: 6 },
  bannerTitleElllo: { fontFamily: Typography.boldFontFamily, color: P.skyDark, fontSize: 13, textAlign: 'right', writingDirection: 'rtl' },
  bannerDescElllo: { fontFamily: Typography.fontFamily, color: '#0C4A6E', fontSize: 11.5, lineHeight: 19, textAlign: 'right', writingDirection: 'rtl' },
  badgeWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 6, marginTop: 2 },
  miniBadgeVoa: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    backgroundColor: P.white,
    borderWidth: 1,
    borderColor: P.emeraldBorder,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  miniBadgeTextVoa: { fontFamily: Typography.fontFamily, color: P.emeraldDark, fontSize: 10, writingDirection: 'rtl' },
  miniBadgeElllo: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    backgroundColor: P.white,
    borderWidth: 1,
    borderColor: P.skyBorder,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  miniBadgeTextElllo: { fontFamily: Typography.fontFamily, color: P.skyDark, fontSize: 10, writingDirection: 'rtl' },

  listBox: { borderRadius: 18, borderWidth: 1, borderColor: P.border, backgroundColor: P.white, overflow: 'hidden' },
  voaNum: { fontFamily: Typography.boldFontFamily, color: P.emeraldDark, fontSize: 15 },

  // VOA Live RSS Archive
  archiveBox: { borderRadius: 18, borderWidth: 1, borderColor: P.emeraldBorder, backgroundColor: P.white, overflow: 'hidden' },
  archiveHeader: { flexDirection: 'row-reverse', alignItems: 'center', gap: 10, padding: 12 },
  archiveHeaderCopy: { flex: 1, gap: 2 },
  archiveTitle: { fontFamily: Typography.boldFontFamily, color: P.emeraldDark, fontSize: 12.5, textAlign: 'right', writingDirection: 'rtl' },
  archiveSub: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 10.5, textAlign: 'right', writingDirection: 'rtl' },
  archiveBody: { borderTopWidth: 1, borderTopColor: P.soft, padding: 12, gap: 9 },
  fullCourseLink: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 12,
    backgroundColor: P.emeraldBg,
    borderWidth: 1,
    borderColor: P.emeraldBorder,
    paddingVertical: 9,
    paddingHorizontal: 10,
  },
  fullCourseLinkText: { fontFamily: Typography.boldFontFamily, color: P.emeraldDark, fontSize: 11.5, textAlign: 'right', writingDirection: 'rtl' },
  rssTabRow: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 6 },
  rssPill: { borderRadius: 999, borderWidth: 1, borderColor: P.border, backgroundColor: P.soft, paddingHorizontal: 10, paddingVertical: 5 },
  rssPillOn: { backgroundColor: P.emerald, borderColor: P.emerald },
  rssPillText: { fontFamily: Typography.fontFamily, color: P.ink, fontSize: 10.5, writingDirection: 'rtl' },
  rssPillTextOn: { color: P.white, fontFamily: Typography.boldFontFamily },
  rssDesc: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 11, lineHeight: 18, textAlign: 'right', writingDirection: 'rtl' },
  rssStateRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 8, paddingVertical: 8 },
  rssStateText: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 11, writingDirection: 'rtl' },
  rssErrorBox: { borderRadius: 12, backgroundColor: P.soft, padding: 10, gap: 8, alignItems: 'flex-end' },
  rssErrorText: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 11, lineHeight: 18, textAlign: 'right', writingDirection: 'rtl' },
  rssOpenBtn: { flexDirection: 'row-reverse', alignItems: 'center', gap: 6, borderRadius: 10, backgroundColor: P.emerald, paddingHorizontal: 11, paddingVertical: 7 },
  rssOpenBtnText: { fontFamily: Typography.boldFontFamily, color: P.white, fontSize: 11, writingDirection: 'rtl' },
  rssItemRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 7,
    borderTopWidth: 1,
    borderTopColor: P.soft,
  },
  rssItemCopy: { flex: 1, gap: 2 },
  rssItemTitle: { fontFamily: Typography.latinFontFamily, fontWeight: '700', color: P.ink, fontSize: 12, textAlign: 'left', writingDirection: 'ltr' },
  rssItemMeta: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 10, textAlign: 'right', writingDirection: 'rtl' },
  rssItemActions: { flexDirection: 'row-reverse', gap: 5 },
  rssChipBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: P.emeraldBorder,
    backgroundColor: P.emeraldBg,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  rssChipText: { fontFamily: Typography.boldFontFamily, color: P.emeraldDark, fontSize: 10 },
  allDirLink: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: 5, paddingTop: 4 },
  allDirLinkText: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 11, writingDirection: 'rtl' },

  // ELLLO cards
  subGroupTitle: { fontFamily: Typography.boldFontFamily, color: P.skyDark, fontSize: 12.5, textAlign: 'right', writingDirection: 'rtl', marginTop: 2 },
  ellloCard: { borderRadius: 18, borderWidth: 1, borderColor: P.skyBorder, backgroundColor: P.white, padding: 12, gap: 6 },
  ellloCardDone: { borderColor: '#86EFAC', backgroundColor: '#F7FEF9' },
  ellloTop: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' },
  ellloCodePill: { borderRadius: 999, backgroundColor: P.skySoft, paddingHorizontal: 8, paddingVertical: 3 },
  ellloCodeText: { fontFamily: 'Times New Roman', fontWeight: '700', color: P.skyDark, fontSize: 10, writingDirection: 'ltr' },
  ellloDuration: { flex: 1, fontFamily: Typography.fontFamily, color: P.muted, fontSize: 10, textAlign: 'right', writingDirection: 'rtl' },
  doneToggle: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: P.skyBorder,
    backgroundColor: P.skyBg,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  doneToggleOn: { backgroundColor: P.success, borderColor: P.success },
  doneToggleText: { fontFamily: Typography.boldFontFamily, color: P.skyDark, fontSize: 10, writingDirection: 'rtl' },
  doneToggleTextOn: { color: P.white },
  ellloTitleEn: { fontFamily: Typography.latinFontFamily, fontWeight: '700', color: P.skyDark, fontSize: 13.5, textAlign: 'left', writingDirection: 'ltr' },
  ellloTitleFa: { fontFamily: Typography.boldFontFamily, color: P.ink, fontSize: 14, textAlign: 'right', writingDirection: 'rtl' },
  ellloSummary: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 11.5, lineHeight: 19, textAlign: 'right', writingDirection: 'rtl' },
  ellloGoal: { fontFamily: Typography.boldFontFamily, color: P.sky, fontSize: 11, lineHeight: 18, textAlign: 'right', writingDirection: 'rtl' },
  prepWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 5, marginTop: 2 },
  prepChip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    backgroundColor: P.skyBg,
    borderWidth: 1,
    borderColor: P.skyBorder,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  prepEn: { fontFamily: Typography.latinFontFamily, fontWeight: '700', color: P.skyDark, fontSize: 10.5, writingDirection: 'ltr' },
  prepFa: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 9.5, writingDirection: 'rtl' },
  ellloActions: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 7, marginTop: 4 },
  ellloBtnPrimary: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 5,
    borderRadius: 11,
    backgroundColor: P.sky,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  ellloBtnPrimaryText: { fontFamily: Typography.boldFontFamily, color: P.white, fontSize: 11, writingDirection: 'rtl' },
  ellloBtnSecondary: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 5,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: P.skyBorder,
    backgroundColor: P.skyBg,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  ellloBtnSecondaryText: { fontFamily: Typography.boldFontFamily, color: P.skyDark, fontSize: 11, writingDirection: 'rtl' },

  ellloLibBox: { borderRadius: 18, borderWidth: 1, borderColor: P.skyBorder, backgroundColor: P.white, overflow: 'hidden' },
  ellloLibHeader: { flexDirection: 'row-reverse', alignItems: 'center', gap: 10, padding: 12 },
  ellloLibRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: P.soft,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: P.skyBorder,
    backgroundColor: P.skyBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleOn: { backgroundColor: P.success, borderColor: P.success },
  ellloLibCopy: { flex: 1, gap: 2 },
  ellloLibTitle: { fontFamily: Typography.boldFontFamily, color: P.ink, fontSize: 13, textAlign: 'right', writingDirection: 'rtl' },
  openIconBtn: { width: 32, height: 32, borderRadius: 10, backgroundColor: P.skyBg, alignItems: 'center', justifyContent: 'center' },

  portalWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 6 },
  portalChip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: P.skyBorder,
    backgroundColor: P.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  portalChipText: { fontFamily: Typography.fontFamily, color: P.skyDark, fontSize: 10.5, writingDirection: 'rtl' },

  attribution: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 10, lineHeight: 16, textAlign: 'right', writingDirection: 'rtl', paddingHorizontal: 2 },
  scopeNote: { borderRadius: 12, backgroundColor: P.soft, paddingHorizontal: 11, paddingVertical: 8 },
  scopeNoteText: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 10.5, lineHeight: 17, textAlign: 'right', writingDirection: 'rtl' },

  // Existing Milo divider + cards (preserved styling)
  miloDivider: { paddingHorizontal: 4, paddingTop: 4, gap: 2 },
  miloDividerTitle: { fontFamily: Typography.boldFontFamily, color: P.ink, fontSize: 15, textAlign: 'right', writingDirection: 'rtl' },
  miloDividerSub: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 11, textAlign: 'right', writingDirection: 'rtl' },

  levelCard: { borderRadius: 22, borderWidth: 1, borderColor: P.border, backgroundColor: P.white, overflow: 'hidden' },
  levelHeader: { flexDirection: 'row-reverse', alignItems: 'center', gap: 12, padding: 14 },
  levelDot: { width: 12, height: 12, borderRadius: 6 },
  levelCopy: { flex: 1, gap: 2 },
  levelEyebrow: { fontFamily: 'Times New Roman', color: P.muted, fontSize: 8, letterSpacing: 1.4, textAlign: 'left', writingDirection: 'ltr' },
  levelTitle: { fontFamily: Typography.fontFamily, color: P.ink, fontSize: 15, textAlign: 'right', writingDirection: 'rtl' },
  levelMeta: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 10, textAlign: 'right', writingDirection: 'rtl' },
  episodeRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12, borderTopWidth: 1, borderTopColor: P.soft },
  episodeIcon: { width: 40, height: 40, borderRadius: 14, backgroundColor: P.accentSoft, alignItems: 'center', justifyContent: 'center' },
  episodeCopy: { flex: 1, gap: 3 },
  episodeNumber: { fontFamily: 'Times New Roman', color: P.muted, fontSize: 8, letterSpacing: 1.3, textAlign: 'left', writingDirection: 'ltr' },
  episodeTitle: { fontFamily: Typography.fontFamily, color: P.ink, fontSize: 14, lineHeight: 22, textAlign: 'right', writingDirection: 'rtl' },
  episodeMeta: { fontFamily: Typography.fontFamily, color: P.muted, fontSize: 10, textAlign: 'right', writingDirection: 'rtl' },
  tagRow: { flexDirection: 'row-reverse', gap: 6, flexWrap: 'wrap' },
  tag: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4, borderRadius: 999, backgroundColor: P.accentSoft, paddingHorizontal: 8, paddingVertical: 2 },
  tagText: { fontFamily: Typography.fontFamily, color: P.accent, fontSize: 9 },
  bar: { height: 4, borderRadius: 2, backgroundColor: P.soft, overflow: 'hidden', marginTop: 3 },
  barFill: { height: 4, borderRadius: 2, backgroundColor: P.accent },
  pressed: { opacity: 0.75 },
});
