import React, { useState, useRef } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity } from "react-native";
import Toast from 'react-native-simple-toast'
// Files
import styles from "./styles";
import icons from "../../assets/icons";

// Components
import AuthHeader from "../../components/Header";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import CountryPicker from '../../components/CountryPicker'
import Loader from '../../components/Loader'

// API
import { MobileNumberAPI } from '../../api/Methods/auth'


const LoginScreen = ({ navigation }) => {

    const pickerRef = useRef();

    const [selectCountry, setSelectCountry] = useState({
        id: '6',
        Image: icons.flagIcon,
        code: '+1',
        countryName: 'USA'
    })
    const [isVisible, setIsVisible] = useState(false)
    const [phoneNo, setPhoneNo] = useState('')
    const [loading, setLoading] = useState(false)


    const DATA = [
        // {
        //     id: '1',
        //     Image: icons.pakistanIcon,
        //     code: '+92',
        //     countryName: 'Pakistan'
        // },
        // {
        //     id: '2',
        //     Image: icons.flagIcon,
        //     code: '+1',
        //     countryName: 'USA'
        // },
        // {
        //     id: '3',
        //     Image: icons.flagIcon,
        //     code: '+91',
        //     countryName: 'India'
        // },
        // {
        //     id: '4',
        //     Image: icons.flagIcon,
        //     code: '+965',
        //     countryName: 'Kwait'
        // },
        // {
        //     id: '5',
        //     Image: icons.flagIcon,
        //     code: '+365',
        //     countryName: 'America'
        // },
        {
            id: '6',
            Image: icons.flagIcon,
            code: '+1',
            countryName: 'USA'
        },
    ]
    const inputCheck = () => {
        // let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (phoneNo === '') {
            Toast.show('Enter a Phone No.')
        }
       else if (phoneNo.length <=9) {
            Toast.show('Enter a Valid Phone No.')
        }
        else {
            enterPhoneNumber()
        }
    }

    const enterPhoneNumber  = async () => {
        try {
            setLoading(true)

            const response = await MobileNumberAPI({
                countryCode: selectCountry?.code,
                contactNo: phoneNo
            })
            console.log('response====>>>', response.data);
            if (response.status == 200) {
                navigation.navigate("VerifyScreen",{
                    code:selectCountry?.code,
                    phoneNo:phoneNo
                })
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
                heading={"Enter your phone number"}
                subHeading={"Login or sign up to place your order"}
            />
            <View style={styles.rowContainer}>
                <View style={styles.pickerContainer}>
                    <Image
                        resizeMode="contain"
                        style={styles.flagIconStyle}
                        source={selectCountry ? selectCountry?.Image : icons.flagIcon}
                    />
                    {/* <TouchableOpacity
                        style={styles.iconContainer}
                        onPress={() => setIsVisible(true)}
                    >
                        <Image
                            style={{ width: '100%', height: '100%', }}
                            resizeMode='contain'
                            source={icons.arrowDownIcon}
                        />
                    </TouchableOpacity> */}
                </View>

                <CustomInput
                    mainStyle={styles.inputContainerStyle}
                    placeholder={"Enter phone no."}
                    value={phoneNo}
                    onChangeText={val => setPhoneNo(val)}
                    keyboardType="numeric"
                    returnKeyType='done'
                />


            </View>

            <CustomButton
                label={"Continue"}
                // onPress={() => navigation.navigate('VerifyScreen')}
                onPress={() => inputCheck()}
            />
            <CountryPicker
                isVisible={isVisible}
                data={DATA}
                onPress={() => setIsVisible(false)}
                onCountryPress={(itemDetails) => {
                    setIsVisible(false)
                    setSelectCountry(itemDetails)
                }}
            />
                <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default LoginScreen;