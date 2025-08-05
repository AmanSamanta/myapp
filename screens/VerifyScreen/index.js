import React, { useRef, useState } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity } from "react-native";
import Toast from 'react-native-simple-toast'

// Files
import styles from './styles';

// Components
import AuthHeader from "../../components/Header";
import OTPInput from "../../components/OTPInput";
import CustomButton from "../../components/CustomButton";
import dismissKeyboard from "react-native/Libraries/Utilities/dismissKeyboard";
import Loader from "../../components/Loader";

// API
import {
    verifyMobileOTP,
    MobileNumberAPI,
} from "../../api/Methods/auth";


const VerifyScreen = ({ navigation, route }) => {

    const { code, phoneNo } = route?.params

    const otpRef = useRef()

    const [otp, setOtp] = useState('')
    const [loading, setLoading] = useState(false)

    const enterOtp = async () => {
        try {
            setLoading(true)

            const response = await verifyMobileOTP({
                countryCode: code,
                contactNo: phoneNo,
                otp: otp
            })
            console.log('response====>>>', response.data);
            if (response.status == 200) {
                navigation.navigate("RegistrationScreen", {
                    customerId: response.data?.data?.customerId
                })
            }
            setLoading(false)

        } catch (error) {
            console.log('error===>>', error?.response?.data);
            Toast.show(error?.response?.data?.message)
            setLoading(false)

        }
    }

    const resendPhoneNumberOTP = async () => {
        try {
            setLoading(true)

            const response = await MobileNumberAPI({
                countryCode: code,
                contactNo: phoneNo
            })
            console.log('response====>>>', response.data);
            if (response.status == 200) {
                Toast.show(response?.data?.message)
            }
            setLoading(false)

        } catch (error) {
            console.log('error===>>', error);
            Toast.show(error?.response?.data?.message)
            setLoading(false)
        }
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <AuthHeader
                onPress={() => navigation.goBack()}
                heading={"Verify mobile number"}
                subHeading={"Enter the code sent to " + phoneNo}
            />
            <OTPInput
                ref={otpRef}
                onComplete={(code) => {
                    //  alert(code)
                    if (code.length >= 5) {
                        setOtp(code)
                        dismissKeyboard()
                    }
                }}
            />
            <View style={styles.resendRowContainer}>
                <Text style={styles.resendCode}>Didn’t recieve a code? </Text>
                <TouchableOpacity
                    onPress={() =>
                        //alert('in progress')
                        resendPhoneNumberOTP()
                    }>
                    <Text style={styles.resendText}>Resend it</Text>
                </TouchableOpacity>
            </View>
            <CustomButton
                label={"Continue"}
                // onPress={() => navigation.navigate('RegistrationScreen')}
                onPress={() => enterOtp()}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default VerifyScreen;