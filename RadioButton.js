import React, { useState } from 'react'
import { StyleSheet, TouchableOpacity, Pressable, View } from 'react-native'

import colors from '../utils/colors'

const RadioButton = (props) => {


    return (
        <Pressable
            style={
                styles.mainContainer}
            // style={
            //     [styles.mainContainer,
            //     {backgroundColor: radio ? colors.appYellow :colors.white}]
            // }
            onPress={props?.onPress}
            activeOpacity={0.5}
        >
            {props?.radio ? <View
                style={styles.radioCircle}
            >
            </View> : null}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        height: 24,
        width: 24,
        borderRadius: 100,
        justifyContent: 'center',
        padding: 10,
        borderColor: colors.appYellow,
        borderWidth: 2,
        alignItems: 'center',
    },
    radioCircle: {
        height: 15,
        width: 15,
        borderRadius: 100,
        // padding:10,
        // backgroundColor:'red',
        backgroundColor: colors.appYellow,
        alignSelf: 'center'
    }
})

export default RadioButton;