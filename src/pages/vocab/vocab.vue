<template>
  <view class="vocab-page">
    <!-- Top Summary Card -->
    <view class="summary-card">
      <view class="sum-item">
        <text class="sum-val">{{ vocabList.length }}</text>
        <text class="sum-label">累计生词</text>
      </view>
      <view class="sum-item">
        <text class="sum-val due">{{ dueList.length }}</text>
        <text class="sum-label">待复习</text>
      </view>
      <view class="sum-item">
        <text class="sum-val mastered">{{ masteredCount }}</text>
        <text class="sum-label">已掌握</text>
      </view>
    </view>

    <!-- View Mode Switch -->
    <view class="tab-bar">
      <view
        class="tab-item"
        :class="{ active: activeTab === 'list' }"
        @tap="activeTab = 'list'"
      >
        <text>📚 词库列表</text>
      </view>
      <view
        class="tab-item"
        :class="{ active: activeTab === 'review' }"
        @tap="startReview"
      >
        <text>🧠 闪卡复习 ({{ dueList.length }})</text>
      </view>
    </view>

    <!-- Empty State -->
    <view v-if="vocabList.length === 0" class="empty-box">
      <text class="empty-emoji">📝</text>
      <text class="empty-title">生词本还是空的</text>
      <text class="empty-desc">
        在「精听播放器」点击任意英文单词，或在「听写练习」点击错词，就能一键收集到这里。
      </text>
    </view>

    <!-- List View -->
    <view v-else-if="activeTab === 'list'" class="list-view">
      <input
        v-model="keyword"
        class="search-input"
        placeholder="搜索生词或中文释义..."
      />

      <view class="vocab-list">
        <view v-for="item in filteredList" :key="item.word" class="vocab-card">
          <view class="vocab-head">
            <view class="word-left" @tap="speakWord(item.word)">
              <text class="word-text">{{ item.word }}</text>
              <text v-if="item.phonetic" class="word-phonetic">{{ item.phonetic }}</text>
              <text class="speak-icon">🔊</text>
            </view>
            <view class="word-right">
              <text class="mastery-tag" :class="'m-' + item.mastery">
                {{ masteryLabel(item.mastery) }}
              </text>
              <text class="del-btn" @tap="handleRemove(item.word)">删除</text>
            </view>
          </view>

          <view class="meaning-row">
            <text class="pos-tag">{{ item.pos }}</text>
            <text class="meaning-text">{{ item.meaning }}</text>
          </view>

          <view class="example-box" @tap="speakText(item.exampleEn)">
            <text class="ex-en">🎧 {{ item.exampleEn }}</text>
            <text class="ex-zh">{{ item.exampleZh }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- Flashcard Review View -->
    <view v-else class="review-view">
      <view v-if="!currentReviewCard" class="done-card">
        <text class="done-emoji">🎉</text>
        <text class="done-title">本轮复习全部完成！</text>
        <text class="done-desc">所有待复习生词已按记忆曲线安排好下次复习时间。</text>
        <button class="restart-btn" @tap="reviewAllAnyway">再把全部生词过一遍</button>
      </view>

      <view v-else class="flashcard">
        <view class="flash-top">
          <text class="flash-progress">剩余 {{ reviewQueue.length }} 词</text>
          <view class="flash-audio-btn" @tap="speakWord(currentReviewCard.word)">
            <text>🔊 听发音</text>
          </view>
        </view>

        <view class="flash-center" @tap="revealed = true">
          <text class="flash-word">{{ currentReviewCard.word }}</text>
          <text v-if="currentReviewCard.phonetic" class="flash-phonetic">
            {{ currentReviewCard.phonetic }}
          </text>

          <view v-if="!revealed" class="reveal-tip">
            <text>点击卡片查看释义与原句</text>
          </view>

          <view v-else class="reveal-content">
            <text class="flash-meaning">
              {{ currentReviewCard.pos }} {{ currentReviewCard.meaning }}
            </text>
            <view class="flash-ex" @tap.stop="speakText(currentReviewCard.exampleEn)">
              <text class="flash-ex-en">🔊 {{ currentReviewCard.exampleEn }}</text>
              <text class="flash-ex-zh">{{ currentReviewCard.exampleZh }}</text>
            </view>
          </view>
        </view>

        <view v-if="revealed" class="rate-row">
          <view class="rate-btn again" @tap="rateCard('again')">
            <text class="rate-main">不认识</text>
            <text class="rate-sub">10分钟后</text>
          </view>
          <view class="rate-btn hard" @tap="rateCard('hard')">
            <text class="rate-main">模糊</text>
            <text class="rate-sub">12小时后</text>
          </view>
          <view class="rate-btn good" @tap="rateCard('good')">
            <text class="rate-main">已记住</text>
            <text class="rate-sub">延长间隔</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import type { VocabItem } from '../../types';
import { getVocabList, markVocabReview, removeVocabItem } from '../../services/storage';
import { speakText, speakWord } from '../../services/speech';

const vocabList = ref<VocabItem[]>([]);
const activeTab = ref<'list' | 'review'>('list');
const keyword = ref('');
const reviewQueue = ref<VocabItem[]>([]);
const revealed = ref(false);

function loadVocab() {
  vocabList.value = getVocabList();
}

onShow(() => {
  loadVocab();
});

const dueList = computed(() => {
  const now = Date.now();
  return vocabList.value.filter((v) => v.nextReviewAt <= now || v.mastery < 3);
});

const masteredCount = computed(() => vocabList.value.filter((v) => v.mastery >= 3).length);

const filteredList = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  if (!q) return vocabList.value;
  return vocabList.value.filter(
    (v) => v.word.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
  );
});

const currentReviewCard = computed(() => reviewQueue.value[0] || null);

function masteryLabel(level: number): string {
  if (level >= 3) return '已掌握';
  if (level === 2) return '较熟悉';
  if (level === 1) return '学习中';
  return '新词';
}

function handleRemove(word: string) {
  vocabList.value = removeVocabItem(word);
  uni.showToast({ title: '已删除', icon: 'none' });
}

function startReview() {
  activeTab.value = 'review';
  reviewQueue.value = [...dueList.value];
  revealed.value = false;
  if (reviewQueue.value[0]) {
    speakWord(reviewQueue.value[0].word);
  }
}

function reviewAllAnyway() {
  reviewQueue.value = [...vocabList.value];
  revealed.value = false;
  if (reviewQueue.value[0]) {
    speakWord(reviewQueue.value[0].word);
  }
}

function rateCard(rating: 'again' | 'hard' | 'good') {
  const card = currentReviewCard.value;
  if (!card) return;
  vocabList.value = markVocabReview(card.word, rating);
  reviewQueue.value.shift();
  if (rating === 'again') {
    reviewQueue.value.push(card);
  }
  revealed.value = false;
  if (reviewQueue.value[0]) {
    speakWord(reviewQueue.value[0].word);
  }
}
</script>

<style scoped>
.vocab-page {
  padding: 24rpx 28rpx 48rpx;
}

.summary-card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 28rpx 16rpx;
  display: flex;
  justify-content: space-around;
  margin-bottom: 22rpx;
  box-shadow: 0 4rpx 16rpx rgba(15, 23, 42, 0.04);
}

.sum-item {
  text-align: center;
}

.sum-val {
  display: block;
  font-size: 40rpx;
  font-weight: 800;
  color: #0f172a;
}

.sum-val.due {
  color: #2563eb;
}

.sum-val.mastered {
  color: #16a34a;
}

.sum-label {
  display: block;
  font-size: 22rpx;
  color: #64748b;
  margin-top: 4rpx;
}

.tab-bar {
  display: flex;
  background: #e2e8f0;
  padding: 6rpx;
  border-radius: 18rpx;
  margin-bottom: 24rpx;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 14rpx 0;
  border-radius: 14rpx;
  font-size: 26rpx;
  font-weight: 600;
  color: #475569;
}

.tab-item.active {
  background: #ffffff;
  color: #2563eb;
}

.empty-box,
.done-card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 72rpx 40rpx;
  text-align: center;
}

.empty-emoji,
.done-emoji {
  display: block;
  font-size: 72rpx;
  margin-bottom: 16rpx;
}

.empty-title,
.done-title {
  display: block;
  font-size: 32rpx;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12rpx;
}

.empty-desc,
.done-desc {
  display: block;
  font-size: 26rpx;
  color: #64748b;
  line-height: 1.6;
}

.restart-btn {
  margin-top: 28rpx;
  display: inline-block;
  background: #2563eb;
  color: #ffffff;
  font-size: 26rpx;
  padding: 16rpx 36rpx;
  border-radius: 999rpx;
  line-height: 1.4;
}

.search-input {
  background: #ffffff;
  border-radius: 18rpx;
  padding: 18rpx 24rpx;
  font-size: 26rpx;
  margin-bottom: 20rpx;
  border: 2rpx solid #e2e8f0;
}

.vocab-list {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
}

.vocab-card {
  background: #ffffff;
  border-radius: 22rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 14rpx rgba(15, 23, 42, 0.04);
}

.vocab-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
}

.word-left {
  display: flex;
  align-items: baseline;
  gap: 12rpx;
}

.word-text {
  font-size: 34rpx;
  font-weight: 800;
  color: #0f172a;
}

.word-phonetic {
  font-size: 24rpx;
  color: #64748b;
}

.speak-icon {
  font-size: 26rpx;
}

.word-right {
  display: flex;
  align-items: center;
  gap: 14rpx;
}

.mastery-tag {
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  font-weight: 600;
}

.mastery-tag.m-0 {
  background: #eff6ff;
  color: #2563eb;
}
.mastery-tag.m-1 {
  background: #fef3c7;
  color: #b45309;
}
.mastery-tag.m-2 {
  background: #ede9fe;
  color: #6d28d9;
}
.mastery-tag.m-3 {
  background: #dcfce7;
  color: #15803d;
}

.del-btn {
  font-size: 22rpx;
  color: #94a3b8;
}

.meaning-row {
  display: flex;
  align-items: baseline;
  gap: 10rpx;
  margin-bottom: 16rpx;
}

.pos-tag {
  font-size: 22rpx;
  color: #2563eb;
  font-weight: 700;
}

.meaning-text {
  font-size: 28rpx;
  color: #1e293b;
}

.example-box {
  background: #f8fafc;
  border-radius: 14rpx;
  padding: 16rpx;
}

.ex-en {
  display: block;
  font-size: 24rpx;
  color: #334155;
  margin-bottom: 4rpx;
}

.ex-zh {
  display: block;
  font-size: 22rpx;
  color: #64748b;
}

/* Flashcard */
.flashcard {
  background: #ffffff;
  border-radius: 28rpx;
  padding: 32rpx;
  box-shadow: 0 10rpx 28rpx rgba(15, 23, 42, 0.06);
}

.flash-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40rpx;
}

.flash-progress {
  font-size: 24rpx;
  color: #64748b;
}

.flash-audio-btn {
  background: #eff6ff;
  color: #2563eb;
  padding: 10rpx 22rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 600;
}

.flash-center {
  text-align: center;
  padding: 32rpx 12rpx 48rpx;
}

.flash-word {
  display: block;
  font-size: 56rpx;
  font-weight: 800;
  color: #0f172a;
}

.flash-phonetic {
  display: block;
  font-size: 28rpx;
  color: #64748b;
  margin-top: 8rpx;
}

.reveal-tip {
  margin-top: 48rpx;
  padding: 20rpx;
  background: #f8fafc;
  border-radius: 16rpx;
  color: #64748b;
  font-size: 26rpx;
}

.reveal-content {
  margin-top: 36rpx;
  text-align: left;
}

.flash-meaning {
  display: block;
  font-size: 32rpx;
  font-weight: 700;
  color: #1e293b;
  text-align: center;
  margin-bottom: 24rpx;
}

.flash-ex {
  background: #f8fafc;
  border-radius: 16rpx;
  padding: 20rpx;
}

.flash-ex-en {
  display: block;
  font-size: 26rpx;
  color: #0f172a;
  margin-bottom: 6rpx;
}

.flash-ex-zh {
  display: block;
  font-size: 24rpx;
  color: #64748b;
}

.rate-row {
  display: flex;
  gap: 14rpx;
}

.rate-btn {
  flex: 1;
  text-align: center;
  padding: 18rpx 8rpx;
  border-radius: 18rpx;
}

.rate-btn.again {
  background: #fef2f2;
  color: #dc2626;
}

.rate-btn.hard {
  background: #fef3c7;
  color: #b45309;
}

.rate-btn.good {
  background: #dcfce7;
  color: #15803d;
}

.rate-main {
  display: block;
  font-size: 28rpx;
  font-weight: 700;
}

.rate-sub {
  display: block;
  font-size: 20rpx;
  opacity: 0.85;
  margin-top: 4rpx;
}
</style>
