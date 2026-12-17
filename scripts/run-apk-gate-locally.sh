#!/usr/bin/env bash
# Local mirror of the "Verify the Firebase-free chat alert path" step in
# .github/workflows/apk-requested.yml — runs every run_check and reports
# PASS/FAIL per check instead of stopping at the first failure.
set -u
export MILO_ADMIN_APP=false
export EXPO_PUBLIC_MILO_ADMIN_APP=false
export EXPO_PUBLIC_ENABLE_EDUCATION_ADMIN=false
export EXPO_PUBLIC_RUSSIAN_ONLY=false
export EXPO_PUBLIC_LANGUAGE_SCOPE=en,ru,tr,de,fr,es,ar,iq
export EXPO_PUBLIC_SUPABASE_URL="$(node -e "console.log(JSON.parse(require('fs').readFileSync('config/supabase.public.json','utf8')).EXPO_PUBLIC_SUPABASE_URL)")"
export EXPO_PUBLIC_SUPABASE_ANON_KEY="$(node -e "console.log(JSON.parse(require('fs').readFileSync('config/supabase.public.json','utf8')).EXPO_PUBLIC_SUPABASE_ANON_KEY)")"

checks=(
  "Build scope|node scripts/verify-build-scope.cjs"
  "APK download|npm run validate:apk-download"
  "APK filenames|npm run validate:apk-filenames"
  "Learning home|npm run validate:learning-home"
  "Russian travel|npm run validate:russian-travel"
  "Russian travel book|npm run validate:russian-travel-book"
  "Background notifications|npm run validate:background-notifications"
  "Narration|npm run validate:narration"
  "Assessment|npm run validate:assessment"
  "Progress|npm run validate:progress"
  "Learner controls|npm run validate:learner-controls"
  "Level resume|npm run validate:level-resume"
  "Study reminder|npm run validate:study-reminder"
  "App guide|npm run validate:app-guide"
  "Pre-A1 balance|npm run validate:prea1-balance"
  "Lesson assessment|npm run validate:lesson-assessment"
  "Vocabulary stage removal|npm run validate:vocabulary-stage-removed"
  "Word choice parity|npm run validate:word-choice-parity"
  "Sentence lab|npm run validate:sentence-lab"
  "Operator speech|npm run validate:operator-speech"
  "Dialogue room|npm run validate:dialogue-room"
  "Conversation home|npm run validate:conversation-home"
  "Turn conversation|npm run validate:turn-conversation"
  "Shared level|npm run validate:shared-level"
  "Level review|npm run validate:level-review"
  "Conversation behavior|npm run validate:conversation-behavior"
  "Conversation rooms|npm run validate:conversation-rooms"
  "Conversation rooms preview|npm run validate:conversation-rooms-preview"
  "Restart/reset|npm run validate:restart-reset"
  "Shortcut parity|npm run validate:shortcut-parity"
  "Vocabulary in Use|npm run validate:vocabulary-in-use"
  "Chat media|npm run validate:chat-media"
  "Chat notifications|npm run validate:chat-notifications"
  "Chat recorder release|npm run validate:chat-recorder-release"
  "Arabic validation suite|npm run validate:arabic"
)

fail=0
for entry in "${checks[@]}"; do
  label="${entry%%|*}"
  cmd="${entry#*|}"
  log="/tmp/gate-$(echo "$label" | tr ' /' '__').log"
  echo ">>> $label"
  if $cmd >"$log" 2>&1; then
    echo "PASS $label"
  else
    echo "FAIL $label  (see $log)"
    tail -n 15 "$log" | sed 's/^/    /'
    fail=1
  fi
done
echo "ALL DONE fail=$fail"
