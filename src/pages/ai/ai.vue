<template>
  <view class="ai-page">
    <view class="banner-card">
      <view class="banner-head">
        <text class="banner-title">✨ AI 快听拆解工坊</text>
        <text class="mode-badge" :class="{ api: aiConfig.mode === 'api' && aiConfig.apiKey }">
          {{ aiConfig.mode === 'api' && aiConfig.apiKey ? '已接入实时 AI' : '内置演示模式' }}
        </text>
      </view>
      <text class="banner-desc">
        输入任意六级/考研话题，或直接粘贴一段真题/TED 英文原文，一键拆成「英文 → 翻译 → 逐意群熟词僻义讲解 → 双遍重复」快听课程！
      </text>
    </view>

    <view class="form-card">
      <text class="field-label">1. 选择备考方向 / 风格</text>
      <view class="track-grid">
        <view
          v-for="t in tracks"
          :key="t.value"
          class="track-card"
          :class="{ active: selectedTrack === t.value }"
          @tap="selectedTrack = t.value"
        >
          <text class="tk-emoji">{{ t.emoji }}</text>
          <text class="tk-name">{{ t.label }}</text>
        </view>
      </view>

      <text class="field-label">2. 输入主题，或粘贴英文真题/演讲段落</text>
      <textarea
        v-model="topic"
        class="topic-area"
        placeholder="例如：六级人工智能与就业、考研生态经济，或直接粘贴几句英文原文..."
        :maxlength="800"
      />

      <view class="preset-chips">
        <view
          v-for="p in topicPresets"
          :key="p"
          class="preset-chip"
          @tap="topic = p"
        >
          <text>{{ p }}</text>
        </view>
      </view>

      <text class="field-label">3. 生成句数</text>
      <view class="count-row">
        <view
          v-for="c in [4, 6]"
          :key="c"
          class="count-pill"
          :class="{ active: sentenceCount === c }"
          @tap="sentenceCount = c"
        >
          <text>{{ c }} 句精讲（约 {{ c * 2 }} 分钟）</text>
        </view>
      </view>

      <button class="gen-btn" :loading="generating" :disabled="generating" @tap="handleGenerate">
        {{ generating ? '正在切分意群并生成精讲...' : '✨ 一键生成同款「一遍听懂」课程' }}
      </button>

      <text v-if="aiConfig.mode !== 'api' || !aiConfig.apiKey" class="api-hint" @tap="goSettings">
        当前为演示模式，点击前往「设置」填入 DeepSeek / OpenAI / Gemini API Key 解锁任意真题实时拆解 →
      </text>
    </view>

    <view v-if="customLessons.length" class="history-section">
      <text class="section-title">我生成的快听课程 ({{ customLessons.length }})</text>
      <view class="history-list">
        <view
          v-for="item in customLessons"
          :key="item.id"
          class="history-card"
          @tap="openPlayer(item.id)"
        >
          <view class="hist-left">
            <text class="hist-title">{{ item.coverEmoji }} {{ item.title }}</text>
            <text class="hist-meta">{{ item.level }} · {{ item.sentences.length }} 句意群精讲</text>
          </view>
          <text class="hist-go">开始精听 →</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import type { AiConfig, Lesson, LessonTrack } from '../../types';
import { generateListeningLesson } from '../../services/ai';
import { getAiConfig, getCustomLessons, saveCustomLesson } from '../../services/storage';

const topic = ref('Renewable Energy and Urban Mobility');
const selectedTrack = ref<LessonTrack>('CET6');
const sentenceCount = ref(4);
const generating = ref(false);
const customLessons = ref<Lesson[]>([]);
const aiConfig = ref<AiConfig>(getAiConfig());

const tracks: { value: LessonTrack; label: string; emoji: string }[] = [
  { value: 'CET6', label: '英语六级', emoji: '📘' },
  { value: 'KAOYAN', label: '考研英语', emoji: '🎓' },
  { value: 'TED', label: 'TED 演讲', emoji: '🎤' }
];

const topicPresets = [
  'Climate Change & Green Economy',
  'Sleep Science & Memory',
  'AI Ethics in Higher Education',
  'Urban Planning & Remote Work'
];

onShow(() => {
  aiConfig.value = getAiConfig();
  customLessons.value = getCustomLessons();
});

async function handleGenerate() {
  if (!topic.value.trim()) {
    uni.showToast({ title: '请输入主题或英文段落', icon: 'none' });
    return;
  }

  generating.value = true;
  try {
    const lesson = await generateListeningLesson({
      topic: topic.value.trim(),
      track: selectedTrack.value,
      sentenceCount: sentenceCount.value
    });
    saveCustomLesson(lesson);
    customLessons.value = getCustomLessons();
    uni.showToast({ title: '生成成功！', icon: 'success' });
    setTimeout(() => {
      openPlayer(lesson.id);
    }, 300);
  } catch (err: any) {
    uni.showModal({
      title: '生成失败',
      content: err?.message || '请求 AI 接口失败，请检查网络或配置。',
      showCancel: false
    });
  } finally {
    generating.value = false;
  }
}

function openPlayer(id: string) {
  uni.navigateTo({ url: `/pages/player/player?id=${encodeURIComponent(id)}` });
}

function goSettings() {
  uni.switchTab({ url: '/pages/settings/settings' });
}
</script>

<style scoped>
.ai-page {
  padding: 24rpx 28rpx 48rpx;
  background: #fbf9f5;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.banner-card {
  background: linear-gradient(135deg, #14532d 0%, #15803d 60%, #0d9488 100%);
  border-radius: 26rpx;
  padding: 30rpx;
  color: #ffffff;
}

.banner-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
}

.banner-title {
  font-size: 36rpx;
  font-weight: 800;
}

.mode-badge {
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  border-radius: 999rpx;
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
  font-weight: 600;
}

.mode-badge.api {
  background: #facc15;
  color: #1f2937;
}

.banner-desc {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.55;
}

.form-card {
  background: #ffffff;
  border: 2rpx solid #efe9df;
  border-radius: 24rpx;
  padding: 28rpx;
}

.field-label {
  display: block;
  font-size: 26rpx;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 14rpx;
  margin-top: 22rpx;
}

.field-label:first-child {
  margin-top: 0;
}

.track-grid {
  display: flex;
  gap: 14rpx;
}

.track-card {
  flex: 1;
  text-align: center;
  padding: 18rpx 8rpx;
  border-radius: 16rpx;
  background: #fbf9f5;
  border: 2rpx solid #e5dfd3;
}

.track-card.active {
  background: #dcfce7;
  border-color: #15803d;
}

.tk-emoji {
  display: block;
  font-size: 36rpx;
  margin-bottom: 6rpx;
}

.tk-name {
  display: block;
  font-size: 24rpx;
  font-weight: 700;
  color: #1f2937;
}

.topic-area {
  width: 100%;
  min-height: 140rpx;
  background: #fbf9f5;
  border: 2rpx solid #e5dfd3;
  border-radius: 16rpx;
  padding: 18rpx 20rpx;
  font-size: 26rpx;
  color: #1f2937;
}

.preset-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-top: 14rpx;
}

.preset-chip {
  background: #f5f2eb;
  color: #4b5563;
  padding: 8rpx 18rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
}

.count-row {
  display: flex;
  gap: 16rpx;
}

.count-pill {
  flex: 1;
  text-align: center;
  padding: 16rpx 10rpx;
  border-radius: 14rpx;
  background: #fbf9f5;
  border: 2rpx solid #e5dfd3;
  font-size: 24rpx;
  color: #4b5563;
  font-weight: 600;
}

.count-pill.active {
  background: #dcfce7;
  border-color: #15803d;
  color: #15803d;
}

.gen-btn {
  margin-top: 28rpx;
  width: 100%;
  background: #15803d;
  color: #ffffff;
  border-radius: 18rpx;
  font-size: 28rpx;
  font-weight: 700;
  line-height: 86rpx;
}

.api-hint {
  display: block;
  text-align: center;
  margin-top: 18rpx;
  font-size: 22rpx;
  color: #15803d;
}

.history-section {
  display: flex;
  flex-direction: column;
  gap: 14rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: 800;
  color: #1f2937;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 14rpx;
}

.history-card {
  background: #ffffff;
  border: 2rpx solid #efe9df;
  border-radius: 20rpx;
  padding: 24rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hist-title {
  display: block;
  font-size: 28rpx;
  font-weight: 700;
  color: #1f2937;
}

.hist-meta {
  display: block;
  font-size: 22rpx;
  color: #6b7280;
  margin-top: 4rpx;
}

.hist-go {
  font-size: 24rpx;
  font-weight: 700;
  color: #15803d;
}
</style>
