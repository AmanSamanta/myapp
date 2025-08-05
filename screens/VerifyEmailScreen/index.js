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
    verifyEmailOTP,
    UpdateEmailVerification,
} from "../../api/Methods/auth";


// Redux 
import { useDispatch } from 'react-redux'
import { GuestUser, setToken } from "../../Redux/actions"; 

const VerifyEmailScreen = ({ navigation, route }) => {

    const dispatch = useDispatch()
    const email = route?.params?.email || ''
    const password = route?.params?.password || ''
    const otpRef = useRef()

    const [otp, setOtp] = useState('')
    const [loading, setLoading] = useState(false)


    const enterOtp = async () => {
        try {
            setLoading(true)

            const response = await verifyEmailOTP({
                email: email,
                otp: otp,
                password: password
            })
            console.log('response====>>>', response.data);
            if (response.status == 200) {
                dispatch(GuestUser(false))
                dispatch(setToken(response?.data?.data?.token))
                
                navigation.navigate("DateOfBirthScreen", {
                    Email: email
                })
            }
            setLoading(false)

        } catch (error) {
            console.log('error===>>', error);
            Toast.show(error?.response?.data?.message)
            setLoading(false)

        }
    }

    const resendEmailOtp = async () => {
        try {
            setLoading(true)
            const response = await UpdateEmailVerification({
                email: email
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
                heading={"Verify your mail"}
                subHeading={`Enter the code sent to ${email}`}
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
                        resendEmailOtp()
                    }>
                    <Text style={styles.resendText}>Resend it</Text>
                </TouchableOpacity>
            </View>
            <CustomButton
                label={"Continue"}
                onPress={() => enterOtp()}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default VerifyEmailScreen;