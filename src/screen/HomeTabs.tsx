import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import ProductList from "../components/ProductList";

const TopTabs = createMaterialTopTabNavigator();

export default function TopTabsNavigator() {
  return (
    <TopTabs.Navigator>
      <TopTabs.Screen name="Populer" component={ProductList} />
    </TopTabs.Navigator>
  )
}