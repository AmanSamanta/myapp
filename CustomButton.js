import React from 'react';
import { StyleSheet, TouchableOpacity, Text, Image } from 'react-native';

import colors from '../utils/colors';
import Fonts from '../assets/Fonts/Index';

const CustomButton = (props) => {
    return (
        <TouchableOpacity
            {...props}
            disabled={props.disabled}
            onPress={props.onPress}
            style={[styles.buttonContainer, props.style]}>
            <Text style={[styles.buttonText, props.textStyle]}>
                {props.label}
            </Text>
        </TouchableOpacity>
    )
}

export default CustomButton;

const styles = StyleSheet.create({
    buttonContainer: {
        backgroundColor: colors.MainHeadingTextColor,
        color: 'white',
        width: '90%',
        height: 55,
        borderColor: colors.MainHeadingTextColor,
        borderWidth: 1,
        justifyContent: 'center',
        alignSelf: 'center',
        alignItems:'center',
        alignContent: 'center',
        borderRadius: 10,
        marginTop:'auto',
        marginBottom:20
    },
    buttonText: {
        textAlign: 'center',
        color: colors.white,
        fontSize:20,
        fontFamily:Fonts.Bold,
    }
})