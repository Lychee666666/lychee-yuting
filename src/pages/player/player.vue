<template>
  <view class="kuaiting-page" v-if="lesson && currentSentence">
    <!-- Main Responsive Split Container (Left Poster on Tablet, Top Banner on Mobile) -->
    <view class="split-body">
      <!-- Left Scenic / Atmosphere Panel -->
      <view class="left-panel" :style="{ background: lesson.themeGradient }">
        <view class="left-overlay">
          <view class="brand-row">
            <view class="brand-badge">
              <text class="brand-mark">快听模式</text>
            </view>
            <text class="level-pill">{{ lesson.level }}</text>
          </view>

          <view class="poster-center">
            <text class="poster-emoji">{{ lesson.coverEmoji }}</text>
            <text class="poster-source">{{ lesson.sourceTag }}</text>
            <text class="poster-title">{{ lesson.title }}</text>
            <text class="poster-progress">
              第 {{ currentIndex + 1 }} / {{ lesson.sentences.length }} 句
            </text>
          </view>

          <!-- Current 5-Step Indicator -->
          <view class="step-pill-box">
            <text class="step-pill-label">当前阶段</text>
            <text class="step-pill-val">{{ currentStepLabel }}</text>
          </view>
        </view>
      </view>

      <!-- Right Warm-Paper Reading Canvas -->
      <view class="right-panel">
        <!-- Top Toolbar -->
        <view class="canvas-topbar">
          <text class="canvas-source">{{ lesson.sourceTag }}</text>
          <view class="topbar-actions">
            <view
              class="top-chip"
              :class="{ active: playMode === 'kuaiting' }"
              @tap="switchPlayMode('kuaiting')"
            >
              <text>五步一遍听懂</text>
            </view>
            <view
              class="top-chip"
              :class="{ active: playMode === 'english' }"
              @tap="switchPlayMode('english')"
            >
              <text>纯英磨耳朵</text>
            </view>
            <view
              class="top-chip"
              :class="{ active: blindScreen }"
              @tap="blindScreen = !blindScreen"
            >
              <text>{{ blindScreen ? '👁 显示文稿' : '🙈 不看屏幕' }}</text>
            </view>
          </view>
        </view>

        <!-- Blind Screen Mode -->
        <view v-if="blindScreen" class="blind-stage" @tap="blindScreen = false">
          <text class="blind-icon">🎧</text>
          <text class="blind-heading">不看屏幕 · 直接收听</text>
          <text class="blind-sub">
            第 {{ currentIndex + 1 }} 句 · {{ currentStepLabel }}
          </text>
          <text class="blind-tip">中英双语自动拆解播报，闭眼也能一遍听懂（轻触此处恢复文稿）</text>
        </view>

        <!-- Warm Paper Script Area (1:1 Kuaiting Style) -->
        <scroll-view v-else scroll-y class="script-scroll">
          <view class="script-inner">
            <!-- Sentence Number Header -->
            <view class="s-title-row">
              <text class="s-num" :class="{ green: activeStage === 'en1' }">
                [第{{ currentIndex + 1 }}句]
              </text>
              <text class="s-jump-tip">点击英文单词可查词收藏</text>
            </view>

            <!-- Step 1: English Original -->
            <view class="script-block" @tap="jumpToStep('en1')">
              <text class="block-tag" :class="{ green: activeStage === 'en1' }">[英文]：</text>
              <view class="en-inline">
                <text
                  v-for="(token, tIdx) in tokenize(currentSentence.en)"
                  :key="tIdx"
                  class="en-word"
                  :class="{ green: activeStage === 'en1', clickable: isEnglishWord(token) }"
                  @tap.stop="handleWordTap(token)"
                >
                  {{ token }}
                </text>
              </view>
            </view>

            <!-- Step 2: Chinese Translation -->
            <view
              v-if="playMode === 'kuaiting'"
              class="script-block"
              @tap="jumpToStep('zh')"
            >
              <text class="block-tag" :class="{ green: activeStage === 'zh' }">[翻译]：</text>
              <text class="zh-body" :class="{ green: activeStage === 'zh' }">
                {{ currentSentence.zh }}
              </text>
            </view>

            <!-- Step 3: Chunk-by-Chunk Breakdown -->
            <view v-if="playMode === 'kuaiting'" class="script-block">
              <text class="block-tag center-tag" :class="{ green: activeStage === 'chunk' }">
                [讲解]：
              </text>
              <view class="chunk-list">
                <view
                  v-for="(c, cIdx) in currentSentence.chunks"
                  :key="cIdx"
                  class="chunk-row"
                  @tap="jumpToChunk(cIdx)"
                >
                  <text
                    class="chunk-en"
                    :class="{
                      green: activeStage === 'chunk' && activeChunkIndex === cIdx && activeChunkPart === 'en'
                    }"
                  >
                    "{{ c.en }}"：
                  </text>
                  <text
                    class="chunk-zh"
                    :class="{
                      green: activeStage === 'chunk' && activeChunkIndex === cIdx && activeChunkPart === 'zh'
                    }"
                  >
                    {{ c.zh }}，{{ c.breakdown }}
                  </text>
                </view>
              </view>
            </view>

            <!-- Step 4: English Repeat 1 -->
            <view
              v-if="playMode === 'kuaiting'"
              class="script-block"
              @tap="jumpToStep('repeat1')"
            >
              <text class="block-tag" :class="{ green: activeStage === 'repeat1' }">
                [英文重复]：
              </text>
              <text class="en-repeat-body" :class="{ green: activeStage === 'repeat1' }">
                {{ currentSentence.en }}
              </text>
            </view>

            <!-- Step 5: English Repeat 2 -->
            <view
              v-if="playMode === 'kuaiting'"
              class="script-block"
              @tap="jumpToStep('repeat2')"
            >
              <text class="block-tag" :class="{ green: activeStage === 'repeat2' }">
                [英文再次重复]：
              </text>
              <text class="en-repeat-body" :class="{ green: activeStage === 'repeat2' }">
                {{ currentSentence.en }}
              </text>
            </view>

            <!-- Exam & Linking Tips Card -->
            <view class="exam-tip-card">
              <text class="exam-tip-title">🎯 考点与发音提示</text>
              <text class="exam-tip-line">• {{ currentSentence.grammarNote }}</text>
              <text class="exam-tip-line">• 连读/弱读：{{ currentSentence.linkingTip }}</text>
            </view>

            <!-- Quick Sentence Selector Strip -->
            <view class="sentence-nav-strip">
              <text class="strip-label">快速跳句：</text>
              <view class="strip-nums">
                <view
                  v-for="(s, idx) in lesson.sentences"
                  :key="s.id"
                  class="strip-num"
                  :class="{ active: idx === currentIndex }"
                  @tap="selectSentence(idx)"
                >
                  <text>{{ idx + 1 }}</text>
                </view>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>

    <!-- Bottom Playback Control Dock -->
    <view class="control-dock">
      <view class="dock-left-tools">
        <view class="tool-pill" @tap="cycleRate">
          <text>倍速 {{ playbackRate }}x</text>
        </view>
        <view class="tool-pill" :class="{ active: loopSingle }" @tap="loopSingle = !loopSingle">
          <text>{{ loopSingle ? '🔂 单句循环' : '➡️ 自动连播' }}</text>
        </view>
        <view class="tool-pill accent" @tap="goDictation">
          <text>✍️ 本篇听写</text>
        </view>
      </view>

      <view class="dock-transport">
        <view class="trans-btn" @tap="prevSentence">
          <text>⏮ 上一句</text>
        </view>
        <view class="play-btn" @tap="togglePlay">
          <text>{{ isPlaying ? '⏸ 暂停播报' : '▶ 开始一遍听懂' }}</text>
        </view>
        <view class="trans-btn" @tap="nextSentence">
          <text>下一句 ⏭</text>
        </view>
      </view>
    </view>

    <!-- Dictionary Lookup Bottom Sheet -->
    <view v-if="selectedWord" class="modal-mask" @tap="selectedWord = null">
      <view class="dict-sheet" @tap.stop>
        <view class="dict-head">
          <view>
            <text class="dict-word">{{ selectedWord.word }}</text>
            <text v-if="selectedWord.phonetic" class="dict-phonetic">
              {{ selectedWord.phonetic }}
            </text>
          </view>
          <view class="dict-speak-btn" @tap="speakWord(selectedWord.word)">
            <text>🔊 发音</text>
          </view>
        </view>

        <view class="dict-meaning-row">
          <text class="dict-pos">{{ selectedWord.pos }}</text>
          <text class="dict-meaning">{{ selectedWord.meaning }}</text>
        </view>

        <view class="dict-example">
          <text class="dict-ex-en">{{ currentSentence.en }}</text>
          <text class="dict-ex-zh">{{ currentSentence.zh }}</text>
        </view>

        <button class="dict-save-btn" :class="{ saved: isSelectedSaved }" @tap="toggleSaveWord">
          {{ isSelectedSaved ? '✓ 已在生词本中（点击移除）' : '＋ 加入生词本' }}
        </button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { onLoad, onUnload } from '@dcloudio/uni-app';
import type { Lesson, Sentence, WordEntry } from '../../types';
import { cleanWord, lookupWord } from '../../data/dictionary';
import {
  addVocabItem,
  getLessonById,
  isWordSaved,
  recordSentenceListened,
  removeVocabItem
} from '../../services/storage';
import { speakText, speakWord, stopSpeech } from '../../services/speech';

interface QueueStep {
  stage: 'en1' | 'zh' | 'chunk' | 'repeat1' | 'repeat2';
  chunkIndex?: number;
  chunkPart?: 'en' | 'zh';
  lang: 'en' | 'zh';
  text: string;
}

const lesson = ref<Lesson | null>(null);
const currentIndex = ref(0);
const isPlaying = ref(false);
const playbackRate = ref(1.0);
const playMode = ref<'kuaiting' | 'english'>('kuaiting');
const blindScreen = ref(false);
const loopSingle = ref(false);

const activeStage = ref<'en1' | 'zh' | 'chunk' | 'repeat1' | 'repeat2'>('en1');
const activeChunkIndex = ref(-1);
const activeChunkPart = ref<'en' | 'zh'>('en');

const selectedWord = ref<WordEntry | null>(null);
const isSelectedSaved = ref(false);

const rates = [0.8, 1.0, 1.2, 1.4];
let sessionToken = 0;

const currentSentence = computed<Sentence | null>(() => {
  if (!lesson.value) return null;
  return lesson.value.sentences[currentIndex.value] || null;
});

const currentStepLabel = computed(() => {
  if (playMode.value === 'english') return '纯英磨耳朵';
  if (activeStage.value === 'en1') return '1/5 · 听英文原句';
  if (activeStage.value === 'zh') return '2/5 · 听中文翻译';
  if (activeStage.value === 'chunk') {
    return `3/5 · 意群精讲 (${activeChunkIndex.value + 1}/${currentSentence.value?.chunks.length || 1})`;
  }
  if (activeStage.value === 'repeat1') return '4/5 · 英文重复巩固';
  return '5/5 · 英文再次重复';
});

onLoad((query) => {
  const id = query?.id ? decodeURIComponent(String(query.id)) : '';
  const found = getLessonById(id);
  if (found) {
    lesson.value = found;
    uni.setNavigationBarTitle({ title: found.sourceTag });
  } else {
    uni.showToast({ title: '未找到课程', icon: 'none' });
  }
});

onUnload(() => {
  stopAll();
});

function stopAll() {
  sessionToken += 1;
  isPlaying.value = false;
  stopSpeech();
}

function tokenize(text: string): string[] {
  return text.split(/(\s+)/);
}

function isEnglishWord(token: string): boolean {
  return /[a-zA-Z]/.test(token);
}

/**
 * 构建单句「快听五步法」完整语音队列：
 * 1. 中文引导「第N句，英文」-> 英文原句
 * 2. 中文「翻译，...」
 * 3. 中文「讲解」-> 逐意群（英文意群 -> 中文含义+熟词僻义拆解）
 * 4. 中文「英文重复」-> 英文原句
 * 5. 中文「英文再次重复」-> 英文原句
 */
function buildSentenceQueue(sentence: Sentence, index: number): QueueStep[] {
  if (playMode.value === 'english') {
    return [{ stage: 'en1', lang: 'en', text: sentence.en }];
  }

  const steps: QueueStep[] = [
    { stage: 'en1', lang: 'zh', text: `第${index + 1}句，英文` },
    { stage: 'en1', lang: 'en', text: sentence.en },
    { stage: 'zh', lang: 'zh', text: `翻译。${sentence.zh}` },
    { stage: 'chunk', chunkIndex: 0, chunkPart: 'en', lang: 'zh', text: '讲解' }
  ];

  sentence.chunks.forEach((c, cIdx) => {
    steps.push({
      stage: 'chunk',
      chunkIndex: cIdx,
      chunkPart: 'en',
      lang: 'en',
      text: c.en
    });
    steps.push({
      stage: 'chunk',
      chunkIndex: cIdx,
      chunkPart: 'zh',
      lang: 'zh',
      text: `${c.zh}。${c.breakdown}`
    });
  });

  steps.push(
    { stage: 'repeat1', lang: 'zh', text: '英文重复' },
    { stage: 'repeat1', lang: 'en', text: sentence.en },
    { stage: 'repeat2', lang: 'zh', text: '英文再次重复' },
    { stage: 'repeat2', lang: 'en', text: sentence.en }
  );

  return steps;
}

function runQueue(queue: QueueStep[], stepIdx: number, token: number) {
  if (token !== sessionToken || !isPlaying.value || !lesson.value) return;

  if (stepIdx >= queue.length) {
    recordSentenceListened();
    if (loopSingle.value) {
      playSentenceFrom(currentIndex.value, 0);
      return;
    }
    if (currentIndex.value + 1 < lesson.value.sentences.length) {
      currentIndex.value += 1;
      playSentenceFrom(currentIndex.value, 0);
    } else {
      isPlaying.value = false;
      speakText('您听完啦，真棒！', { lang: 'zh', rate: 1.0 });
      uni.showToast({ title: '本篇听完啦，真棒！🎉', icon: 'none' });
    }
    return;
  }

  const step = queue[stepIdx];
  activeStage.value = step.stage;
  activeChunkIndex.value = step.chunkIndex ?? -1;
  activeChunkPart.value = step.chunkPart ?? 'en';

  const sentence = lesson.value.sentences[currentIndex.value];
  const useOfficialAudio =
    Boolean(lesson.value.audioUrl) &&
    step.lang === 'en' &&
    (step.stage === 'en1' || step.stage === 'repeat1' || step.stage === 'repeat2');

  speakText(step.text, {
    lang: step.lang,
    rate: playbackRate.value,
    audioUrl: useOfficialAudio ? lesson.value.audioUrl : undefined,
    startSec: useOfficialAudio ? sentence?.startSec : undefined,
    endSec: useOfficialAudio ? sentence?.endSec : undefined,
    onEnd: () => {
      if (token !== sessionToken || !isPlaying.value) return;
      setTimeout(() => {
        runQueue(queue, stepIdx + 1, token);
      }, 180);
    }
  });
}

function playSentenceFrom(sentenceIdx: number, startStepIdx = 0) {
  if (!lesson.value) return;
  const target = lesson.value.sentences[sentenceIdx];
  if (!target) return;

  sessionToken += 1;
  const myToken = sessionToken;
  currentIndex.value = sentenceIdx;
  isPlaying.value = true;

  const queue = buildSentenceQueue(target, sentenceIdx);
  runQueue(queue, startStepIdx, myToken);
}

function togglePlay() {
  if (isPlaying.value) {
    stopAll();
  } else {
    playSentenceFrom(currentIndex.value, 0);
  }
}

function selectSentence(idx: number) {
  playSentenceFrom(idx, 0);
}

function prevSentence() {
  if (currentIndex.value > 0) {
    playSentenceFrom(currentIndex.value - 1, 0);
  }
}

function nextSentence() {
  if (lesson.value && currentIndex.value < lesson.value.sentences.length - 1) {
    playSentenceFrom(currentIndex.value + 1, 0);
  }
}

function switchPlayMode(mode: 'kuaiting' | 'english') {
  playMode.value = mode;
  if (isPlaying.value) {
    playSentenceFrom(currentIndex.value, 0);
  }
}

function cycleRate() {
  const idx = rates.indexOf(playbackRate.value);
  playbackRate.value = rates[(idx + 1) % rates.length];
  uni.showToast({ title: `语速已切换为 ${playbackRate.value}x`, icon: 'none' });
}

function jumpToStep(stage: 'en1' | 'zh' | 'repeat1' | 'repeat2') {
  if (!currentSentence.value) return;
  const queue = buildSentenceQueue(currentSentence.value, currentIndex.value);
  const idx = queue.findIndex((s) => s.stage === stage);
  playSentenceFrom(currentIndex.value, idx >= 0 ? idx : 0);
}

function jumpToChunk(chunkIdx: number) {
  if (!currentSentence.value) return;
  const queue = buildSentenceQueue(currentSentence.value, currentIndex.value);
  const idx = queue.findIndex(
    (s) => s.stage === 'chunk' && s.chunkIndex === chunkIdx && s.chunkPart === 'en'
  );
  playSentenceFrom(currentIndex.value, idx >= 0 ? idx : 0);
}

function handleWordTap(token: string) {
  if (!currentSentence.value) return;
  const cleaned = cleanWord(token);
  if (!cleaned) return;
  stopAll();
  const entry = lookupWord(cleaned, currentSentence.value);
  selectedWord.value = entry;
  isSelectedSaved.value = isWordSaved(entry.word);
  speakWord(entry.word);
}

function toggleSaveWord() {
  if (!selectedWord.value || !currentSentence.value || !lesson.value) return;
  if (isSelectedSaved.value) {
    removeVocabItem(selectedWord.value.word);
    isSelectedSaved.value = false;
    uni.showToast({ title: '已移出生词本', icon: 'none' });
  } else {
    addVocabItem({
      word: selectedWord.value.word,
      phonetic: selectedWord.value.phonetic,
      pos: selectedWord.value.pos,
      meaning: selectedWord.value.meaning,
      exampleEn: currentSentence.value.en,
      exampleZh: currentSentence.value.zh,
      lessonId: lesson.value.id,
      lessonTitle: lesson.value.title
    });
    isSelectedSaved.value = true;
    uni.showToast({ title: '已加入生词本', icon: 'success' });
  }
}

function goDictation() {
  if (!lesson.value) return;
  stopAll();
  uni.navigateTo({
    url: `/pages/dictation/dictation?id=${encodeURIComponent(lesson.value.id)}`
  });
}
</script>

<style scoped>
.kuaiting-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #fbf9f5;
  color: #1f2937;
}

.split-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Tablet / Landscape Split Layout (like Kuaiting video!) */
@media (min-width: 720px) {
  .split-body {
    flex-direction: row;
  }
  .left-panel {
    width: 34% !important;
    height: 100% !important;
    flex-shrink: 0;
  }
  .right-panel {
    flex: 1;
    height: 100%;
  }
  .poster-center {
    padding: 40rpx 28rpx !important;
  }
}

.left-panel {
  width: 100%;
  color: #ffffff;
  position: relative;
}

.left-overlay {
  height: 100%;
  background: rgba(15, 23, 42, 0.22);
  padding: 24rpx 28rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.brand-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand-badge {
  background: #facc15;
  color: #1f2937;
  padding: 6rpx 16rpx;
  border-radius: 10rpx;
  font-size: 22rpx;
  font-weight: 800;
}

.level-pill {
  background: rgba(255, 255, 255, 0.22);
  padding: 6rpx 16rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  font-weight: 700;
}

.poster-center {
  text-align: center;
  padding: 14rpx 0;
}

.poster-emoji {
  display: block;
  font-size: 64rpx;
  margin-bottom: 10rpx;
}

.poster-source {
  display: block;
  font-size: 22rpx;
  opacity: 0.9;
  margin-bottom: 6rpx;
}

.poster-title {
  display: block;
  font-size: 32rpx;
  font-weight: 800;
  margin-bottom: 8rpx;
}

.poster-progress {
  display: inline-block;
  font-size: 22rpx;
  background: rgba(0, 0, 0, 0.25);
  padding: 4rpx 18rpx;
  border-radius: 999rpx;
}

.step-pill-box {
  background: rgba(255, 255, 255, 0.16);
  border-radius: 14rpx;
  padding: 12rpx 20rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.step-pill-label {
  font-size: 22rpx;
  opacity: 0.85;
}

.step-pill-val {
  font-size: 24rpx;
  font-weight: 700;
}

/* Right Warm Paper Panel */
.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fbf9f5;
}

.canvas-topbar {
  padding: 18rpx 28rpx;
  border-bottom: 2rpx solid #eee7dc;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12rpx;
  background: #f8f5ef;
}

.canvas-source {
  font-size: 26rpx;
  font-weight: 700;
  color: #374151;
}

.topbar-actions {
  display: flex;
  gap: 10rpx;
  flex-wrap: wrap;
}

.top-chip {
  padding: 8rpx 18rpx;
  border-radius: 999rpx;
  background: #ffffff;
  border: 2rpx solid #e5dfd3;
  color: #4b5563;
  font-size: 22rpx;
  font-weight: 600;
}

.top-chip.active {
  background: #15803d;
  border-color: #15803d;
  color: #ffffff;
}

/* Blind Listening Stage */
.blind-stage {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48rpx;
  text-align: center;
}

.blind-icon {
  font-size: 96rpx;
  margin-bottom: 24rpx;
}

.blind-heading {
  font-size: 40rpx;
  font-weight: 800;
  color: #15803d;
  margin-bottom: 14rpx;
}

.blind-sub {
  font-size: 28rpx;
  color: #374151;
  font-weight: 600;
  margin-bottom: 20rpx;
}

.blind-tip {
  font-size: 24rpx;
  color: #6b7280;
  line-height: 1.6;
}

/* Warm Paper Script */
.script-scroll {
  flex: 1;
  overflow: hidden;
}

.script-inner {
  max-width: 1040rpx;
  margin: 0 auto;
  padding: 28rpx 34rpx 56rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.s-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.s-num {
  font-size: 30rpx;
  font-weight: 800;
  color: #374151;
}

.s-jump-tip {
  font-size: 22rpx;
  color: #9ca3af;
}

.script-block {
  background: #ffffff;
  border: 2rpx solid #efe9df;
  border-radius: 20rpx;
  padding: 24rpx 28rpx;
  line-height: 1.75;
}

.block-tag {
  font-size: 26rpx;
  font-weight: 700;
  color: #6b7280;
  display: block;
  margin-bottom: 8rpx;
}

.center-tag {
  margin-bottom: 14rpx;
}

.en-inline {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 34rpx;
  line-height: 1.7;
  color: #1f2937;
}

.en-word.clickable:active {
  background: #dcfce7;
  border-radius: 6rpx;
}

.zh-body {
  font-size: 30rpx;
  color: #374151;
  line-height: 1.7;
}

.chunk-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.chunk-row {
  padding: 12rpx 16rpx;
  border-radius: 14rpx;
  background: #fbf9f5;
  line-height: 1.65;
}

.chunk-en {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 30rpx;
  font-weight: 700;
  color: #1f2937;
}

.chunk-zh {
  font-size: 28rpx;
  color: #4b5563;
}

.en-repeat-body {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 30rpx;
  color: #374151;
  line-height: 1.7;
}

/* Signature Kuaiting Emerald Highlight */
.green {
  color: #15803d !important;
  font-weight: 700;
}

.exam-tip-card {
  background: #f0fdf4;
  border: 2rpx solid #bbf7d0;
  border-radius: 18rpx;
  padding: 20rpx 24rpx;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.exam-tip-title {
  font-size: 24rpx;
  font-weight: 800;
  color: #166534;
}

.exam-tip-line {
  font-size: 24rpx;
  color: #374151;
  line-height: 1.55;
}

.sentence-nav-strip {
  display: flex;
  align-items: center;
  gap: 14rpx;
  flex-wrap: wrap;
}

.strip-label {
  font-size: 24rpx;
  color: #6b7280;
}

.strip-nums {
  display: flex;
  gap: 12rpx;
  flex-wrap: wrap;
}

.strip-num {
  width: 56rpx;
  height: 56rpx;
  border-radius: 14rpx;
  background: #ffffff;
  border: 2rpx solid #e5dfd3;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  font-weight: 700;
  color: #4b5563;
}

.strip-num.active {
  background: #15803d;
  border-color: #15803d;
  color: #ffffff;
}

/* Bottom Dock */
.control-dock {
  background: #ffffff;
  border-top: 2rpx solid #e5dfd3;
  padding: 16rpx 28rpx 26rpx;
}

.dock-left-tools {
  display: flex;
  gap: 14rpx;
  margin-bottom: 14rpx;
}

.tool-pill {
  flex: 1;
  text-align: center;
  padding: 10rpx 8rpx;
  border-radius: 12rpx;
  background: #f5f2eb;
  color: #374151;
  font-size: 24rpx;
  font-weight: 600;
}

.tool-pill.active {
  background: #dcfce7;
  color: #15803d;
}

.tool-pill.accent {
  background: #eff6ff;
  color: #2563eb;
}

.dock-transport {
  display: flex;
  gap: 16rpx;
}

.trans-btn {
  flex: 1;
  text-align: center;
  padding: 18rpx 10rpx;
  border-radius: 16rpx;
  background: #f8f5ef;
  border: 2rpx solid #e5dfd3;
  font-size: 26rpx;
  font-weight: 600;
  color: #374151;
}

.play-btn {
  flex: 1.8;
  text-align: center;
  padding: 18rpx 14rpx;
  border-radius: 16rpx;
  background: #15803d;
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 700;
  box-shadow: 0 6rpx 18rpx rgba(21, 128, 61, 0.25);
}

/* Dictionary Sheet */
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  align-items: flex-end;
  z-index: 100;
}

.dict-sheet {
  width: 100%;
  background: #ffffff;
  border-radius: 32rpx 32rpx 0 0;
  padding: 36rpx 32rpx 48rpx;
}

.dict-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.dict-word {
  font-size: 40rpx;
  font-weight: 800;
  color: #111827;
  margin-right: 16rpx;
}

.dict-phonetic {
  font-size: 26rpx;
  color: #6b7280;
}

.dict-speak-btn {
  background: #dcfce7;
  color: #15803d;
  padding: 10rpx 24rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 700;
}

.dict-meaning-row {
  display: flex;
  align-items: baseline;
  gap: 12rpx;
  margin-bottom: 20rpx;
}

.dict-pos {
  font-size: 22rpx;
  font-weight: 700;
  color: #15803d;
  background: #dcfce7;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
}

.dict-meaning {
  font-size: 28rpx;
  color: #1f2937;
}

.dict-example {
  background: #fbf9f5;
  border-radius: 14rpx;
  padding: 18rpx;
  margin-bottom: 24rpx;
}

.dict-ex-en {
  display: block;
  font-size: 24rpx;
  color: #1f2937;
  margin-bottom: 6rpx;
}

.dict-ex-zh {
  display: block;
  font-size: 22rpx;
  color: #6b7280;
}

.dict-save-btn {
  width: 100%;
  background: #15803d;
  color: #ffffff;
  border-radius: 16rpx;
  font-size: 28rpx;
  font-weight: 700;
  line-height: 82rpx;
}

.dict-save-btn.saved {
  background: #f3f4f6;
  color: #4b5563;
}
</style>
