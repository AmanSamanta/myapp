import React, { useState } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, Image } from "react-native";

import Toast from "react-native-simple-toast";


// Files
import styles from "./styles";
import CustomButton from '../../components/CustomButton'
import Locations from "../Locations";
import AdjustingPin from "../AdjustingPin";
import Loader from "../../components/Loader";

import { InsertLocationAPI } from "../../api/Methods/auth";

const UnavailableLocation = ({ navigation }) => {
    const [isVisible, setIsVisible] = useState(false)
    const [isAdjustingPin, setIsAdjustingPin] = useState(false)
    const [coordinates, setCoordinates] = useState('')
    const [address, setAddress] = useState('')
    const [loading, setLoading] = useState(false)

    const SetLocation = async () => {

        let latitude = coordinates?.latitude
        let stringLatitude = latitude.toString()

        let longitude = coordinates?.longitude
        let stringLongitude = longitude.toString()

        setLoading(true)
        try {
            console.log('response ===>>', response);
            const response = await InsertLocationAPI({
                address: address,
                latitude: stringLatitude,
                longitude: stringLongitude,
                type: "other",
            })
            if (response?.status === 200) {
                Toast.show(response?.data?.message)
                console.log('response?.status ===>>', response?.status);
                setIsVisible(false)
                navigation?.navigate('PaymentMethod')

            }

        } catch (error) {
            console.log('error===>>', error?.response?.data);
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <View style={styles.innerContainer}>
                <Text style={styles.findDrinkText}>{"Sorry, we're not in your location yet, but coming soon!"}</Text>
                <Text style={styles.findDrinkDesc}>{"We’re not operating in XXXXXXXXX right now, but we will notify you when we are! Join our mailing list to get updated information about our locations straight to your inbox!"}</Text>
            </View>

            <CustomButton
                label={"Join Mailing List"}
                onPress={() => setIsVisible(true)}
            />

            <Locations
                onOpenAdjustPin={() => {
                    setIsVisible(false)
                    setIsAdjustingPin(true)
                }}
                onClose={() => {
                    setIsVisible(false)
                    //setIsAdjustingPin(true)
                    // navigation.navigate('AddCreditDebitCard')
                }}
                navigation={navigation}
                isVisible={isVisible}
                coordinates={coordinates}
                onConfirmPress={() => SetLocation()}
                value={address}
                onChangeText={(text) => setAddress(text)}
            />

            <AdjustingPin
                nevigateToPaymentScreen={() => {
                    setIsAdjustingPin(false)
                    setIsVisible(true)
                    // navigation.navigate('PaymentMethod')
                }}
                isAdjustingPin={isAdjustingPin}
                onClose={() => {
                    setIsAdjustingPin(false)
                }}
                onDrag={(value) => {
                    setCoordinates(value)
                }}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default UnavailableLocation