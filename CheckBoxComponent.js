import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import CheckBox from '@react-native-community/checkbox';

import colors from "../utils/colors";
import Fonts from "../assets/Fonts/Index";

const CheckBoxComponent = (props) => {

    const { onClick = () => { }, Checked = false } = props

    const [isCheck, setIsCheck] = useState(props?.isSelected ? true : false)

    return (
        <TouchableOpacity style={styles.checkBoxView}
            onPress={() => {
                onClick(!isCheck, props.Text)
                setIsCheck(!isCheck)
            }}>
            <CheckBox
                onValueChange={(value) => {
                    onClick(value, props.Text)
                    setIsCheck(!isCheck)
                }}
                value={isCheck}
            />
            <Text style={{
                fontSize: 16,
                fontFamily: Fonts.Regular,
                color: colors.Black,
                marginLeft: 10,
            }}>{props.Text}</Text>
        </TouchableOpacity>
    )
}

export default CheckBoxComponent;

const styles = StyleSheet.create({
    checkBoxView: {
        width: '90%',
        alignItems: 'center',
        flexDirection: 'row',
        marginTop: 10

    }
})