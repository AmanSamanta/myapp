import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, FlatList } from "react-native";
import { useIsFocused } from "@react-navigation/native";

// Files
import styles from "./styles";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import icons from "../../assets/icons";

// Global Images
import Images from "../../assets/images";

// Components
import Loader from "../../components/Loader";
import CustomButton from "../../components/CustomButton";
import PopUp from '../../components/PopUp'

// API
import { GetUserProfileApi } from "../../api/Methods/auth";


import { useDispatch, useSelector } from 'react-redux';
import { GuestUser, logoutUser, UserDetails } from "../../Redux/actions";

const ProfileScreen = ({ navigation }) => {

    const dispatch = useDispatch()
    const isFocused = useIsFocused()
    const { isGuestUser, userDetails } = useSelector(state => state.authToken)
    // const [userDetails, setUserDetails] = useState('')
    const [loading, setLoading] = useState(false)
    const [notiModal, setNotiModal] = useState(false)

    useEffect(() => {
        getUserProfile()
    }, [])

    //====================== UserProfile ==============================
    const getUserProfile = async () => {
        setLoading(true)
        try {
            const response = await GetUserProfileApi({
                id: userDetails?.id
            })
            // console.log('getUserProfile response===>>', response?.data);
            dispatch(UserDetails(response?.data?.user))
        } catch (error) {
            console.log('getUserProfile erroor===>>', error);
        } finally {
            setLoading(false)
        }
    }
    //===================================================================

    const profileComponents = [
        {
            id: 1,
            Image: icons.Order,
            Bookmark: 'Orders'
        },
        {
            id: 2,
            Image: icons.Wallet,
            Bookmark: 'Wallet'
        },
        // {
        //     id: 3,
        //     Image: icons.Help,
        //     Bookmark: 'Help'
        // },
        {
            id: 4,
            Image: icons.Privacy,
            Bookmark: 'Privacy'
        },
        {
            id: 5,
            Image: icons.Refunds,
            Bookmark: 'Refunds'
        },
        {
            id: 6,
            Image: icons.Privacy,
            Bookmark: 'Change Password'
        },
        {
            id: 7,
            Image: icons.Privacy,
            Bookmark: 'Delete Account'
        },
    ]

    const onItemPress = (screenName) => {
        //console.log('screenName===>>>', screenName);
        if (screenName === 'Orders') {
            navigation.navigate('OrdersScreen')
        }
        else if (screenName === 'Privacy') {
            navigation.navigate('WebViewScreen')
        }
        else if (screenName === 'Refunds') {
            navigation.navigate('RefundScreen')
        }
        else if (screenName === 'Change Password') {
            navigation.navigate('ChangePassword')
        }
        else if (screenName === 'Delete Account') {
            navigation.navigate('DeleteAccountScreen')
        }
        else {
            alert("This screen not exist")
        }
    }

    const renderItem = ({ item, index }) => {
        return (
            <View style={styles.PaymentView}>
                <TouchableOpacity style={styles.PaymentView}
                    onPress={() => onItemPress(item?.Bookmark)}
                >
                    <View style={styles.iconView}>
                        <Image style={styles.mastercardIcon} source={item.Image} />
                    </View>
                    <View style={styles.paymentTextview}>
                        <View>
                            <Text style={styles.creditText}> {item.Bookmark} </Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
        )
    }


    return (
        <SafeAreaView style={styles.mainContainer}>
            <View style={{ width: '100%', alignSelf: 'center', }}>
                <View style={styles.profileMainContainer}>
                    <TouchableOpacity style={styles.profileImgView}
                    >
                        <Image style={{ width: 70, height: 70 }} source={Images.Profile} />
                    </TouchableOpacity>
                    <View style={{ marginLeft: 10 }}>
                        {userDetails ?
                            <Text style={{
                                fontSize: 24,
                                fontFamily: Fonts.Medium,
                                color: colors.Black
                            }}>
                                {userDetails?.first_name + " " + userDetails?.last_name}
                            </Text>
                            :
                            <Text style={{
                                fontSize: 24,
                                fontFamily: Fonts.Medium,
                                color: colors.Black
                            }}>
                                {"Guest User"}
                            </Text>
                        }
                        {userDetails ?
                            <TouchableOpacity
                                onPress={() => navigation.navigate('EditProfile')}
                            >
                                <Text style={{
                                    fontSize: 16,
                                    fontFamily: Fonts.Medium,
                                    color: colors.appYellow
                                }}>
                                    {'Edit Account'}
                                </Text>
                            </TouchableOpacity>
                            :
                            null
                        }

                    </View>
                </View>
                {userDetails ?
                    <FlatList
                        style={styles.flatlistView}
                        showsVerticalScrollIndicator={false}
                        data={profileComponents}
                        renderItem={renderItem}
                    />
                    : null
                }

            </View>
            {!userDetails ?
                <CustomButton
                    style={{ marginTop: 420 }}
                    label={"Sign Up"}
                    onPress={() => {
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'LoginScreen' }],
                        })
                        dispatch(logoutUser())
                    }}
                /> : null}
<<<<<<< HEAD
            {!isGuestUser === false ?
=======
            {!userDetails ?
>>>>>>> swapan-v1
                <CustomButton
                    label={"Login"}
                    onPress={() => {
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Login' }],
                        })
                        dispatch(logoutUser())
                    }}
                /> : null}
<<<<<<< HEAD
            {isGuestUser === false ?
=======
            {!userDetails ?
>>>>>>> swapan-v1
                <CustomButton
                    label={"Log Out"}
                    onPress={() => {
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'AuthStack' }],
                        })
                        dispatch(logoutUser())
                    }}
                /> : null}
            <PopUp
                visible={notiModal}
                onAllowPress={() => {
                    setNotiModal(false)
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'Login' }],
                    })
                }}
                onOKPress={() => {
                    setNotiModal(false)
                    dispatch(GuestUser(false))
                    setTimeout(() => {
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Login' }],
                        })

                    }, 200)
                }}
                // NotiIcon={Images.NotificationIcon}
                NotiText={'Please Login first to perform any activity'}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}


export default ProfileScreen;