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
import { matchCode } from "../../api/Methods/auth";


const ForgotPasswordOTP = ({ navigation, route }) => {

    const email = route?.params?.email || ''
    console.log("EMAIL === === >>>>", email);
    const otpRef = useRef()

    const [otp, setOtp] = useState('')
    const [loading, setLoading] = useState(false)


    const enterOtp = async () => {
        try {
            setLoading(true)

            const response = await matchCode({
                email: email,
                otp: otp
            })
            console.log('response====>>>', response.data?.data?.customerId);
            if (response.status == 200) {
                navigation.navigate("ResetPassword",{
                    CustomerId: response.data?.data?.customerId
                })
            }
            setLoading(false)

        } catch (error) {
            console.log('error===>>', error?.response?.data);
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
                }
                }
            />
            <TouchableOpacity style={styles.resendRowContainer}
                onPress={() => alert('in progress')}
            >
                <Text style={styles.resendCode}>Didn’t recieve a code? <Text style={styles.resendText}>Resend it</Text></Text>
            </TouchableOpacity>
            <CustomButton
                label={"Continue"}
                onPress={() => enterOtp()}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default ForgotPasswordOTP;