import { useIsFocused } from "@react-navigation/native";
import React, { useEffect } from "react";
import { View, Text, SafeAreaView, Image } from "react-native";
import { useSelector } from "react-redux";
//Files Import
import styles from "./styles";
import images from '../../assets/images/index'


const OpeningScreen = ({ navigation }) => {

    const isFocused = useIsFocused()
    const { userDetails } = useSelector(state => state.authToken)

    useEffect(() => {
        setTimeout(() => {
            if (userDetails) {
                // console.log('If splash');
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'HomeStack' }],
                })
            } else {
                // console.log('else splash');
                navigation.replace("AuthStack")
            }
        }, 3000)
    }, [userDetails])

    return (
        <SafeAreaView style={styles.mainContainer}>
            <View style={{
                width: '90%',
                // height: 200,
                alignSelf: 'center',
                justifyContent:'center'
            }}>
                <Image style={{width:"100%",height:190}} source={images.SplashLogo} />
            </View>
        </SafeAreaView>
    )
}


export default OpeningScreen;

