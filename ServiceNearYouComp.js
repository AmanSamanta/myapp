
import React, { useState, useEffect } from "react";
import { StyleSheet, View, Image, TouchableOpacity, Text, FlatList, Modal } from "react-native";
import colors from "../utils/colors";
import icons from "../assets/icons";
import Fonts from "../assets/Fonts/Index";

const ServiceNearYourComp = (props) => {

    const { serviceNearYourData } = props
    const renderItem = ({ item, index }) => {
        return (
            <View style={styles.mapView}>
                <View style={styles.liquordrinksView} key={index}>
                    <Image style={{ width: 97, height: 92, resizeMode: "contain", borderRadius: 10,}} source={{ uri: item.image_path }} />
                    {/* <Text style={{
                        fontSize: 16,
                        fontFamily: Fonts.Medium,
                        color: colors.Black,
                    }}>
                        {item.name}
                    </Text> */}
                </View>
            </View>
        )
    }

    return (
        <>
            <FlatList
                horizontal
                style={styles.flatlistView}
                // numColumns={3}
                data={serviceNearYourData}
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
        marginTop: 5,
        marginRight: 5,
        justifyContent: 'space-between'
    },
    liquordrinksView: {
        width: 97,
        height: 92,
        borderRadius: 10,
        // borderWidth: 3,
        borderColor: colors.appBackground,
        justifyContent: 'center',
        alignItems: 'center',
        // marginTop:20,
        // backgroundColor:'red'
    },
})

export default ServiceNearYourComp;