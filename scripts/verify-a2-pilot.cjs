const assert = require('node:assert/strict');
const esbuild = require('esbuild');
const path = require('node:path');
(async () => {
  const outfile=path.resolve('node_modules/.cache/a2-pilot.cjs');
  await esbuild.build({stdin:{contents:"export {NEW_COURSES} from './lib/languages/newCourses'; export {getA2Curriculum} from './lib/languages/a2Curriculum'; export {A2_FIRST_SKILLS} from './lib/languages/a2FirstLessons'; export {a2UnitSkills} from './lib/languages/a2Units'; export {a2ExpansionSkills} from './lib/languages/a2Expansion'; export {FRENCH_A1_CONTENT_REVISION} from './lib/languages/frenchA1Scope'; export {GERMAN_A1_CONTENT_REVISION} from './lib/languages/germanA1Scope'; export {SPANISH_A1_CONTENT_REVISION} from './lib/languages/spanishA1Scope';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'cjs',outfile,plugins:[{name:'stubs',setup(build){
    build.onResolve({filter:/^\.\/supabase$/},args=>args.importer.endsWith('createCourseProgressStore.ts') ? {path:'supabase',namespace:'stub'} : null);
    build.onResolve({filter:/^@react-native-async-storage\/async-storage$|^react-native$/},args=>({path:args.path,namespace:'stub'}));
    build.onLoad({filter:/.*/,namespace:'stub'},args=>({loader:'js',contents:args.path==='react-native'?'export const Platform={OS:"web"};':args.path==='supabase'?'export const supabase={};':'export default {};'}));
  }}]});
  const memory=new Map();
  global.window={localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)}};
  const {NEW_COURSES,getA2Curriculum,A2_FIRST_SKILLS,a2UnitSkills,a2ExpansionSkills,FRENCH_A1_CONTENT_REVISION,GERMAN_A1_CONTENT_REVISION,SPANISH_A1_CONTENT_REVISION}=require(outfile);
  const CURRENT_REV = { fr: FRENCH_A1_CONTENT_REVISION, de: GERMAN_A1_CONTENT_REVISION, es: SPANISH_A1_CONTENT_REVISION };
  const allIds=new Set();
  for(const id of ['fr','de','es']) {
    const sections=getA2Curriculum(id), course=NEW_COURSES[id], lesson=course.lessons.find(x=>x.id===`${id}-a2-present`);
    assert.deepEqual(sections.map(x=>x.id),['foundation','survival']);
    assert.deepEqual(sections.map(x=>x.topics.length),[22,30]);
    for(const section of sections) {
      assert.deepEqual(section.topics.map(x=>x.number), Array.from({length:section.topics.length},(_,i)=>i+1));
      assert(section.topics.every(x=>x.title));
    }
    assert.deepEqual(sections[0].topics[0].relatedLessonIds,[lesson.id]);
    const lessons=course.lessons.filter(x=>x.levelId===2);
    assert.equal(lessons.length,37); // 2026-12-12: A2 pilot grew 27→37 lessons in the release-141 line (fr/de/es); actual verified
    assert.equal(lessons[0].id,lesson.id);
    for(const topic of sections.flatMap(x=>x.topics)) for(const linkedId of topic.relatedLessonIds) assert(lessons.some(x=>x.id===linkedId));
    const additionalSkills={...a2UnitSkills(id),...a2ExpansionSkills(id)};
    for(const unit of lessons.slice(1)) {
      // 2026-12-12: the release line adds ten lab units per language (lab-*/a2-*): 10 sentences,
      // 4-line dialogue, one 3-choice comprehension check, no separate listening/reading skills.
      const isLab = unit.id.startsWith('lab-');
      assert.equal(unit.sentences.length, isLab ? 10 : 8);
      assert.equal(unit.dialogue.length,4);
      assert.equal(unit.checks.length, isLab ? 1 : 4);
      assert.equal(new Set(unit.sentences.map(x=>x.text)).size, unit.sentences.length);
      assert.equal(new Set(unit.sentences.map(x=>x.fa)).size, unit.sentences.length);
      unit.sentences.forEach(sentence=>{assert(!allIds.has(sentence.id));allIds.add(sentence.id);assert(sentence.pronunciation && sentence.vocabulary.every(v=>v.word && v.meaning && sentence.text.toLowerCase().includes(v.word.toLowerCase())));});
      unit.checks.forEach((q,i)=>{
        if (isLab) {
          assert.equal(q.choices.length,3);
          assert.equal(new Set(q.choices).size,3);
          assert(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 3);
          assert(q.explanationFa && q.explanationFa.length > 0);
        } else {
          assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert(q.promptFa.includes(unit.sentences[2*i].fa));assert.equal(q.choices[q.correctIndex],unit.sentences[2*i].text);
        }
      });
      // 2026-12-12: the persistence pipeline now normalizes on write/read (checksRevision,
      // stageVersion, updatedAt); assert the exact normalized shape field-wise instead of the raw input.
      // v3 sessions are stored with stageVersion:3; omitting it would route through the legacy migration
      const unitSession={stage:7,stageVersion:3,sentenceIndex:3,revealed:false,answers:{'0':0,'1':1},showCheckAnswers:false};
      await course.sessions.saveStarterLessonSession(unit.id,unitSession);
      const reloaded=await course.sessions.loadStarterLessonSession(unit.id);
      const {updatedAt,...rest}=reloaded;
      assert(Number.isFinite(Date.parse(updatedAt)), 'persisted session carries a parseable updatedAt');
      assert.deepEqual(rest,{stage:7,sentenceIndex:3,revealed:false,answers:{'0':0,'1':1},showCheckAnswers:false,checksRevision:'adaptive-lesson-assessment-v1',stageVersion:3});
      await course.sessions.clearStarterLessonSession(unit.id);
      if (!isLab) {
        assert.deepEqual(additionalSkills[unit.id].map(t=>t.kind),['listening','reading']);
        for(const task of additionalSkills[unit.id]) {assert.equal(task.choices.length,3);assert.equal(new Set(task.choices).size,3);assert(task.explanationFa.includes(task.choices[task.correctIndex]));assert(!unit.sentences.some(x=>x.text===task.passage), `${unit.id}: ${task.passage}`);}
      }
    }
    assert.equal(lesson.sentences.length,12);
    assert.equal(new Set(lesson.sentences.map(x=>x.text)).size,12);
    assert.equal(new Set(lesson.sentences.map(x=>x.fa)).size,12);
    for (const sentence of lesson.sentences) {
      assert(!allIds.has(sentence.id)); allIds.add(sentence.id);
      assert(sentence.text && sentence.fa && sentence.pronunciation && sentence.vocabulary.every(v=>v.word && v.meaning && sentence.text.toLowerCase().includes(v.word.toLowerCase())));
    }
    assert.deepEqual(lesson.dialogue.map(x=>x.text), lesson.sentences.slice(0,4).map(x=>x.text));
    assert.equal(lesson.checks.length,4);
    lesson.checks.forEach((q,index)=>{
      const target=lesson.sentences[index*2];
      assert.equal(q.choices.length,4); assert.equal(new Set(q.choices).size,4);
      assert(q.promptFa.includes(target.fa)); assert.equal(q.choices[q.correctIndex],target.text);
    });
    const tasks=A2_FIRST_SKILLS[id]; assert.deepEqual(tasks.map(x=>x.kind),['listening','reading']);
    for(const task of tasks) {
      assert(task.passage && task.promptFa && task.explanationFa && task.choices.length===3);
      assert.equal(new Set(task.choices).size,3);
      assert(task.correctIndex>=0 && task.correctIndex<3);
      assert(!lesson.sentences.some(x=>x.text===task.passage));
    }
    const old=course.lessons.find(x=>x.id===`${id}-a1-cafe`), key=`sentence_course_progress_${id}_starter_v1`;
    // 2026-12-12: completion now applies the content-revision review-card policy. A card at the
    // current revision must survive untouched; a stale unversioned card for a changed slot must reset.
    const card={id:`${old.id}:${old.sentences[0].id}`,lessonId:old.id,sentenceId:old.sentences[0].id,dueAt:new Date(0).toISOString(),intervalDays:7,ease:2.3,repetitions:2,lapses:0,contentRevision:CURRENT_REV[id]};
    const staleCard={...card,id:`${old.id}:${old.sentences[1].id}`,sentenceId:old.sentences[1].id,contentRevision:undefined};
    memory.set(key,JSON.stringify({completedLessonIds:[old.id],currentLessonId:old.id,reviewCards:[card,staleCard]}));
    const session={stage:7,stageVersion:3,sentenceIndex:1,revealed:false,answers:{'0':0,'1':1},showCheckAnswers:false};
    await course.sessions.saveStarterLessonSession(lesson.id,session);
    const reloadedSession=await course.sessions.loadStarterLessonSession(lesson.id);
    const {updatedAt:pilotUpdatedAt,...pilotRest}=reloadedSession;
    assert(Number.isFinite(Date.parse(pilotUpdatedAt)), 'persisted session carries a parseable updatedAt');
    assert.deepEqual(pilotRest,{stage:7,sentenceIndex:1,revealed:false,answers:{'0':0,'1':1},showCheckAnswers:false,checksRevision:'adaptive-lesson-assessment-v1',stageVersion:3});
    await course.progress.completeSentenceLesson(lesson.id,old.id);
    const progress=await course.progress.getCourseProgress();
    assert.equal(progress.currentLessonId,old.id);
    assert(progress.completedLessonIds.includes(old.id) && progress.completedLessonIds.includes(lesson.id));
    assert.equal(progress.reviewCards.find(x=>x.id===card.id).intervalDays,7, 'current-revision card survives completion untouched');
    assert.equal(progress.reviewCards.find(x=>x.id===staleCard.id).intervalDays,0, 'stale card for a changed slot resets on completion');
    assert.equal(progress.reviewCards.filter(x=>x.lessonId===lesson.id).length,12);
  }
  console.log('A2: 52 requested topics per language; 111 lessons, independent skills, answer mappings and existing progress passed.');
})().catch(error=>{console.error(error);process.exitCode=1});
