import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeTabs from "../screen/HomeTabs";
import DetailScreen from "../screen/DetailScreen";
import { Button } from "react-native";
import CheckoutScreen from "../screen/CheckoutScreen";
import { DrawerActions } from "@react-navigation/native";


const Stack = createNativeStackNavigator()

export default function HomeStack() {

    return(
        <Stack.Navigator>
            <Stack.Screen name="TopTabs" component={HomeTabs} options={({navigation}) =>({
                headerShown: true,
                title: 'Produk',
                headerLeft: () => (
                    <Button title="-" onPress={() => navigation.getParent()?.dispatch(DrawerActions.toggleDrawer())}/>
                )})}/>

            <Stack.Screen name="Detail" component={DetailScreen} options={{}}/>

            <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ presentation:'modal', headerShown:false}}/>
        </Stack.Navigator>
    )
}