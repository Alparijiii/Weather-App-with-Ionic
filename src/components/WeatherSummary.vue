<template>
  <div class="summary-card">
    <div class="main-info">
      <ion-icon :icon="weatherDetails.icon" class="main-icon"></ion-icon>
      <div class="text-info">
        <h2>{{ weatherDetails.label }}</h2>
        <p>
          Suhu Tertinggi: <strong>{{ summaryData.maxTemp }}°</strong> •
          Terendah: <strong>{{ summaryData.minTemp }}°</strong>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonIcon } from "@ionic/vue";
import { computed } from "vue";
import { getWeatherInfo } from "../utils/weatherMapping";

interface DailySummary {
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
}

const props = defineProps<{
  summaryData: DailySummary;
}>();

const weatherDetails = computed(() =>
  getWeatherInfo(props.summaryData.weatherCode),
);
</script>

<style scoped>
.summary-card {
  background: linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%);
  border-radius: 24px;
  padding: 24px;
  margin: 16px;
  box-shadow: 0 8px 24px rgba(135, 206, 235, 0.4);
  color: #1a365d;
}

.main-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.main-icon {
  font-size: 64px;
  color: #ffffff;
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
}

.text-info h2 {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.text-info p {
  margin: 8px 0 0 0;
  font-size: 14px;
  opacity: 0.9;
}
</style>
