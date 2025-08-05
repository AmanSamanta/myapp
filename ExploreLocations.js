
import React, { useState } from "react";
import { StyleSheet, View, Image, TouchableOpacity, Text, FlatList, Modal } from "react-native";
import colors from "../utils/colors";
import icons from "../assets/icons";
import Fonts from "../assets/Fonts/Index";
import Images from "../assets/images";

const ExploreLocations = (props,) => {

    const { Restaurants, navigation } = props
    // console.log("Restaurants Component === >>>>>>>", Restaurants);

    const drinks = [
        {
            id: 1,
            Image: Images.ChikenLady,
            name: 'Chicken Lady Coop'
        },
        {
            id: 2,
            Image: icons.Beer,
            name: 'Outskirts Sports Bar & Grill'
        },
        {
            id: 3,
            Image: Images.Rose,
            name: 'Rose’s Caribbean Restaurant'
        },
        {
            id: 4,
            Image: Images.Thaiorchidlogo,
            name: 'Thai Orchid'
        },
        {
            id: 5,
            Image: icons.Wine,
            name: 'Tuesday’s Street Tacos'
        },

    ]

    const renderItem = ({ item, index }) => {
        //console.log("RESTURANTITEM====>>>",item);
        return (
            <View style={styles.mainContainer}>
                <TouchableOpacity
                    style={[styles.inputContainerStyle, props.mainStyle]}

                    onPress={() => navigation.navigate('SpecificRestaurent', {
                        restaurantId: item?._id
                    })}
                >
                    <View style={styles.textView}>
                        <Text style={styles.drinknameTExt}>{item?.name}</Text>
                    </View>
                    <View style={styles.imgView}>
                        <Image style={styles.drinksview} source={{ uri: (item?.shopLogo) }} />
                    </View>
                </TouchableOpacity>
            </View>
        )
    }


    return (
        <>
            <FlatList
                style={styles.flatlistView}
                numColumns={2}
                // data={drinks}
                data={Restaurants}
                renderItem={renderItem}
            />
        </>

    )
}

const styles = StyleSheet.create({
    inputContainerStyle: {
        borderRadius: 10,
        width: 150,
        height: 150,
        // backgroundColor:'red',
        backgroundColor: colors.white,
        // justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        borderColor: colors.appInputColor,
        borderWidth: 2,


    },
    drinksview: {
        width: 90,
        height: 80,
    },
    mainContainer: {
        width: "50%",
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor:'red'

    },
    drinknameTExt: {
        fontSize: 16,
        fontFamily: Fonts.Regular,
        color: colors.Black,
        width: 148,
        textAlign: 'center'
    },
    flatlistView: {
        width: "100%",
        alignSelf: 'center',
    },
    dotsview: {
        width: 44,
        height: 10
    },

    imgView: {
        width: 160,
        height: 90,
        justifyContent: 'center',
        alignItems: 'center'
    },
    textView: {
        width: 150,
        height: 50,
        justifyContent: 'center',
    }
})

export default ExploreLocations;