<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app';
import { stopSpeech } from './services/speech';

onLaunch(() => {
  console.log('Echo English Launch');
});

onShow(() => {
  console.log('Echo English Show');
});

onHide(() => {
  stopSpeech();
});
</script>

<style>
page {
  background-color: #f4f6fb;
  color: #0f172a;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: 28rpx;
  line-height: 1.5;
  box-sizing: border-box;
}

view,
text,
scroll-view,
input,
textarea,
button {
  box-sizing: border-box;
}

button::after {
  border: none;
}
</style>
