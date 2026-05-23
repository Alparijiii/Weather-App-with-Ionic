<template>
  <div class="details-container">
    <h3 class="section-title">Detail Ekstra</h3>

    <ion-grid class="ion-no-padding">
      <ion-row>
        <ion-col size="6" class="p-2">
          <div class="detail-card">
            <ion-icon
              :icon="sunnyOutline"
              class="detail-icon uv-icon"
            ></ion-icon>
            <span class="detail-label">Indeks UV</span>
            <span class="detail-value">{{ detailsData.uvIndex }}</span>
          </div>
        </ion-col>

        <ion-col size="6" class="p-2">
          <div class="detail-card">
            <ion-icon
              :icon="waterOutline"
              class="detail-icon rain-icon"
            ></ion-icon>
            <span class="detail-label">Peluang Hujan</span>
            <span class="detail-value">{{ detailsData.rainProb }}%</span>
          </div>
        </ion-col>

        <ion-col size="6" class="p-2">
          <div class="detail-card">
            <ion-icon
              :icon="paperPlaneOutline"
              class="detail-icon wind-icon"
            ></ion-icon>
            <span class="detail-label">Angin</span>
            <span class="detail-value">{{ detailsData.windSpeed }} km/h</span>
          </div>
        </ion-col>

        <ion-col size="6" class="p-2">
          <div class="detail-card">
            <ion-icon
              :icon="partlySunnyOutline"
              class="detail-icon sun-icon"
            ></ion-icon>
            <span class="detail-label">Matahari Terbit</span>
            <span class="detail-value">{{
              formatTime(detailsData.sunrise)
            }}</span>
          </div>
        </ion-col>
      </ion-row>
    </ion-grid>
  </div>
</template>

<script setup lang="ts">
import { IonGrid, IonRow, IonCol, IonIcon } from "@ionic/vue";
import {
  sunnyOutline,
  waterOutline,
  paperPlaneOutline,
  partlySunnyOutline,
} from "ionicons/icons";

interface ExtraDetails {
  uvIndex: number;
  rainProb: number;
  windSpeed: number;
  sunrise: string;
}

defineProps<{
  detailsData: ExtraDetails;
}>();

const formatTime = (isoString: string) => {
  if (!isoString) return "-";
  const parts = isoString.split("T");
  return parts.length > 1 ? parts[1] : isoString;
};
</script>

<style scoped>
.details-container {
  margin-top: 16px;
  padding: 0 16px 32px 16px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin-bottom: 12px;
}

.p-2 {
  padding: 6px;
}

.detail-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
}

.detail-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.uv-icon {
  color: #f59e0b;
}
.rain-icon {
  color: #3b82f6;
}
.wind-icon {
  color: #10b981;
}
.sun-icon {
  color: #f97316;
}

.detail-label {
  font-size: 13px;
  color: #888;
  margin-bottom: 4px;
  font-weight: 500;
}

.detail-value {
  font-size: 16px;
  font-weight: 700;
  color: #1a365d;
}
</style>
