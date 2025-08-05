import React, { useState } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, Touchable } from "react-native";
import { StackActions } from "@react-navigation/native";
// Files
import styles from "./styles";

// Global icons
import icons from "../../assets/icons";

// Components
import AuthHeader from "../../components/Header";
import CustomButton from "../../components/CustomButton";
import { useDispatch } from "react-redux";
import { Initialinfo } from "../../Redux/actions";

const PushNotifications = ({ navigation }) => {

    const dispatch = useDispatch()

    return (
        <SafeAreaView style={styles.mainContainer}>
            <TouchableOpacity style={styles.skipTextView}>
                <Text style={styles.skipText}>{'Skip'}</Text>
            </TouchableOpacity>
            <AuthHeader
                heading={'Always know your order status'}
                subHeading={'Enabling push notifications allows you to recieve updates on your order. Occasionally, you may also recieve promotional offers, recommendations, or coupons. And don’t worry- you can always change this in Settings.'}
            />
            <CustomButton
                label="Enable push notifications"
                onPress={() => {
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'HomeStack' }],
                    })
                }}

            // onPress={() => navigation.navigate('PushNotifications')}
            />

        </SafeAreaView>
    )
}


export default PushNotifications;