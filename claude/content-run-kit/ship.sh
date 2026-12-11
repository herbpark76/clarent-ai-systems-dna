#!/bin/bash
# usage: ship.sh <slug> <branch-suffix> <pr-title> <pr-body-file>
set -e
SLUG=$1; SUF=$2; TITLE=$3; BODY=$4
S=/tmp/claude-0/s/783091305356/scratchpad; D=$S/$SLUG
cd /home/user/clarent-ai-systems-dna
git checkout -q main && git pull -q origin main
git checkout -q -B claude/practical-hamilton-d72nwi-$SUF main
cp $D/checked.md content/articles/$SLUG.md
python3 -c "import json,sys;d=json.load(open('$D/quiz.checked.json'));assert d['slug']=='$SLUG';assert all(len(q['options'])==4 and 0<=q['answer']<4 for q in d['questions']);json.dump(d,open('content/quizzes/$SLUG.json','w'),indent=2,ensure_ascii=False);open('content/quizzes/$SLUG.json','a').write('\n')"
LINT=$(npx eslint . --ignore-pattern '.claude/**' 2>&1 | grep -o '[0-9]* problems' || true)
echo "lint: $LINT"; [ "$LINT" = "97 problems" ] || { echo "LINT CHANGED"; exit 1; }
npm run build > $D/build.log 2>&1 || { tail -20 $D/build.log; exit 1; }
grep -q "built in" $D/build.log && echo "build: ok"
grep -c "articles/$SLUG" public/sitemap.xml | sed 's/^/sitemap entries: /'
git checkout -q public/sitemap.xml
git add content/articles/$SLUG.md content/quizzes/$SLUG.json
git commit -qm "Add deep dive: $TITLE

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017rhteTVxbsXhEnnpFcgP7S"
for i in 1 2 3 4; do git push -q -u origin claude/practical-hamilton-d72nwi-$SUF && break; sleep $((i*4)); done
gh api repos/herbpark76/clarent-ai-systems-dna/pulls -f title="Deep dive: $TITLE" -f head=claude/practical-hamilton-d72nwi-$SUF -f base=main -F body=@$BODY --jq .html_url
git checkout -q claude/practical-hamilton-d72nwi
