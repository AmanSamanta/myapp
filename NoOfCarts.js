import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

// Global Icons
import icons from "../assets/icons";

//Global Fonts
import Fonts from "../assets/Fonts/Index";

// Global Colors
import colors from "../utils/colors";

const NoOfCarts = (props) => {

    const { mainContainerStyle, noOfItems } = props

    return (
        <View style={[styles.mainContainer, mainContainerStyle]}>
            <Text style={styles.headingText}>{noOfItems}</Text>
        </View>
    )
}

export default NoOfCarts;

const styles = StyleSheet.create({
    mainContainer: {
        width: 30,
        height: 19,

        alignSelf: 'center',
        justifyContent: 'center',
        borderRadius: 50,
        alignItems: 'center'
    },

    headingText: {
        fontFamily: Fonts.SemiBold,
        fontSize: 13,
        color: colors.white

    },
})