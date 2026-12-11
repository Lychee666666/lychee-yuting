<template>
  <view class="settings-page">
    <!-- Course Pack Import / Export Card -->
    <view class="card highlight-card">
      <text class="card-title">📥 课程包手动导入 / 导出（JSON）</text>
      <text class="card-desc">
        每次让我生成新的六级 / 考研 / TED 精听课程 JSON 后，直接选择文件或粘贴到下方即可秒导入，无需重新安装 App。
      </text>

      <view class="import-btns">
        <button class="file-btn" @tap="triggerFileImport">📂 选择 .json 文件导入</button>
        <button class="outline-btn" @tap="handleExport">📤 导出已导入课程</button>
      </view>

      <textarea
        v-model="importJsonText"
        class="json-textarea"
        placeholder='或者直接把课程包 JSON 粘贴到这里（支持单篇或批量多篇）...'
        :maxlength="-1"
      />

      <button class="import-submit-btn" @tap="handleTextImport">
        ✨ 立即导入课程包
      </button>
    </view>

    <!-- Voice Accent Card -->
    <view class="card">
      <text class="card-title">🎙️ 发音口音偏好</text>
      <view class="accent-row">
        <view
          class="accent-pill"
          :class="{ active: config.voiceAccent === 'en-US' }"
          @tap="setAccent('en-US')"
        >
          <text class="accent-main">🇺🇸 美式英语</text>
          <text class="accent-sub">en-US</text>
        </view>
        <view
          class="accent-pill"
          :class="{ active: config.voiceAccent === 'en-GB' }"
          @tap="setAccent('en-GB')"
        >
          <text class="accent-main">🇬🇧 英式英语</text>
          <text class="accent-sub">en-GB</text>
        </view>
      </view>
      <view class="test-voice-btn" @tap="testVoice">
        <text>🔊 试听中英双语播报效果</text>
      </view>
    </view>

    <!-- AI API Configuration -->
    <view class="card">
      <text class="card-title">🤖 AI 接口配置（可选）</text>
      <text class="card-desc">
        如习惯手动导入课程包，可保持默认的「演示模式」无需配置；若想在 App 内直接实时生成，可在此填入 API Key。
      </text>

      <view class="mode-row">
        <view
          class="mode-chip"
          :class="{ active: config.mode === 'demo' }"
          @tap="config.mode = 'demo'"
        >
          <text>演示模式（离线免 Key）</text>
        </view>
        <view
          class="mode-chip"
          :class="{ active: config.mode === 'api' }"
          @tap="config.mode = 'api'"
        >
          <text>自定义 AI 接口</text>
        </view>
      </view>

      <view v-if="config.mode === 'api'" class="api-fields">
        <view class="preset-bar">
          <text class="preset-label">快速填充：</text>
          <text class="preset-link" @tap="applyPreset('deepseek')">DeepSeek</text>
          <text class="preset-link" @tap="applyPreset('openai')">OpenAI</text>
          <text class="preset-link" @tap="applyPreset('gemini')">Gemini</text>
        </view>

        <text class="input-label">Base URL</text>
        <input v-model="config.baseUrl" class="field-input" placeholder="https://api.openai.com/v1" />

        <text class="input-label">Model 名称</text>
        <input v-model="config.model" class="field-input" placeholder="gpt-4o-mini / deepseek-chat" />

        <text class="input-label">API Key（仅保存在本机缓存）</text>
        <input
          v-model="config.apiKey"
          class="field-input"
          password
          placeholder="sk-..."
        />
      </view>

      <button class="save-btn" @tap="handleSave">保存设置</button>
    </view>

    <!-- Data Management -->
    <view class="card">
      <text class="card-title">📦 本地数据管理</text>
      <text class="card-desc">导入的课程、生词本和学习进度均保存在本机存储中。</text>
      <button class="danger-btn" @tap="handleClearData">清空生词本与导入课程</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import type { AiConfig } from '../../types';
import {
  clearAllLocalData,
  exportCustomLessonsJson,
  getAiConfig,
  importLessonsFromJson,
  saveAiConfig
} from '../../services/storage';
import { speakText } from '../../services/speech';

const config = reactive<AiConfig>(getAiConfig());
const importJsonText = ref('');

onShow(() => {
  Object.assign(config, getAiConfig());
});

function doImport(raw: string) {
  try {
    const res = importLessonsFromJson(raw);
    importJsonText.value = '';
    uni.showModal({
      title: '导入成功 🎉',
      content: `共处理 ${res.total} 篇课程（新增 ${res.added} 篇，更新 ${res.updated} 篇），已加入首页听力库！`,
      confirmText: '去听力库查看',
      cancelText: '留在当前页',
      success: (r) => {
        if (r.confirm) {
          uni.switchTab({ url: '/pages/index/index' });
        }
      }
    });
  } catch (err: any) {
    uni.showModal({
      title: '导入失败',
      content: err?.message || 'JSON 格式有误，请确认完整复制了课程包内容。',
      showCancel: false
    });
  }
}

function handleTextImport() {
  if (!importJsonText.value.trim()) {
    uni.showToast({ title: '请先粘贴课程包 JSON', icon: 'none' });
    return;
  }
  doImport(importJsonText.value);
}

function triggerFileImport() {
  // #ifdef H5
  if (typeof document !== 'undefined') {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json,text/plain';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        doImport(text);
      };
      reader.readAsText(file, 'utf-8');
    };
    input.click();
    return;
  }
  // #endif
  uni.showToast({ title: '当前端请直接粘贴 JSON 文本导入', icon: 'none' });
}

function handleExport() {
  const json = exportCustomLessonsJson();
  // #ifdef H5
  if (typeof document !== 'undefined') {
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `echo-lessons-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    uni.showToast({ title: '已导出课程包文件', icon: 'success' });
    return;
  }
  // #endif
  uni.setClipboardData({
    data: json,
    success: () => uni.showToast({ title: '已复制到剪贴板', icon: 'success' })
  });
}

function setAccent(accent: 'en-US' | 'en-GB') {
  config.voiceAccent = accent;
  saveAiConfig({ ...config });
}

function testVoice() {
  speakText('With the use of driverless vehicles seemingly inevitable.', {
    lang: 'en',
    rate: 1.0,
    onEnd: () => {
      speakText('翻译。随着无人驾驶车辆的普及似乎已不可避免。', { lang: 'zh', rate: 1.0 });
    }
  });
}

function applyPreset(provider: 'deepseek' | 'openai' | 'gemini') {
  if (provider === 'deepseek') {
    config.baseUrl = 'https://api.deepseek.com/v1';
    config.model = 'deepseek-chat';
  } else if (provider === 'openai') {
    config.baseUrl = 'https://api.openai.com/v1';
    config.model = 'gpt-4o-mini';
  } else {
    config.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/openai';
    config.model = 'gemini-2.5-flash';
  }
}

function handleSave() {
  saveAiConfig({ ...config });
  uni.showToast({ title: '设置已保存', icon: 'success' });
}

function handleClearData() {
  uni.showModal({
    title: '确认清空数据',
    content: '将清空生词本、导入课程和学习统计（保留 AI 接口配置），确定吗？',
    success: (res) => {
      if (res.confirm) {
        clearAllLocalData();
        uni.showToast({ title: '已清空本地数据', icon: 'success' });
      }
    }
  });
}
</script>

<style scoped>
.settings-page {
  padding: 24rpx 28rpx 48rpx;
  background: #fbf9f5;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.card {
  background: #ffffff;
  border: 2rpx solid #efe9df;
  border-radius: 24rpx;
  padding: 28rpx;
  box-shadow: 0 4rpx 16rpx rgba(15, 23, 42, 0.04);
}

.highlight-card {
  border-color: #bbf7d0;
  background: #ffffff;
}

.card-title {
  display: block;
  font-size: 30rpx;
  font-weight: 800;
  color: #111827;
  margin-bottom: 10rpx;
}

.card-desc {
  display: block;
  font-size: 24rpx;
  color: #6b7280;
  line-height: 1.55;
  margin-bottom: 20rpx;
}

.import-btns {
  display: flex;
  gap: 14rpx;
  margin-bottom: 18rpx;
}

.file-btn {
  flex: 1.2;
  background: #dcfce7;
  color: #15803d;
  border-radius: 14rpx;
  font-size: 24rpx;
  font-weight: 700;
  line-height: 76rpx;
}

.outline-btn {
  flex: 1;
  background: #f5f2eb;
  color: #374151;
  border-radius: 14rpx;
  font-size: 24rpx;
  font-weight: 600;
  line-height: 76rpx;
}

.json-textarea {
  width: 100%;
  min-height: 160rpx;
  background: #fbf9f5;
  border: 2rpx solid #e5dfd3;
  border-radius: 14rpx;
  padding: 16rpx 18rpx;
  font-size: 22rpx;
  font-family: monospace;
  color: #1f2937;
  margin-bottom: 18rpx;
}

.import-submit-btn {
  width: 100%;
  background: #15803d;
  color: #ffffff;
  border-radius: 16rpx;
  font-size: 28rpx;
  font-weight: 700;
  line-height: 82rpx;
}

.accent-row {
  display: flex;
  gap: 16rpx;
  margin-top: 16rpx;
  margin-bottom: 18rpx;
}

.accent-pill {
  flex: 1;
  text-align: center;
  padding: 20rpx 12rpx;
  border-radius: 16rpx;
  background: #fbf9f5;
  border: 2rpx solid #e5dfd3;
}

.accent-pill.active {
  background: #dcfce7;
  border-color: #15803d;
}

.accent-main {
  display: block;
  font-size: 28rpx;
  font-weight: 700;
  color: #111827;
}

.accent-sub {
  display: block;
  font-size: 22rpx;
  color: #6b7280;
  margin-top: 4rpx;
}

.test-voice-btn {
  text-align: center;
  padding: 16rpx;
  border-radius: 14rpx;
  background: #f5f2eb;
  color: #374151;
  font-size: 26rpx;
  font-weight: 600;
}

.mode-row {
  display: flex;
  gap: 14rpx;
  margin-bottom: 20rpx;
}

.mode-chip {
  flex: 1;
  text-align: center;
  padding: 16rpx 10rpx;
  border-radius: 14rpx;
  background: #fbf9f5;
  border: 2rpx solid #e5dfd3;
  font-size: 24rpx;
  font-weight: 600;
  color: #4b5563;
}

.mode-chip.active {
  background: #dcfce7;
  border-color: #15803d;
  color: #15803d;
}

.api-fields {
  margin-bottom: 20rpx;
}

.preset-bar {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.preset-label {
  font-size: 22rpx;
  color: #6b7280;
}

.preset-link {
  font-size: 22rpx;
  color: #15803d;
  background: #dcfce7;
  padding: 6rpx 16rpx;
  border-radius: 999rpx;
  font-weight: 600;
}

.input-label {
  display: block;
  font-size: 24rpx;
  font-weight: 600;
  color: #374151;
  margin-top: 16rpx;
  margin-bottom: 8rpx;
}

.field-input {
  background: #fbf9f5;
  border: 2rpx solid #e5dfd3;
  border-radius: 14rpx;
  padding: 18rpx 20rpx;
  font-size: 26rpx;
  color: #111827;
}

.save-btn {
  margin-top: 12rpx;
  width: 100%;
  background: #15803d;
  color: #ffffff;
  border-radius: 16rpx;
  font-size: 28rpx;
  font-weight: 700;
  line-height: 84rpx;
}

.danger-btn {
  width: 100%;
  background: #fef2f2;
  color: #dc2626;
  border-radius: 16rpx;
  font-size: 26rpx;
  font-weight: 600;
  line-height: 80rpx;
}
</style>
