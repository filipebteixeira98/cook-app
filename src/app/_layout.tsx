import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_700Bold,
  useFonts,
} from '@expo-google-fonts/poppins'
import { Slot } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'

export default function Layout() {
  SplashScreen.preventAutoHideAsync()

  const [hasLoadedFonts] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_700Bold,
  })

  if (!hasLoadedFonts) {
    return null
  }

  SplashScreen.hideAsync()

  return <Slot />
}
