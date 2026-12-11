<template>
  <view class="dict-page" v-if="lesson && currentSentence">
    <!-- Top Progress & Mode Switch -->
    <view class="top-card">
      <view class="top-row">
        <text class="progress-text">
          第 {{ currentIndex + 1 }} / {{ lesson.sentences.length }} 句
        </text>
        <view class="mode-tabs">
          <view
            class="mode-tab"
            :class="{ active: mode === 'cloze' }"
            @tap="switchMode('cloze')"
          >
            <text>挖空填空</text>
          </view>
          <view
            class="mode-tab"
            :class="{ active: mode === 'full' }"
            @tap="switchMode('full')"
          >
            <text>整句听写</text>
          </view>
        </view>
      </view>

      <view class="progress-track">
        <view
          class="progress-fill"
          :style="{ width: (((currentIndex + 1) / lesson.sentences.length) * 100) + '%' }"
        ></view>
      </view>
    </view>

    <!-- Audio Control Card -->
    <view class="audio-card">
      <view class="audio-btns">
        <view class="audio-btn main" @tap="playCurrent(1.0)">
          <text>🔊 正常播放 (1.0x)</text>
        </view>
        <view class="audio-btn slow" @tap="playCurrent(0.75)">
          <text>🐢 慢速精听 (0.75x)</text>
        </view>
      </view>
      <view class="zh-hint-row">
        <text class="zh-toggle" @tap="showZhHint = !showZhHint">
          {{ showZhHint ? '隐藏中文提示' : '查看中文提示' }}
        </text>
        <text class="zh-toggle" @tap="revealFirstLetters">
          💡 首字母提示
        </text>
      </view>
      <text v-if="showZhHint" class="zh-hint-text">{{ currentSentence.zh }}</text>
    </view>

    <!-- Practice Area: Cloze Mode -->
    <view v-if="mode === 'cloze'" class="practice-card">
      <text class="card-title">听音频，补全下面空缺的关键词：</text>
      <view class="cloze-sentence">
        <template v-for="(item, idx) in clozeTokens" :key="idx">
          <text v-if="!item.isBlank" class="plain-word">{{ item.raw }} </text>
          <view v-else class="blank-wrap">
            <input
              v-model="clozeInputs[item.blankIndex]"
              class="blank-input"
              :class="blankStatusClass(item.blankIndex)"
              :placeholder="item.placeholder"
              confirm-type="done"
            />
          </view>
        </template>
      </view>

      <view v-if="checked && clozeWrongWords.length" class="wrong-box">
        <text class="wrong-title">本句需巩固词汇：</text>
        <view class="wrong-chips">
          <view
            v-for="w in clozeWrongWords"
            :key="w"
            class="wrong-chip"
            @tap="saveWrongWord(w)"
          >
            <text>{{ w }} ＋收进生词本</text>
          </view>
        </view>
      </view>
    </view>

    <!-- Practice Area: Full Dictation Mode -->
    <view v-else class="practice-card">
      <text class="card-title">听音频，完整写出你听到的英文句子：</text>
      <textarea
        v-model="fullInput"
        class="full-textarea"
        placeholder="在此输入听到的英文句子（不区分大小写与标点）..."
        :maxlength="300"
      />
      <view v-if="firstLetterHintText" class="hint-banner">
        <text class="hint-text">首字母提示：{{ firstLetterHintText }}</text>
      </view>

      <!-- Diff Result -->
      <view v-if="checked" class="diff-box">
        <view class="diff-header">
          <text class="diff-title">逐词核对结果</text>
          <text class="diff-score">正确率 {{ accuracy }}%</text>
        </view>
        <view class="diff-words">
          <view
            v-for="(d, idx) in fullDiff"
            :key="idx"
            class="diff-word-item"
            :class="{ ok: d.correct, err: !d.correct }"
            @tap="!d.correct && saveWrongWord(d.expected)"
          >
            <text class="diff-expected">{{ d.expected }}</text>
            <text v-if="!d.correct" class="diff-actual">
              {{ d.actual ? `写成了 ${d.actual}` : '漏写' }}
            </text>
          </view>
        </view>
        <text v-if="fullDiff.some((d) => !d.correct)" class="diff-tip">
          💡 点击任意红色错词可直接加入生词本
        </text>
      </view>
    </view>

    <!-- Reference Answer Box (after checking) -->
    <view v-if="checked" class="answer-card">
      <view class="answer-head">
        <text class="answer-label">原句参考（正确率 {{ accuracy }}%）</text>
      </view>
      <text class="answer-en">{{ currentSentence.en }}</text>
      <text class="answer-zh">{{ currentSentence.zh }}</text>
    </view>

    <!-- Bottom Action Bar -->
    <view class="bottom-actions">
      <button class="sec-btn" @tap="prevSentence" :disabled="currentIndex === 0">上一句</button>
      <button v-if="!checked" class="pri-btn" @tap="checkAnswer">核对答案</button>
      <button v-else class="pri-btn" @tap="nextSentence">
        {{ currentIndex < lesson.sentences.length - 1 ? '下一句 →' : '完成练习 🎉' }}
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { onLoad, onUnload } from '@dcloudio/uni-app';
import type { Lesson, Sentence } from '../../types';
import { cleanWord, lookupWord } from '../../data/dictionary';
import {
  addVocabItem,
  getLessonById,
  recordDictationCompleted
} from '../../services/storage';
import { speakText, stopSpeech } from '../../services/speech';

interface ClozeToken {
  raw: string;
  clean: string;
  isBlank: boolean;
  blankIndex: number;
  placeholder: string;
}

interface DiffWord {
  expected: string;
  actual: string;
  correct: boolean;
}

const lesson = ref<Lesson | null>(null);
const currentIndex = ref(0);
const mode = ref<'cloze' | 'full'>('cloze');
const showZhHint = ref(false);
const checked = ref(false);
const accuracy = ref(0);

// Cloze state
const clozeTokens = ref<ClozeToken[]>([]);
const clozeInputs = reactive<Record<number, string>>({});
const clozeResults = reactive<Record<number, boolean>>({});
const clozeWrongWords = ref<string[]>([]);

// Full dictation state
const fullInput = ref('');
const fullDiff = ref<DiffWord[]>([]);
const firstLetterHintText = ref('');

const currentSentence = computed<Sentence | null>(() => {
  if (!lesson.value) return null;
  return lesson.value.sentences[currentIndex.value] || null;
});

function normalize(word: string): string {
  return cleanWord(word).toLowerCase();
}

function buildClozeForSentence(sentence: Sentence) {
  Object.keys(clozeInputs).forEach((k) => delete clozeInputs[Number(k)]);
  Object.keys(clozeResults).forEach((k) => delete clozeResults[Number(k)]);
  clozeWrongWords.value = [];

  const rawWords = sentence.en.trim().split(/\s+/);
  const keySet = new Set(sentence.keyWords.map((k) => k.word.toLowerCase()));

  // Pick up to 3 blank indices (preferring keyWords, then words >= 5 chars)
  const candidateIndices: number[] = [];
  rawWords.forEach((w, idx) => {
    const norm = normalize(w);
    if (norm.length >= 3 && keySet.has(norm)) {
      candidateIndices.push(idx);
    }
  });
  if (candidateIndices.length < 2) {
    rawWords.forEach((w, idx) => {
      const norm = normalize(w);
      if (norm.length >= 5 && !candidateIndices.includes(idx)) {
        candidateIndices.push(idx);
      }
    });
  }
  const chosen = new Set(candidateIndices.slice(0, 3));

  let blankCursor = 0;
  clozeTokens.value = rawWords.map((raw, idx) => {
    const clean = cleanWord(raw);
    if (chosen.has(idx) && clean) {
      const bi = blankCursor++;
      clozeInputs[bi] = '';
      return {
        raw,
        clean,
        isBlank: true,
        blankIndex: bi,
        placeholder: `${clean.length} 字母`
      };
    }
    return {
      raw,
      clean,
      isBlank: false,
      blankIndex: -1,
      placeholder: ''
    };
  });
}

function resetSentenceState() {
  checked.value = false;
  accuracy.value = 0;
  fullInput.value = '';
  fullDiff.value = [];
  firstLetterHintText.value = '';
  if (currentSentence.value) {
    buildClozeForSentence(currentSentence.value);
  }
}

onLoad((query) => {
  const id = query?.id ? decodeURIComponent(String(query.id)) : '';
  const found = getLessonById(id);
  if (found) {
    lesson.value = found;
    uni.setNavigationBarTitle({ title: `听写 · ${found.title}` });
    resetSentenceState();
  }
});

onUnload(() => {
  stopSpeech();
});

function switchMode(next: 'cloze' | 'full') {
  mode.value = next;
  resetSentenceState();
}

function playCurrent(rate: number) {
  if (!currentSentence.value) return;
  speakText(currentSentence.value.en, { rate });
}

function revealFirstLetters() {
  if (!currentSentence.value) return;
  if (mode.value === 'cloze') {
    clozeTokens.value.forEach((t) => {
      if (t.isBlank && !clozeInputs[t.blankIndex]) {
        clozeInputs[t.blankIndex] = t.clean[0];
      }
    });
  } else {
    firstLetterHintText.value = currentSentence.value.en
      .split(/\s+/)
      .map((w) => {
        const c = cleanWord(w);
        return c ? `${c[0]}${'_'.repeat(Math.max(1, c.length - 1))}` : w;
      })
      .join(' ');
  }
}

function blankStatusClass(blankIndex: number): string {
  if (!checked.value) return '';
  return clozeResults[blankIndex] ? 'input-ok' : 'input-err';
}

function checkAnswer() {
  if (!currentSentence.value) return;

  if (mode.value === 'cloze') {
    const blanks = clozeTokens.value.filter((t) => t.isBlank);
    let okCount = 0;
    const wrong: string[] = [];
    blanks.forEach((b) => {
      const userVal = normalize(clozeInputs[b.blankIndex] || '');
      const expected = b.clean.toLowerCase();
      const isOk = userVal === expected;
      clozeResults[b.blankIndex] = isOk;
      if (isOk) {
        okCount += 1;
      } else {
        wrong.push(b.clean);
      }
    });
    clozeWrongWords.value = wrong;
    accuracy.value = blanks.length ? Math.round((okCount / blanks.length) * 100) : 100;
  } else {
    const expectedWords = currentSentence.value.en
      .split(/\s+/)
      .map((w) => cleanWord(w))
      .filter(Boolean);
    const actualWords = fullInput.value
      .trim()
      .split(/\s+/)
      .map((w) => cleanWord(w))
      .filter(Boolean);

    let okCount = 0;
    fullDiff.value = expectedWords.map((exp, idx) => {
      const act = actualWords[idx] || '';
      const isOk = exp.toLowerCase() === act.toLowerCase();
      if (isOk) okCount += 1;
      return { expected: exp, actual: act, correct: isOk };
    });
    accuracy.value = expectedWords.length
      ? Math.round((okCount / expectedWords.length) * 100)
      : 0;
  }

  checked.value = true;
}

function saveWrongWord(word: string) {
  if (!currentSentence.value || !lesson.value) return;
  const entry = lookupWord(word, currentSentence.value);
  addVocabItem({
    word: entry.word,
    phonetic: entry.phonetic,
    pos: entry.pos,
    meaning: entry.meaning,
    exampleEn: currentSentence.value.en,
    exampleZh: currentSentence.value.zh,
    lessonId: lesson.value.id,
    lessonTitle: lesson.value.title
  });
  uni.showToast({ title: `「${entry.word}」已加入生词本`, icon: 'success' });
}

function prevSentence() {
  if (currentIndex.value > 0) {
    stopSpeech();
    currentIndex.value -= 1;
    resetSentenceState();
  }
}

function nextSentence() {
  if (!lesson.value) return;
  stopSpeech();
  if (currentIndex.value < lesson.value.sentences.length - 1) {
    currentIndex.value += 1;
    resetSentenceState();
  } else {
    recordDictationCompleted();
    uni.showModal({
      title: '本课听写完成 🎉',
      content: '太棒了！坚持每天听写几句，听力辨音速度会提升很快。',
      showCancel: false,
      success: () => {
        uni.navigateBack();
      }
    });
  }
}
</script>

<style scoped>
.dict-page {
  padding: 24rpx 28rpx 160rpx;
  display: flex;
  flex-direction: column;
  gap: 22rpx;
}

.top-card {
  background: #ffffff;
  border-radius: 22rpx;
  padding: 24rpx;
}

.top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18rpx;
}

.progress-text {
  font-size: 28rpx;
  font-weight: 700;
  color: #0f172a;
}

.mode-tabs {
  display: flex;
  background: #f1f5f9;
  padding: 4rpx;
  border-radius: 14rpx;
}

.mode-tab {
  padding: 8rpx 20rpx;
  border-radius: 10rpx;
  font-size: 24rpx;
  color: #64748b;
  font-weight: 600;
}

.mode-tab.active {
  background: #ffffff;
  color: #2563eb;
}

.progress-track {
  height: 10rpx;
  background: #e2e8f0;
  border-radius: 999rpx;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #2563eb;
  border-radius: 999rpx;
}

.audio-card {
  background: #ffffff;
  border-radius: 22rpx;
  padding: 24rpx;
}

.audio-btns {
  display: flex;
  gap: 16rpx;
  margin-bottom: 18rpx;
}

.audio-btn {
  flex: 1;
  text-align: center;
  padding: 20rpx 12rpx;
  border-radius: 16rpx;
  font-size: 26rpx;
  font-weight: 700;
}

.audio-btn.main {
  background: #2563eb;
  color: #ffffff;
}

.audio-btn.slow {
  background: #eff6ff;
  color: #2563eb;
}

.zh-hint-row {
  display: flex;
  justify-content: space-between;
}

.zh-toggle {
  font-size: 24rpx;
  color: #64748b;
}

.zh-hint-text {
  display: block;
  margin-top: 14rpx;
  padding: 16rpx;
  background: #f8fafc;
  border-radius: 12rpx;
  font-size: 26rpx;
  color: #334155;
}

.practice-card {
  background: #ffffff;
  border-radius: 22rpx;
  padding: 28rpx 24rpx;
}

.card-title {
  display: block;
  font-size: 26rpx;
  font-weight: 600;
  color: #475569;
  margin-bottom: 20rpx;
}

.cloze-sentence {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10rpx 8rpx;
  line-height: 2;
}

.plain-word {
  font-size: 32rpx;
  color: #0f172a;
}

.blank-wrap {
  display: inline-block;
}

.blank-input {
  width: 200rpx;
  height: 64rpx;
  border-bottom: 4rpx solid #2563eb;
  background: #eff6ff;
  border-radius: 10rpx 10rpx 0 0;
  padding: 0 14rpx;
  font-size: 30rpx;
  color: #0f172a;
  text-align: center;
}

.blank-input.input-ok {
  border-bottom-color: #16a34a;
  background: #f0fdf4;
  color: #15803d;
}

.blank-input.input-err {
  border-bottom-color: #dc2626;
  background: #fef2f2;
  color: #b91c1c;
}

.wrong-box {
  margin-top: 24rpx;
  padding-top: 20rpx;
  border-top: 2rpx solid #f1f5f9;
}

.wrong-title {
  display: block;
  font-size: 24rpx;
  color: #64748b;
  margin-bottom: 12rpx;
}

.wrong-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}

.wrong-chip {
  background: #fef2f2;
  color: #dc2626;
  padding: 8rpx 18rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 600;
}

.full-textarea {
  width: 100%;
  min-height: 180rpx;
  background: #f8fafc;
  border: 2rpx solid #e2e8f0;
  border-radius: 16rpx;
  padding: 20rpx;
  font-size: 30rpx;
  color: #0f172a;
}

.hint-banner {
  margin-top: 16rpx;
  padding: 16rpx;
  background: #fefce8;
  border-radius: 12rpx;
}

.hint-text {
  font-size: 24rpx;
  color: #854d0e;
  font-family: monospace;
}

.diff-box {
  margin-top: 22rpx;
  padding-top: 20rpx;
  border-top: 2rpx solid #f1f5f9;
}

.diff-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 14rpx;
}

.diff-title {
  font-size: 26rpx;
  font-weight: 700;
}

.diff-score {
  font-size: 26rpx;
  font-weight: 700;
  color: #2563eb;
}

.diff-words {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}

.diff-word-item {
  padding: 8rpx 16rpx;
  border-radius: 12rpx;
  display: flex;
  flex-direction: column;
}

.diff-word-item.ok {
  background: #f0fdf4;
  color: #15803d;
}

.diff-word-item.err {
  background: #fef2f2;
  color: #dc2626;
}

.diff-expected {
  font-size: 28rpx;
  font-weight: 700;
}

.diff-actual {
  font-size: 20rpx;
  opacity: 0.85;
}

.diff-tip {
  display: block;
  margin-top: 14rpx;
  font-size: 22rpx;
  color: #64748b;
}

.answer-card {
  background: #eff6ff;
  border: 2rpx solid #bfdbfe;
  border-radius: 22rpx;
  padding: 24rpx;
}

.answer-label {
  display: block;
  font-size: 24rpx;
  font-weight: 700;
  color: #1d4ed8;
  margin-bottom: 10rpx;
}

.answer-en {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 6rpx;
}

.answer-zh {
  display: block;
  font-size: 24rpx;
  color: #475569;
}

.bottom-actions {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background: #ffffff;
  border-top: 2rpx solid #e2e8f0;
  padding: 20rpx 28rpx 32rpx;
  display: flex;
  gap: 18rpx;
}

.sec-btn {
  flex: 1;
  background: #f1f5f9;
  color: #334155;
  border-radius: 18rpx;
  font-size: 28rpx;
  font-weight: 600;
  line-height: 84rpx;
}

.pri-btn {
  flex: 2;
  background: #2563eb;
  color: #ffffff;
  border-radius: 18rpx;
  font-size: 28rpx;
  font-weight: 700;
  line-height: 84rpx;
}
</style>
