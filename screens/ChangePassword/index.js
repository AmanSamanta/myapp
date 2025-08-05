import React, { useState, useRef } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity } from "react-native";
import Toast from 'react-native-simple-toast'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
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

import { useSelector } from "react-redux";
import HeaderHome from "../../components/HeaderHome";
// API
import { changePasswordAPI } from '../../api/Methods/auth'

<<<<<<< HEAD
import { useSelector } from "react-redux";
import HeaderHome from "../../components/HeaderHome";

=======
>>>>>>> swapan-v1
const ChangePassword = ({ navigation }) => {
    const { userDetails } = useSelector(state => state.authToken)
    const [loading, setLoading] = useState(false)
    const [password, setPassword] = useState('')
    const [oldPassword, setOldPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [isShowPassword, setIsShowPassword] = useState(false)
    const [isOldPassword, setIsOldShowPassword] = useState(false)
    const [isShowConfrimPassword, setIsShowConfrimPassword] = useState(false)

    const inputCheck = () => {
        if (oldPassword.length < 8) {
            Toast.show('Password must be 8 characters')
        }
        else if (password.length < 8) {
            Toast.show("Password must be 8 characters")
        }
        else if (confirmPassword.length < 8) {
            Toast.show('Password must be 8 characters')
        }
        else {
            updatePassword()
        }
    }

    const updatePassword = async () => {
        try {
            setLoading(true)
            const response = await changePasswordAPI({
                oldpassword: oldPassword,
                password: password,
                confirm_password: confirmPassword,
                id: userDetails?.id
            })
            // console.log('changePassword API ====>>>', response.data);
            setLoading(false)
        } catch (error) {
            console.log('changePasswordAPI error===>>', error?.response?.data);
            setLoading(false)

        }
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
<<<<<<< HEAD
            <HeaderHome
=======
             <HeaderHome
>>>>>>> swapan-v1
                onPress={() => navigation.goBack()}
                heading={"Change Password"}
            />
            <KeyboardAwareScrollView>
                <View style={{ width: "90%", alignSelf: 'center', marginTop: 10, marginTop: 50 }}>
                    <Text style={styles.labelText}>
                        {'Enter your old password'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.inputContainerStyle}
                        secureTextEntry={!isOldPassword}
                        icon={isOldPassword ? icons.notShowPasswordIcon : icons.showPasswordIcon}
                        onPress={() => setIsOldShowPassword(!isOldPassword)}
                        secondButtonStyle={styles.eyeIconStyle}
                        iconStyle={{ tintColor: colors.placeholderColor }}
                        maxLength={25}
                        value={oldPassword}
                        onChangeText={(text) => setOldPassword(text)}
                        innerStyle={{ width: '90%' }}
                        placeholder={'Type a old password'}
                    />

                </View>
                <View style={{ width: "90%", alignSelf: 'center', marginTop: 10, marginTop: 40 }}>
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
                <View style={{ width: "90%", alignSelf: 'center', marginTop: 40 }}>
                    <Text style={styles.labelText}>
                        {'Confirm your new password'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.inputContainerStyle}
                        secureTextEntry={!isShowConfrimPassword}
                        icon={isShowConfrimPassword ? icons.notShowPasswordIcon : icons.showPasswordIcon}
                        onPress={() => setIsShowConfrimPassword(!isShowConfrimPassword)}
                        secondButtonStyle={styles.eyeIconStyle}
                        iconStyle={{ tintColor: colors.placeholderColor }}
                        maxLength={25}
                        value={confirmPassword}
                        onChangeText={(text) => setConfirmPassword(text)}
                        innerStyle={{ width: '90%' }}
                        placeholder={'Type your new password again'}
                    />
                </View>
            </KeyboardAwareScrollView>
            <CustomButton
                label={"Save"}
                onPress={() => inputCheck()}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default ChangePassword;