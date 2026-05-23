import { 
  sunnyOutline, 
  partlySunnyOutline, 
  cloudOutline, 
  rainyOutline, 
  thunderstormOutline 
} from 'ionicons/icons';

export const getWeatherInfo = (code: number) => {
  if (code === 0) return { label: 'Cerah', icon: sunnyOutline };
  if (code >= 1 && code <= 3) return { label: 'Berawan', icon: partlySunnyOutline };
  if (code >= 45 && code <= 48) return { label: 'Berkabut', icon: cloudOutline };
  if (code >= 51 && code <= 67) return { label: 'Hujan Gerimis', icon: rainyOutline };
  if (code >= 71 && code <= 77) return { label: 'Bersalju', icon: cloudOutline };
  if (code >= 80 && code <= 82) return { label: 'Hujan Deras', icon: rainyOutline };
  if (code >= 95 && code <= 99) return { label: 'Badai Petir', icon: thunderstormOutline };
  
  return { label: 'Tidak Diketahui', icon: sunnyOutline };
};