import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, ScrollView } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import Toast from 'react-native-simple-toast'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
// Files
import styles from './styles';
import Images from '../../assets/images'
import icons from "../../assets/icons";
import colors from "../../utils/colors";

// Components
import AuthHeader from "../../components/Header";
import CustomInput from '../../components/CustomInput'
import Loader from "../../components/Loader";
import CustomButton from "../../components/CustomButton";

import { useSelector } from "react-redux";

// API
import { GetUserProfileApi } from "../../api/Methods/auth";
import { UpdateEmailVerification } from "../../api/Methods/auth";
import HeaderHome from "../../components/HeaderHome";


const EditProfileScreen = ({ navigation, route }) => {
    const { userDetails } = useSelector(state => state.authToken)
    const isFocused = useIsFocused()
    const options = {
        opacity: 0.3,
        mediaType: 'image',
        quality: 0.1,
    }

    const callback = async response => {
        // console.log('my response=====>', response)s
        if (response.didCancel) {
            // console.log("User Cancelled Image Picker")
        }
        else if (response.error) {
            // console.log('ImagePicker Error: ', response.error);
        }
        else {
            const source = {
                uri: response.assets[0].uri,
                name: response.assets[0].fileName,
                type: response.assets[0].type,
            };
            setProfileImage(source)
        }
    }

    const [loading, setLoading] = useState(false)
    // const [userData, setUserData] = useState('')
    const [firstName, setFirstName] = useState(userDetails?.first_name)
    const [lasttName, setLastName] = useState(userDetails?.last_name)
    const [email, setEmail] = useState(userDetails?.email)
    const [phoneNo, setPhoneNo] = useState('')
    const [gender, setGender] = useState(userDetails?.gender)
    const [dateOfBirth, setDateOfBirth] = useState(userDetails?.dob)
    const [address, setAddress] = useState(userDetails?.address)
    const [city, setCity] = useState(userDetails?.city)
    const [state, setState] = useState(userDetails?.state)
    const [country, setCountry] = useState(userDetails?.country)
    const [zipCode, setZipCode] = useState(userDetails?.zip)
    const [profileImage, setProfileImage] = useState('')
    const [updateEmail, setUpdateEmail] = useState('')
    const [isVerified, setIsVerified] = useState(false)


    const showCamera = () => {
        launchCamera(options, callback);

    }
    const showLibrary = () => {
        // console.log('im here')
        launchImageLibrary(options, callback)
    }

    //================ EDIT Profile API ====================
    // const getProfileApi = async () => {

    //     try {
    //         setLoading(true)
    //         const response = await GetUserProfileApi()
    //         console.log('EDIT Profile API ===>>>', response.data?.data[0]);
    //         setUserData(response.data?.data[0])
    //         setEmail(response?.data?.data[0]?.email)
    //         setUpdateEmail(response?.data?.data[0]?.email)
    //         console.log("setUpdateEmail  ;';';';'';';", updateEmail);
    //         let name = response.data?.data[0]?.name?.split(' ')
    //         setFirstName(name[0])
    //         setLastName(name[1])
    //         setLoading(false)
    //     } catch (error) {
    //         console.log(" EDIT Profile API error ===== +++ >>>", error);
    //         setLoading(false)
    //     }
    // }

    useEffect(() => {
        //getProfileApi()
    }, [])

    //===================================================================


    const inputCheck = () => {
        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

        if (firstName === '') {
            Toast.show('Enter a FirstName')
        }
        if (lasttName === '') {
            Toast.show('Enter a LastName')
        }
        else if (email === '') {
            Toast.show('Enter an Email')
        }
        else if (reg.test(email) === false) {
            Toast.show("Enter a correct username")
        }
        else {
            if (email === isVerified) {
                enterPhoneNumber()
            }
            else {
                UpdateEmail()
            }
        }
    }

    const enterPhoneNumber = async () => {
        try {
            setLoading(true)

            const response = await UpdateProfileAPI({
                first_name: firstName,
                last_name: lasttName,
                email: email
            })
            console.log('UpdateProfileAPI API ====>>>', response.data);
            // if (response.status == 200) {
            //     dispatch(setToken(response?.data?.data?.token))

            //     navigation.dispatch(
            //         StackActions.replace('HomeStack')
            //     )
            // }
            setLoading(false)

        } catch (error) {
            console.log('error===>>', error?.response?.data);
            setLoading(false)

        }
    }

    //=================================================================
    const UpdateEmail = async () => {
        setLoading(true)
        try {

            const response = await UpdateEmailVerification({
                email: email
            })
            console.log('UpdateEmailVerification API ====>>>', response.data);
            if (response.status == 200) {
                navigation.navigate('SendOTPToCredentials', {
                    Email: email
                })
            }
        } catch (error) {
            console.log('UpdateEmailVerification error===>>', error?.response?.data);
        }
        finally {
            setLoading(false)
        }
    }



    return (
        <SafeAreaView style={styles.mainContainer}>
            <HeaderHome
                onPress={() => navigation.goBack()}
                heading={"Edit Account"}
            />

            {/* <TouchableOpacity style={styles.editiconView}>
                <Image style={styles.editprofilePic} source={icons.Edit} />
            </TouchableOpacity> */}
            <ScrollView style={styles.mainUserDataContainer}>
                <View style={styles.profilePicView}>
                    <Image style={styles.profilePic}
                        source={profileImage ? profileImage : Images.Profile}
                    //  source={profileImage ? profileImage : { uri: "https://appcrates.net/shout_out_backend/public/assets/userprofile/" + profiledata?.image }}
                    // source={Images.Profile}
                    />
                    <TouchableOpacity style={styles.editiconView}
                        onPress={() => {
                            showLibrary()
                            // showCamera()

                        }}
                    >
                        <Image style={styles.editprofilePic} source={icons.Edit} />
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'First Name'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'First Name'}
                        value={firstName}
                        onChangeText={(text) => setFirstName(text)}
                    />
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'Last Name'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'Last Name'}
                        value={lasttName}
                        onChangeText={(text) => setLastName(text)}
                    />
                </View>
                <View style={styles.verificationData}>
                    <View>
                        <Text style={styles.heading}>
                            {'Email'}
                        </Text>
                        <CustomInput
                            mainStyle={styles.emailInputMainStyle}
                            innerStyle={{ width: "80%" }}
                            placeholder={'Email'}
                            value={email}
                            onChangeText={(text) => setEmail(text)}
                        />
                    </View>
                    {isVerified ?
                        <View style={styles.verifiedView}>
                            <Text style={styles.verifiedText}>
                                {'Verified'}
                            </Text>
                        </View>
                        : null
                    }
                </View>
                <View style={styles.verificationData}>
                    <View>
                        <Text style={styles.heading}>
                            {'Phone '}
                        </Text>
                        <CustomInput
                            mainStyle={styles.emailInputMainStyle}
                            innerStyle={{ width: "70%" }}
                            placeholder={'Phone No.'}
                            value={userDetails?.mobile_no}
                            onChangeText={(text) => setPhoneNo(text)}
                        />
                    </View>
                    <View style={styles.verifiedView}>
                        <Text style={styles.verifiedText}>
                            {'Verified'}
                        </Text>
                    </View>
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'Gender'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'Gender'}
                        value={gender}
                        onChangeText={(text) => setGender(text)}
                    />
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'Date of Birth'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'Date of Birth'}
                        value={dateOfBirth}
                        onChangeText={(text) => setDateOfBirth(text)}
                    />
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'Address'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'Address'}
                        value={address}
                        onChangeText={(text) => setAddress(text)}
                    />
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'City'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'City'}
                        value={city}
                        onChangeText={(text) => setCity(text)}
                    />
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'State'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'State'}
                        value={state}
                        onChangeText={(text) => setState(text)}
                    />
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'Country'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'Country'}
                        value={country}
                        onChangeText={(text) => setCountry(text)}
                    />
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={styles.heading}>
                        {'Zip Code'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.emailInputMainStyle}
                        innerStyle={{ width: "70%" }}
                        placeholder={'Zip Code'}
                        value={zipCode}
                        onChangeText={(text) => setZipCode(text)}
                    />
                </View>
                <CustomButton
                    label={"Update"}
                    onPress={() => inputCheck()}
                />
                {/* </View> */}
            </ScrollView>
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default EditProfileScreen;