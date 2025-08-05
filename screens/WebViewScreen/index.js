import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, Image, Modal } from "react-native";

// Files
import styles from './styles';
import Fonts from "../../assets/Fonts/Index"
import colors from "../../utils/colors";

// Components
import CustomButton from '../../components/CustomButton'
import CustomInput from '../../components/CustomInput'
import AuthHeader from "../../components/Header";
import Loader from '../../components/Loader'

import { WebView } from 'react-native-webview';

const WebViewScreen = ({ navigation, route }) => {
    
    return (
        <SafeAreaView style={styles.mainContainer}>
            <AuthHeader
                onPress={() => navigation.goBack()}
                heading={"Privacy Policy"}
            />
            <View style={{
                width: '99%',
                flex: 1}}>
                <WebView
                    source={{ uri:'https://cheersdev.in/privacy'}}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    startInLoadingState={true}/>
            </View>
        </SafeAreaView>
        
    )
}

export default WebViewScreen;