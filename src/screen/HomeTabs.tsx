import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import ProductList from "../components/ProductList";
import PopulerTab from "./PopulerTab";

const Tab = createMaterialTopTabNavigator();

export default function HomeTabs() {

    return (
        <Tab.Navigator screenOptions={{
            tabBarScrollEnabled: true,
            lazy:true,
            lazyPreloadDistance: 1,
            tabBarItemStyle: {width: 120},
            tabBarIndicatorStyle: {backgroundColor:'blue', height: 3},
            tabBarLabelStyle: {textTransform: 'none'}
        }}>

            <Tab.Screen name="Makanan">
                {() => <ProductList category="Makanan" />}
            </Tab.Screen>

            <Tab.Screen name="Minuman">
                {() => <ProductList category="Minuman" />}
            </Tab.Screen>

            <Tab.Screen name="Populer" component={PopulerTab}/>

        </Tab.Navigator>
    )
}
