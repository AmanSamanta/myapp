import React, { useState } from "react";
import { View, Text, SafeAreaView } from "react-native";
import Toast from "react-native-simple-toast";
// Files
import styles from "./styles";

// Global icons
import icons from "../../assets/icons";

// Components
import AuthHeader from "../../components/Header";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput"
import colors from "../../utils/colors";
import Loader from "../../components/Loader";

//API
import { RegisterEmail } from '../../api/Methods/auth'

const RegistrationScreen = ({ navigation,route }) => {
    
    const customerID = route?.params?.customerId

    const [firstname, setFirstname] = useState('')
    const [lastname, setLastname] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isShowPassword, setIsShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)



    const inputCheck = () => {
        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (firstname === '') {
            Toast.show('Enter a firstname')
        }
        else if (lastname === '') {
            Toast.show('Enter a lastname')
        }
        else if (email === '') {
            Toast.show('Enter a Email')
        }
        else if (reg.test(email) === false) {
            Toast.show("Enter a correct Email")
        }
        else if (password === '') {
            Toast.show("Password is required")
        }
        else if (password.length < 6) {
            Toast.show("Password more then 6 Characters")
        }
        else {
            registration()
        }
    }

    const registration = async () => {
        try {
            setLoading(true)
            const response = await RegisterEmail({
                customerId: customerID,
                email: email,
                first_name: firstname,
                last_name: lastname,
                password: password
            })
            console.log('response====>>>', response.data);
            if (response.status == 200) {
                navigation.navigate("VerifyEmailScreen",{
                    email: email,
                    password: password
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
                heading={"Welcome to Cheers"}
                subHeading={"Please provide a few more details"}
            />
            <View style={styles.inputRowContainer}>
                <View style={styles.inputOuterContainer}>
                    <Text style={styles.labelText}>{"First Name"}</Text>
                    <CustomInput
                        mainStyle={[styles.inputMainStyle, { marginLeft: 10 }]}
                        placeholder={"John"}
                        maxLength={23}
                        value={firstname}
                        onChangeText={val => setFirstname(val)}
                    />
                </View>
                <View style={styles.inputOuterContainer}>
                    <Text style={styles.labelText}>{"Last Name"}</Text>
                    <CustomInput
                        mainStyle={[styles.inputMainStyle, { marginRigt: 10 }]}
                        placeholder={"Doe"}
                        maxLength={15}
                        value={lastname}
                        onChangeText={val => setLastname(val)}
                    />
                </View>
            </View>
            <View style={styles.emailInputOuterContainer}>
                <Text style={styles.labelText}>{"Email"}</Text>
                <CustomInput
                    mainStyle={styles.emailInputMainStyle}
                    placeholder={"doe@john.com"}
                    maxLength={35}
                    value={email}
                    onChangeText={(text) => setEmail(text)}
                />
            </View>
            <View style={styles.emailInputOuterContainer}>
                <Text style={styles.labelText}>{"Password"}</Text>
                <CustomInput
                    mainStyle={styles.emailInputMainStyle}
                    innerStyle={{ width: '85%' }}
                    placeholder={"xxxxxxxx"}
                    secureTextEntry={!isShowPassword}
                    icon={!isShowPassword ? icons.notShowPasswordIcon : icons.showPasswordIcon}
                    onPress={() => setIsShowPassword(!isShowPassword)}
                    secondButtonStyle={styles.eyeIconStyle}
                    iconStyle={{ tintColor: colors.placeholderColor }}
                    maxLength={25}
                    value={password}
                    onChangeText={(text) => setPassword(text)} ƒ
                />
            </View>
            <CustomButton
                label="Continue"
                onPress={() => inputCheck()}
            // onPress={() => navigation.navigate('VerifyEmailScreen', { email: email })}
            />
                <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}


export default RegistrationScreen;