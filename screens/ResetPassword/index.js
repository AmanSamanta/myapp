import React, { useState, useRef } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity } from "react-native";
import Toast from 'react-native-simple-toast'
// Files
import styles from "./styles";
import icons from "../../assets/icons";
import colors from "../../utils/colors";

// Components
import AuthHeader from "../../components/Header";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import CountryPicker from '../../components/CountryPicker'
import Loader from '../../components/Loader'

// API
import { ResetPasswordAPI } from "../../api/Methods/auth";

 
const ResetPassword = ({ navigation, route }) => {

    const {CustomerId} =route?.params || ''
    console.log("CustoemrIDDDDDDD == = == == ", CustomerId)

    const [loading, setLoading] = useState(false)
    const [password, setPassword] = useState('')
    const [isShowPassword, setIsShowPassword] = useState(false)

    const inputCheck = () => {
        if (password.length < 8) {
            Toast.show('Password must be 8 characters')
        }
        else {
            updatePassword()
        }
    }

    const updatePassword = async () => {
        try {
            setLoading(true)

            const response = await ResetPasswordAPI({
                cutomerId:CustomerId,
                password: password
            })
            console.log('ResetPassword API ====>>>', response.data);
            if(response.status === 200) {
                navigation.navigate('Login')
            }
            setLoading(false)

        } catch (error) {
            console.log('ResetPassword error===>>', error?.response?.data);
            Toast.show(error?.response?.data?.message)
            setLoading(false)

        }
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <TouchableOpacity style={{
                width:50,
                height:50,
                justifyContent:'center',
                alignItems:'center',
                // backgroundColor:'red'
            }}
            onPress={()=>navigation.goBack()}
            >
                <Image style={{
                    width:50,
                    height:30
                }} source={icons.backIcon} />
            </TouchableOpacity>
            <AuthHeader
                heading={"Reset Password"}
            />
            <View style={{ width: "90%", alignSelf: 'center', marginTop: 10 ,marginTop: 40 }}>
                <Text style={styles.labelText}>
                    {'Enter your new password'}
                </Text>
                <CustomInput
                    mainStyle={styles.inputContainerStyle}
                    secureTextEntry={!isShowPassword}
                    icon={isShowPassword ? icons.notShowPasswordIcon : icons.showPasswordIcon}
                    onPress={() => setIsShowPassword(!isShowPassword)}
                    secondButtonStyle={styles.eyeIconStyle}
                    iconStyle={{ tintColor: colors.placeholderColor }}
                    maxLength={25}
                    value={password}
                    onChangeText={(text) => setPassword(text)}
                    innerStyle={{ width: '90%' }}
                    placeholder={'Type a new password'}
                />
               
            </View>
            <CustomButton
                label={"Save"}
            onPress={() => inputCheck()}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default ResetPassword;