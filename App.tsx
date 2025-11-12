import { NavigationContainer } from "@react-navigation/native";
import { enableScreens } from 'react-native-screens';
import 'react-native-gesture-handler';
import DrawerNavigator from "./src/navigation/DrawerNavigator";

export default function App() {
  
  enableScreens();
  
  return(
      <NavigationContainer onStateChange={(state) => {
        const currentRoute = state?.routes?.[state.index]
        if(currentRoute) {
          console.log(`[ANALYTICS], Rute Dikunjungi: ${currentRoute.name}`)
        }
      }}>
          <DrawerNavigator/>
      </NavigationContainer>
  )
}
