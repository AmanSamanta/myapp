import React, { useState } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, ImageBackground } from "react-native";
import { StackActions } from "@react-navigation/native";
// Files
import styles from "./styles";

// Global icons
import icons from "../../assets/icons";
import Images from "../../assets/images";

// Components
import AuthHeader from "../../components/Header";
import CustomButton from "../../components/CustomButton";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const CancelOrderScreen = ({ navigation }) => {

    return (
        <SafeAreaView style={styles.mainContainer}>
            <ImageBackground
                style={styles.imageBgStyle}
                source={Images.Success}
            >
                <TouchableOpacity
                onPress={()=>navigation.goBack()}
                 style={{
                    width: 24,
                    height: 21,
                    position: 'absolute',
                    top: 20,
                    left: 20
                }}
                >
                    <Image
                        style={{
                            width: 24,
                            height: 21,
                            tintColor: colors.white,
                        }}
                        source={icons.CrossIcon} />
                </TouchableOpacity>
                <Text style={{
                    fontSize: 25,
                    fontFamily: Fonts.SemiBold,
                    color: colors.white,
                    textAlign: 'center',
                    width: 200,
                    alignSelf: 'center',
                }}>
                    {'Wait!'}
                </Text>
                <Text style={{
                    fontSize: 25,
                    fontFamily: Fonts.SemiBold,
                    color: colors.white,
                    textAlign: 'center',
                    width: 274,
                    alignSelf: 'center',
                    marginTop: 50
                }}>
                    {'Are you sure you want to cancel this order?!'}
                </Text>
            </ImageBackground>
            <CustomButton
                label="Yes, I want to cancel"
                onPress={() => navigation.navigate('RefundDetailsScreen')}
            />
            <TouchableOpacity style={{
                width: 235,
                height: 20,
                alignSelf: 'center',
                alignItems: 'center',
                borderBottomWidth: 1,
                borderBottomColor: colors.appYellow
            }}>
                <Text style={{
                    fontSize: 16,
                    fontFamily: Fonts.Regular,
                    color: colors.appYellow,

                }}>
                    {'No, I want to keep my order'}
                </Text>
            </TouchableOpacity>

        </SafeAreaView>
    )
}


export default CancelOrderScreen;