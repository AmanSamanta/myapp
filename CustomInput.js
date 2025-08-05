
import React from "react";
import { TextInput, StyleSheet, View, Image, TouchableOpacity, Text } from "react-native";
import colors from "../utils/colors";

const CustomInput = (props) => {

    return (
        <View style={[styles.inputContainerStyle, props.mainStyle]}>
            {props.fileIcon &&
                <TouchableOpacity
                    onPress={props.openFile}
                    disabled={props.fileButtonDisabled}
                >
                    <Image
                        source={props.fileIcon}
                        style={[styles.icon, props.fileIconStyle]}
                    />
                </TouchableOpacity>
            }
            <TextInput
                {...props}
                style={[styles.textInput, props.innerStyle]}
                keyboardType={props.keyboardType}
                placeholderTextColor={colors.placeholderColor}

            />

            {props.icon &&
                <TouchableOpacity
                    style={props.secondButtonStyle}
                    onPress={props.onPress}
                >
                    <Text
                        style={props.textStyle}
                    >{props.buttonText}</Text>
                    <Image
                        source={props.icon}
                        style={[styles.icon, props.iconStyle]}
                    />
                </TouchableOpacity>}
        </View>
    )
}

const styles = StyleSheet.create({
    inputContainerStyle: {
        borderRadius: 5,
        alignSelf: 'center',
        width: "90%",
        height: 42,
        flexDirection: 'row',
        backgroundColor: colors.appInputColor,
        paddingHorizontal:5
    },
    textInput: {
        fontSize: 16,
        borderRadius: 8,
        justifyContent: 'center',
        marginLeft: 10,
        color: colors.Black,
        width:"98%"
    },
    icon: {
        width: 17.86,
        height: 17.49,
        resizeMode: 'contain',
        tintColor: colors.Black

    },
    fileIconStyle: {
        width: 24,
        height: 24,
        resizeMode: 'contain'
    }
})

export default CustomInput;