<template>
  <view class="page">
    <!-- Hero Dashboard Card -->
    <view class="hero-card">
      <view class="hero-top">
        <view>
          <text class="hero-brand">Lychee 语听 · 六级 / 考研 / TED</text>
          <text class="hero-slogan">不看屏幕也能一遍听懂 · 五步双语意群拆解</text>
        </view>
        <view class="streak-pill">
          <text class="streak-num">🔥 打卡 {{ stats.streakDays }} 天</text>
        </view>
      </view>
      <view class="stats-row">
        <view class="stat-box">
          <text class="stat-val">{{ stats.totalSentencesListened }}</text>
          <text class="stat-label">已精听句数</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-box">
          <text class="stat-val">{{ stats.totalDictationsCompleted }}</text>
          <text class="stat-label">完成听写</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-box" @tap="goVocab">
          <text class="stat-val">{{ vocabCount }}</text>
          <text class="stat-label">生词本</text>
        </view>
      </view>
    </view>

    <!-- Track Filter Pills -->
    <scroll-view scroll-x class="filter-scroll" :show-scrollbar="false">
      <view class="filter-row">
        <view
          v-for="tab in filterTabs"
          :key="tab.value"
          class="filter-pill"
          :class="{ active: activeFilter === tab.value }"
          @tap="activeFilter = tab.value"
        >
          <text>{{ tab.label }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- Lesson List -->
    <view class="section-header">
      <text class="section-title">精听专题课程（{{ filteredLessons.length }}）</text>
      <view class="import-entry" @tap="goImport">
        <text>📥 导入课程包</text>
      </view>
    </view>

    <view v-if="filteredLessons.length === 0" class="empty-card">
      <text class="empty-emoji">🎧</text>
      <text class="empty-text">当前专区下还没有课程</text>
      <button class="empty-btn" @tap="goAiWorkshop">去 AI 工坊一键生成</button>
    </view>

    <view v-else class="lesson-grid">
      <view
        v-for="lesson in filteredLessons"
        :key="lesson.id"
        class="lesson-card"
        @tap="openPlayer(lesson.id)"
      >
        <view class="lesson-cover" :style="{ background: lesson.themeGradient }">
          <text class="cover-emoji">{{ lesson.coverEmoji }}</text>
        </view>

        <view class="lesson-body">
          <view class="lesson-meta">
            <text
              class="level-badge"
              :style="{ color: lesson.accentColor, backgroundColor: lesson.accentColor + '18' }"
            >
              {{ lesson.level }}
            </text>
            <text class="source-tag">{{ lesson.sourceTag }}</text>
          </view>

          <text class="lesson-title">{{ lesson.title }}</text>
          <text class="lesson-subtitle">{{ lesson.subtitle }}</text>

          <view class="lesson-actions">
            <view class="action-btn primary" @tap.stop="openPlayer(lesson.id)">
              <text>🎧 五步一遍听懂</text>
            </view>
            <view class="action-btn secondary" @tap.stop="openDictation(lesson.id)">
              <text>✍️ 听写填空</text>
            </view>
            <view
              v-if="lesson.isCustom"
              class="action-btn danger"
              @tap.stop="handleDeleteCustom(lesson.id)"
            >
              <text>删除</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import type { Lesson, StudyStats } from '../../types';
import {
  deleteCustomLesson,
  getAllLessons,
  getStudyStats,
  getVocabList
} from '../../services/storage';

const lessons = ref<Lesson[]>([]);
const vocabCount = ref(0);
const stats = ref<StudyStats>({
  totalSentencesListened: 0,
  totalDictationsCompleted: 0,
  lastStudyDate: '',
  streakDays: 1
});

const activeFilter = ref<string>('ALL');

const filterTabs = [
  { label: '全部专题', value: 'ALL' },
  { label: '英语六级 CET-6', value: 'CET6' },
  { label: '考研英语', value: 'KAOYAN' },
  { label: 'TED 演讲拓展', value: 'TED' },
  { label: '✨ AI 定制', value: 'AI' }
];

function refreshData() {
  lessons.value = getAllLessons();
  vocabCount.value = getVocabList().length;
  stats.value = getStudyStats();
}

onShow(() => {
  refreshData();
});

const filteredLessons = computed(() => {
  if (activeFilter.value === 'ALL') return lessons.value;
  if (activeFilter.value === 'AI') return lessons.value.filter((l) => l.isCustom);
  return lessons.value.filter((l) => l.track === activeFilter.value);
});

function openPlayer(id: string) {
  uni.navigateTo({ url: `/pages/player/player?id=${encodeURIComponent(id)}` });
}

function openDictation(id: string) {
  uni.navigateTo({ url: `/pages/dictation/dictation?id=${encodeURIComponent(id)}` });
}

function goVocab() {
  uni.switchTab({ url: '/pages/vocab/vocab' });
}

function goAiWorkshop() {
  uni.switchTab({ url: '/pages/ai/ai' });
}

function goImport() {
  uni.switchTab({ url: '/pages/settings/settings' });
}

function handleDeleteCustom(id: string) {
  uni.showModal({
    title: '删除自定义课程',
    content: '确定要删除这篇 AI 生成的听力课程吗？',
    success: (res) => {
      if (res.confirm) {
        deleteCustomLesson(id);
        refreshData();
      }
    }
  });
}
</script>

<style scoped>
.page {
  padding: 24rpx 28rpx 48rpx;
  background: #fbf9f5;
  min-height: 100vh;
}

.hero-card {
  background: linear-gradient(135deg, #14532d 0%, #15803d 55%, #047857 100%);
  border-radius: 28rpx;
  padding: 32rpx;
  color: #ffffff;
  box-shadow: 0 12rpx 32rpx rgba(21, 128, 61, 0.22);
  margin-bottom: 28rpx;
}

.hero-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24rpx;
}

.hero-brand {
  display: block;
  font-size: 38rpx;
  font-weight: 800;
}

.hero-slogan {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.88);
  margin-top: 6rpx;
}

.streak-pill {
  background: rgba(255, 255, 255, 0.2);
  padding: 8rpx 20rpx;
  border-radius: 999rpx;
}

.streak-num {
  font-size: 24rpx;
  font-weight: 600;
}

.stats-row {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.14);
  border-radius: 20rpx;
  padding: 20rpx 12rpx;
}

.stat-box {
  flex: 1;
  text-align: center;
}

.stat-val {
  display: block;
  font-size: 36rpx;
  font-weight: 800;
}

.stat-label {
  display: block;
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 4rpx;
}

.stat-divider {
  width: 2rpx;
  height: 44rpx;
  background: rgba(255, 255, 255, 0.25);
}

.filter-scroll {
  white-space: nowrap;
  margin-bottom: 24rpx;
}

.filter-row {
  display: inline-flex;
  gap: 16rpx;
}

.filter-pill {
  padding: 12rpx 26rpx;
  border-radius: 999rpx;
  background: #ffffff;
  color: #4b5563;
  font-size: 26rpx;
  font-weight: 600;
  border: 2rpx solid #e5dfd3;
}

.filter-pill.active {
  background: #15803d;
  color: #ffffff;
  border-color: #15803d;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 800;
  color: #1f2937;
}

.section-count {
  font-size: 24rpx;
  color: #6b7280;
}

.import-entry {
  background: #dcfce7;
  color: #15803d;
  padding: 8rpx 20rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 700;
}

.empty-card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 64rpx 32rpx;
  text-align: center;
}

.empty-emoji {
  display: block;
  font-size: 64rpx;
  margin-bottom: 16rpx;
}

.empty-text {
  display: block;
  font-size: 28rpx;
  color: #6b7280;
  margin-bottom: 28rpx;
}

.empty-btn {
  display: inline-block;
  background: #15803d;
  color: #ffffff;
  font-size: 26rpx;
  padding: 16rpx 36rpx;
  border-radius: 999rpx;
  line-height: 1.4;
}

.lesson-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 22rpx;
}

@media (min-width: 720px) {
  .lesson-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.lesson-card {
  display: flex;
  gap: 22rpx;
  background: #ffffff;
  border: 2rpx solid #efe9df;
  border-radius: 24rpx;
  padding: 24rpx;
  box-shadow: 0 6rpx 18rpx rgba(15, 23, 42, 0.04);
}

.lesson-cover {
  width: 112rpx;
  height: 112rpx;
  border-radius: 22rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cover-emoji {
  font-size: 52rpx;
}

.lesson-body {
  flex: 1;
  min-width: 0;
}

.lesson-meta {
  display: flex;
  align-items: center;
  gap: 10rpx;
  margin-bottom: 8rpx;
  flex-wrap: wrap;
}

.level-badge {
  font-size: 22rpx;
  font-weight: 800;
  padding: 4rpx 14rpx;
  border-radius: 8rpx;
}

.source-tag {
  font-size: 22rpx;
  color: #6b7280;
}

.lesson-title {
  display: block;
  font-size: 30rpx;
  font-weight: 800;
  color: #111827;
  margin-bottom: 6rpx;
}

.lesson-subtitle {
  display: block;
  font-size: 24rpx;
  color: #6b7280;
  margin-bottom: 18rpx;
}

.lesson-actions {
  display: flex;
  gap: 14rpx;
  flex-wrap: wrap;
}

.action-btn {
  padding: 10rpx 22rpx;
  border-radius: 14rpx;
  font-size: 24rpx;
  font-weight: 700;
}

.action-btn.primary {
  background: #dcfce7;
  color: #15803d;
}

.action-btn.secondary {
  background: #eff6ff;
  color: #2563eb;
}

.action-btn.danger {
  background: #fef2f2;
  color: #dc2626;
}
</style>
