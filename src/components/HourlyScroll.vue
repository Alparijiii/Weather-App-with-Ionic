<template>
  <div class="hourly-container">
    <div class="hourly-scroll">
      <div v-for="(item, index) in hourlyData" :key="index" class="hourly-card">
        <span class="time">{{ item.time }}</span>
        <ion-icon :icon="getIcon(item.code)" class="weather-icon"></ion-icon>
        <span class="temp">{{ Math.round(item.temp) }}°</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonIcon } from "@ionic/vue";
import { getWeatherInfo } from "../utils/weatherMapping";

interface WeatherItem {
  time: string;
  temp: number;
  code: number;
}

defineProps<{
  hourlyData: WeatherItem[];
}>();

const getIcon = (code: number) => {
  return getWeatherInfo(code).icon;
};
</script>

<style scoped>
.hourly-container {
  margin-top: 24px;
  padding-left: 16px;
}

.hourly-scroll {
  display: flex;
  overflow-x: auto;
  gap: 12px;
  padding-right: 16px;
  padding-bottom: 16px;
  scroll-behavior: smooth;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.hourly-scroll::-webkit-scrollbar {
  display: none;
}

.hourly-card {
  min-width: 72px;
  background: #ffffff;
  border-radius: 20px;
  padding: 16px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.time {
  font-size: 13px;
  color: #666;
  font-weight: 500;
}

.weather-icon {
  font-size: 28px;
  color: var(--ion-color-primary-shade);
}

.temp {
  font-size: 18px;
  font-weight: 700;
  color: #333;
}
</style>
