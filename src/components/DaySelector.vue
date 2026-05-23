<template>
  <ion-segment
    mode="ios"
    :value="selectedDate"
    @ionChange="onDateChange"
    scrollable
    class="custom-segment"
  >
    <ion-segment-button
      v-for="day in availableDays"
      :key="day.fullDate"
      :value="day.fullDate"
    >
      <ion-label>{{ day.dateLabel }}</ion-label>
    </ion-segment-button>
  </ion-segment>
</template>

<script setup lang="ts">
import { IonSegment, IonSegmentButton, IonLabel } from "@ionic/vue";

interface DayOption {
  fullDate: string;
  dateLabel: string;
}

defineProps<{
  availableDays: DayOption[];
  selectedDate: string;
}>();

const emit = defineEmits<{
  (e: "updateDate", date: string): void;
}>();

const onDateChange = (event: any) => {
  if (event.detail.value) {
    emit("updateDate", event.detail.value);
  }
};
</script>

<style scoped>
.custom-segment {
  background: transparent;
  padding: 0 16px;
  margin-top: 8px;
}

ion-segment-button {
  --color: #888888;
  --color-checked: #ffffff;
  --indicator-color: var(--ion-color-primary, #87ceeb);
  --border-radius: 24px;
  margin-right: 8px;
  min-width: 90px;
  font-weight: 600;
}

ion-segment-button::part(indicator-background) {
  border-radius: 24px;
}
</style>
