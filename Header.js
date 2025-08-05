import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

// Global Icons
import icons from "../assets/icons";

//Global Fonts
import Fonts from "../assets/Fonts/Index";

// Global Colors
import colors from "../utils/colors";

import { createDrawerNavigator } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';

const AuthHeader = (props) => {

    const { mainContainerStyle, onPress, heading, subHeading } = props
    const navigation = useNavigation();

    return (
        <View style={[styles.mainContainer, mainContainerStyle]}>
            <View style={{flexDirection: 'row', marginLeft: 5, marginTop: 10}}>
            {/* {onPress === "navigation.goBack()"?
                <TouchableOpacity
                    onPress={onPress}
                >
                    <Image
                        style={styles.backIconStyle}
                        source={icons.backIcon}
                    />
                </TouchableOpacity>:
                <TouchableOpacity
                onPress={onPress}>
                  <Image
                    source={icons.sideMenuIcon}
                    style={{ width: 30, height: 30}}
                  />
                </TouchableOpacity>
              } */}
              {/* {(subHeading || heading) ? <View style={[styles.headingContainer, { marginTop: onPress ? 20 : 50 }]}> */}
            {(subHeading || heading) ? <View style={[styles.headingContainer]}>
                <Text style={styles.headingText}>{heading}</Text>
                <Text style={styles.subHeadingText}>{subHeading}</Text>
            </View> : null}
            </View>
        </View>
    )
}

export default AuthHeader;

const styles = StyleSheet.create({
    mainContainer: {
        width: '100%',
        // height: 40,
        backgroundColor: colors.white,
        paddingHorizontal: 5,
        alignSelf: 'center',
        justifyContent: 'center',
    },
    backIconStyle: {
        width: 35,
        height: 35,
        tintColor: colors.Black
    },
    headingContainer: {
        width: '100%',
        alignSelf: 'center',
        paddingLeft: 10,
        justifyContent: 'center',
    },
    headingText: {
        fontFamily: Fonts.SemiBold,
        fontSize: 20,
        color: colors.Black
    },
    subHeadingText: {
        marginTop: 2,
        fontSize: 10,
        fontWeight: '400',
        color: colors.Black
    },
})