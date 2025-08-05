import React, { useState, useRef } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity } from "react-native";
import Toast from 'react-native-simple-toast'
// Files
import styles from "./styles";
import colors from "../../utils/colors";
import Fonts from "../../assets/Fonts/Index";

// Components
import AuthHeader from "../../components/Header";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import Loader from '../../components/Loader'

// API
import { ForgotPasswordAPI } from '../../api/Methods/auth'

const ForgotPassword = ({ navigation }) => {

    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')


    const inputCheck = () => {
        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (email === '') {
            Toast.show('Enter a email')
        }
        else if (reg.test(email) === false) {
            Toast.show("Enter a correct email")
        }
        else {
            forgotapi()
        }
    }

    const forgotapi = async () => {
        setLoading(true)
        try {

            const response = await ForgotPasswordAPI({
                email: email,
            })
            console.log('FORGOT PASSWORD API ====>>>', response.data);
            if (response.status == 200) {
                navigation.navigate('ForgotPasswordOTP',{
                    email: email,
                })
                // navigation.navigate('ChangePassword')
            }
            setLoading(false)

        } catch (error) {
            console.log('error===>>', error?.response?.data?.message);
            Toast.show(error?.response?.data?.message)
            setLoading(false)

        }
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <AuthHeader
                heading={"Forgot Password"}
            />
            <View  style={{
                    width:'70%',
                    marginHorizontal:20
                
                }}>
                <Text style={{
                    fontFamily:Fonts.Regular,
                    fontSize:16,
                    color:colors.Black
                }}>
                    {'Enter the Email or Phone Number associated with your Cheers account'}
                </Text>
            </View>
            <CustomInput
                mainStyle={styles.inputContainerStyle}
                placeholder={'Email'}
            value={email}
            onChangeText={val => setEmail(val)}
            />

            <CustomButton
                label={"Send a recovery link"}
                onPress={()=>inputCheck()}
            // onPress={() => navigation.navigate('ChangePassword')}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default ForgotPassword;