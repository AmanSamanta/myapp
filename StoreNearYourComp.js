import React, { useState, useEffect } from "react";
import { StyleSheet, View, Image, TouchableOpacity, Text, FlatList, Modal } from "react-native";
import colors from "../utils/colors";
import icons from "../assets/icons";
import Fonts from "../assets/Fonts/Index";

const StoreNearYourComp = (props) => {

    const { storeNearYourData } = props
    const renderItem = ({ item, index }) => {
        return (
            <TouchableOpacity style={styles.mapView}
                onPress={() => props.navigation.navigate('ProductByList', {
                    Item: item
                })}
            >
                <View style={styles.liquordrinksView} key={index}>
                    <Image style={{ width: 88, height: 85, resizeMode: "contain" }} source={{ uri: item.profile_photo }} />
                    {/* <Text style={{
                        fontSize: 16,
                        fontFamily: Fonts.Medium,
                        color: colors.Black,
                    }}>
                        {item.name}
                    </Text> */}
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <>
            <FlatList
                horizontal
                style={styles.flatlistView}
                // numColumns={3}
                data={storeNearYourData}
                renderItem={renderItem}
            />
        </>

    )
}

const styles = StyleSheet.create({
    flatlistView: {
        width: "100%",
        alignSelf: 'center',
    },
    mapView: {
        flexDirection: 'row',
        // width: '20%',
        alignItems: 'center',
        marginTop: 10,
        marginRight: 5,
        justifyContent: 'space-between'
    },
    liquordrinksView: {
        width: 100,
        height: 92,
        borderRadius: 10,
        borderWidth: 3,
        borderColor: colors.appBackground,
        justifyContent: 'center',
        alignItems: 'center',
        // marginTop:20,
        // backgroundColor:'red'
    },
})

export default StoreNearYourComp;