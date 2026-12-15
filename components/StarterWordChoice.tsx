import { LocalizedText as Text } from '@/components/LocalizedText';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { LearningSentence } from '@/lib/languages/types';
import { wordChoiceOptions } from '@/lib/wordChoice';
import { Typography } from '@/lib/theme';

/** Short standalone expressions cannot usefully be scrambled as a single chip. */
export function StarterWordChoice({ sentence, sentences, courseSentences }: { sentence: LearningSentence; sentences: LearningSentence[]; courseSentences?: LearningSentence[] }) {
  const options = useMemo(() => wordChoiceOptions(sentence, sentences, courseSentences), [sentence, sentences, courseSentences]);
  const [selection, setSelection] = useState<{ itemId: string; option: string } | null>(null);
  // Bind each answer to its sentence; switching items immediately hides the previous selection.
  const selected = selection?.itemId === sentence.id ? selection.option : null;
  return <View style={s.card}>
    <Text style={s.title}>گزینهٔ این نمونه را انتخاب کن</Text>
    <Text style={s.question}>{sentence.fa}</Text>
    <View style={s.options}>{options.map(option => <Pressable key={option} accessibilityRole="button" accessibilityState={{selected: selected === option}} onPress={() => setSelection({ itemId: sentence.id, option })} style={[s.option,selected === option && s.selected]}><Text style={s.optionText}>{option}</Text></Pressable>)}</View>
    {selected !== null && <Text accessibilityLiveRegion="polite" style={[s.feedback,{color:selected === sentence.text ? '#13805D' : '#B14F2B'}]}>{selected === sentence.text ? 'درست است!' : 'برای این نمونه گزینهٔ دیگری ثبت شده است؛ دوباره تلاش کنید.'}</Text>}
  </View>;
}
const s=StyleSheet.create({card:{width:'100%',marginTop:18,borderRadius:18,borderWidth:1,borderColor:'#E1E4F0',backgroundColor:'#fff',padding:16,gap:12},title:{fontFamily:'Beiruti',fontSize:15,color:'#5148C8',textAlign:'right'},question:{fontFamily:Typography.boldFontFamily,fontSize:19,lineHeight:28,color:'#202039',textAlign:'right',backgroundColor:'#F6F5FF',borderRadius:12,paddingHorizontal:12,paddingVertical:9},options:{flexDirection:'row-reverse',flexWrap:'wrap',justifyContent:'space-between',gap:9},option:{flexBasis:'47%',flexGrow:1,minHeight:50,borderRadius:14,borderWidth:1,borderColor:'#DCE0EE',paddingHorizontal:12,paddingVertical:10,justifyContent:'center'},selected:{borderColor:'#5148C8',backgroundColor:'#F1EFFF'},optionText:{fontFamily:'Times New Roman',fontSize:15,color:'#202039',writingDirection:'ltr',textAlign:'center'},feedback:{fontFamily:Typography.fontFamily,fontSize:15,textAlign:'right'}});
