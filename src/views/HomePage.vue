<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar class="transparent-toolbar">
        <ion-title class="modern-title">Cuaca Jakarta</ion-title>
      </ion-toolbar>

      <DaySelector
        v-if="!isLoading && groupedWeather.length > 0"
        :availableDays="dayOptions"
        :selectedDate="activeDate"
        @updateDate="setActiveDate"
      />
    </ion-header>

    <ion-content>
      <div v-if="isLoading" class="loading-container">
        <ion-spinner name="crescent" color="primary"></ion-spinner>
      </div>

      <div v-else-if="activeGroup" class="content-wrapper">
        <WeatherSummary :summaryData="activeGroup.summary" />

        <h3 class="section-title">Prakiraan Per Jam</h3>
        <HourlyScroll :hourlyData="activeGroup.hourlyData" />

        <WeatherDetails :detailsData="activeGroup.extraDetails" />
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSpinner,
} from "@ionic/vue";
import { ref, onMounted, computed } from "vue";
import DaySelector from "../components/DaySelector.vue";
import WeatherSummary from "../components/WeatherSummary.vue";
import HourlyScroll from "../components/HourlyScroll.vue";
import WeatherDetails from "../components/WeatherDetails.vue";

interface DailySummary {
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
}

interface WeatherItem {
  time: string;
  temp: number;
  code: number;
}

interface ExtraDetails {
  uvIndex: number;
  rainProb: number;
  windSpeed: number;
  sunrise: string;
}

interface DailyWeather {
  fullDate: string;
  dateLabel: string;
  summary: DailySummary;
  extraDetails: ExtraDetails;
  hourlyData: WeatherItem[];
}

const groupedWeather = ref<DailyWeather[]>([]);
const activeDate = ref<string>("");
const isLoading = ref<boolean>(true);

const dayOptions = computed(() => {
  return groupedWeather.value.map((day) => ({
    fullDate: day.fullDate,
    dateLabel: day.dateLabel,
  }));
});

const activeGroup = computed(() => {
  return groupedWeather.value.find((day) => day.fullDate === activeDate.value);
});

const setActiveDate = (newDate: string) => {
  activeDate.value = newDate;
};

const fetchWeatherData = async () => {
  try {
    const baseUrl = import.meta.env.VITE_WEATHER_API_URL;
    const queryParams =
      "?latitude=-6.2&longitude=106.8&hourly=temperature_2m,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max,wind_speed_10m_max,sunrise&timezone=Asia%2FJakarta";
    const apiUrl = baseUrl + queryParams;
    const response = await fetch(apiUrl);
    const data = await response.json();
    const dailyTime: string[] = data.daily.time;
    const dailyMax: number[] = data.daily.temperature_2m_max;
    const dailyMin: number[] = data.daily.temperature_2m_min;
    const dailyCode: number[] = data.daily.weathercode;
    const uvMax: number[] = data.daily.uv_index_max;
    const rainProb: number[] = data.daily.precipitation_probability_max;
    const windMax: number[] = data.daily.wind_speed_10m_max;
    const sunriseList: string[] = data.daily.sunrise;
    const hourlyTime: string[] = data.hourly.time;
    const hourlyTemp: number[] = data.hourly.temperature_2m;
    const hourlyCode: number[] = data.hourly.weathercode;
    const groupedMap: Record<string, DailyWeather> = {};

    dailyTime.forEach((dateString, index) => {
      const dateObj = new Date(dateString);
      const isToday = new Date().toDateString() === dateObj.toDateString();
      const label = isToday
        ? "Hari Ini"
        : dateObj.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
          });

      groupedMap[dateString] = {
        fullDate: dateString,
        dateLabel: label,
        summary: {
          maxTemp: dailyMax[index],
          minTemp: dailyMin[index],
          weatherCode: dailyCode[index],
        },
        extraDetails: {
          uvIndex: uvMax[index] || 0,
          rainProb: rainProb[index] || 0,
          windSpeed: windMax[index] || 0,
          sunrise: sunriseList[index] || "",
        },
        hourlyData: [],
      };
    });

    hourlyTime.forEach((timeString, index) => {
      const [datePart, timePart] = timeString.split("T");

      if (groupedMap[datePart]) {
        groupedMap[datePart].hourlyData.push({
          time: timePart,
          temp: hourlyTemp[index],
          code: hourlyCode[index],
        });
      }
    });

    const finalArray = Object.values(groupedMap);
    groupedWeather.value = finalArray;

    if (finalArray.length > 0) {
      activeDate.value = finalArray[0].fullDate;
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchWeatherData();
});
</script>

<style scoped>
.transparent-toolbar {
  --background: transparent;
  --border-width: 0;
}

.modern-title {
  font-size: 22px;
  font-weight: 700;
  color: #1a365d;
  padding-top: 10px;
}

.content-wrapper {
  animation: fadeIn 0.4s ease-in-out;
}

.section-title {
  margin: 16px 0 8px 24px;
  font-size: 18px;
  font-weight: 700;
  color: #333;
}

.loading-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50vh;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
