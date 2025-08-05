
import React, { useState } from "react";
import { StyleSheet, View, Image, TouchableOpacity, Text, FlatList, Modal } from "react-native";
import colors from "../utils/colors";
import icons from "../assets/icons";
import Fonts from "../assets/Fonts/Index";
import Images from "../assets/images";

const ExploreCategories = (props) => {

    const drinks = [
        {
            id: 1,
            Image: icons.Maxican,
            name: 'Maxican'
        },
        {
            id: 2,
            Image: icons.Thai,
            name: 'Thai'
        },
        {
            id: 3,
            Image: icons.Caribbean,
            name: 'Caribbean'
        },
        {
            id: 4,
            Image: icons.Burger,
            name: 'Burger & Grill'
        },
        {
            id: 5,
            Image: icons.Chicken,
            name: 'Chicken'
        },

    ]


    const renderItem = ({ item, index }) => {
        return (
            <View style={styles.mainContainer}>

                <TouchableOpacity
                    style={styles.PaymentView}>
                    <View style={styles.iconView}>
                        <Image style={styles.mastercardIcon} source={item.Image} />
                    </View>
                    <View style={styles.paymentTextview}>
                        <View>
                            <Text style={styles.creditText}> {item.name} </Text>
                        </View>
                        <View>
                            <Image style={styles.arrowicon} source={icons.TowardsArrow} />
                        </View>
                    </View>
                </TouchableOpacity>
            </View>

        )
    }


    return (
        <>
            <FlatList
                style={{paddingBottom:50}}
                data={drinks}
                renderItem={renderItem}
            />
        </>

    )
}

const styles = StyleSheet.create({
    mainContainer: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor:'red'
    },
    PaymentView: {
        width: "100%",
        height: 100,
        flexDirection: 'row',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'space-between',
        // marginTop: 30
    },
    iconView: {
        width: "20%",
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor:'red'
    },
    mastercardIcon: {
        width: 46,
        height: 46
    },
    paymentTextview: {
        flexDirection: 'row',
        width: "78%",
        height: 90,
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: colors.placeholderColor
        // backgroundColor:'red'
    },
    creditText: {
        fontSize: 16,
        color: colors.Black,
        fontFamily: Fonts.Regular
    },
    arrowicon: {
        width: 35,
        height: 35
    },
})

export default ExploreCategories;