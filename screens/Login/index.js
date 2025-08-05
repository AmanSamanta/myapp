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
import Loader from '../../components/Loader'

// API
import { LoginAPI } from "../../api/Methods/auth";
import { GetALLAddress } from "../../api/Methods/auth";


// Redux 
import { useDispatch } from 'react-redux'
import { GuestUser, setToken, UserDetails } from "../../Redux/actions";


const Login = ({ navigation }) => {

    const dispatch = useDispatch()
    const [username, setusername] = useState('')
    const [loading, setLoading] = useState(false)
    const [password, setPassword] = useState('')
    const [isShowPassword, setIsShowPassword] = useState(false)
    const [getAddress, setGetAddress] = useState('')


    const inputCheck = () => {
        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (username === '') {
            Toast.show('Enter a username or Phone No.')
        }
        else if (reg.test(username) === false) {
            Toast.show("Enter a correct username")
        }
        else if (password.length < 8) {
            Toast.show('Password must be 8 characters')
        }
        else {
            enterPhoneNumber()
        }
    }

    const enterPhoneNumber = async () => {
        setLoading(true)
        try {
            const response = await LoginAPI({
                username: username,
                password: password
            })
            // console.log('LOGIN API ====>>>', response?.data);
            //console.log('response status==>>>', response?.status);
            if (response.data?.error === 0) {
                dispatch(GuestUser(false))
<<<<<<< HEAD
                dispatch(UserDetails(response?.data?.data))

=======
                dispatch(setToken(response?.data?.data?.user?.id))
                dispatch(UserDetails(response?.data?.data))
                
>>>>>>> swapan-v1
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'HomeStack' }],
                })
                //    setTimeout(async () => {
                //     let res = await getaddress();
                //     //console.log('res -- ',res)
                //     //console.log(getAddress.length)
                //     if(res){
                //         navigation.reset({
                //             index: 0,
                //             routes: [{ name: 'HomeStackFT' }],
                //         })
                //     }
                //     else{
                //         navigation.navigate("FindDrinks")
                //     }
                //    }, 300);

            }
        } catch (error) {
            console.log('error===>>', error?.response?.data);
            Toast.show(error?.response?.data?.message)
        }
        finally {
            setLoading(false)
        }
    }
    //====================== GetALLAddress API ==========================
    const getaddress = async () => {
        setLoading(true)
        try {
            const response = await GetALLAddress()
            console.log('response GetALLAddress ---', response.data?.data)
            setGetAddress(response.data?.data)
            setLoading(false)
            if (response && response.data && response.data.data && response.data.data[0]) {
                return 1
            }
            else {
                return 0
            }

        } catch (error) {
            console.log("error===>>>", error);
            setLoading(false)
            return 0
        }
    }
    //=====================================================================

    return (
        <SafeAreaView style={styles.mainContainer}>
            <AuthHeader
                heading={"Log-in"}
            />
            <View style={{ width: "90%", alignSelf: 'center' }}>
                <Text style={styles.labelText}>
                    {'Email'}
                </Text>
                <CustomInput
                    mainStyle={styles.inputContainerStyle}
                    value={username}
                    onChangeText={val => setusername(val)}
                    innerStyle={{ width: '90%' }}
                    placeholder={'Email'}
                />
            </View>
            <View style={{ width: "90%", alignSelf: 'center', marginTop: 30 }}>
                <Text style={styles.labelText}>
                    {'Password'}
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
                    placeholder={'Password'}
                    onChangeText={(text) => setPassword(text)}
                    innerStyle={{ width: '90%' }}
                />
            </View>
            <TouchableOpacity style={{
                width: '90%',
                alignItems: 'flex-end',
                alignSelf: 'center',
                marginTop: 10
            }}
                onPress={() => navigation.navigate('ForgotPassword')}

            >
                <Text style={styles.labelText}>
                    {'Forgot Password?'}
                </Text>
            </TouchableOpacity>

            <CustomButton
                label={"Login"}
                onPress={() => inputCheck()}
            />
            <CustomButton
                style={{ marginTop: 10 }}
                label={"Sign Up"}
                onPress={() => {
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'LoginScreen' }],
                    })
                }}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default Login;