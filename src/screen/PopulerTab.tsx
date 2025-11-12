import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback } from "react";
import { Button, View } from "react-native";
import ProductList from "../components/ProductList";

export default function PopulerTab() {

    const navigation = useNavigation()

    useFocusEffect(
        useCallback(() => {
            navigation.getParent()?.getParent()?.setOptions({title: 'Produk paling Populer'})
            return() => navigation.getParent()?.getParent()?.setOptions({title: 'Jelajahi Produk'})
        },[navigation])
    )

    return(

        <View style={{flex: 1}}>
            <ProductList category="Populer"/>

            <Button title="Toggle Drawer" onPress={() => navigation.getParent()?.getParent()?.dispatch({type: 'TOGGLE_DRAWER'})}/>
        </View>
    )
}