import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, Image, Modal, TouchableOpacity } from "react-native";

import icons from "../assets/icons";
import colors from "../utils/colors";
import CustomButton from "./CustomButton";
import Fonts from "../assets/Fonts/Index";



const OrderTypePicker = (props) => {

    const { onCountryPress = () => { } } = props

    const renderItem = ({ item }) => {
        return (
            <View style={styles.flatListContainer}>
                <TouchableOpacity style={styles.rowContainer}
                    onPress={() => {
                        onCountryPress(item)
                    }}
                >
                    <View style={styles.innerRowContainer}>
                        <Image
                            style={{
                                width: 50,
                                height: 30,
                                marginHorizontal: 10
                            }}
                            source={item?.Image}
                        />
                        <Text style={styles.codeText}>{item?.countryName}</Text>
                    </View>
                    <View style={styles.codeContainer}>
                        <Text style={styles.codeText}>{item.code}</Text>
                    </View>
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <View>
            <Modal
                visible={props.isVisible}
                transparent={true}
            >
                <View style={styles.mainContainer}>
                    <FlatList
                        // style={{marginTop:10}}
                        renderItem={renderItem}
                        data={props.data}
                        keyExtractor={item => item.id}
                    />
                  
                </View>
            </Modal>
        </View>
    )
}

export default OrderTypePicker;

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: colors.appInputColor,
        alignSelf: 'center',
        height: 185,
        width: '90%',
        alignItems: 'center',
        justifyContent: 'center',
        // borderRadius: 20,
        marginTop: 'auto',
        // marginBottom: 30,
        padding:5,
        position:'absolute',
        top:"34%"
    },
    flatListContainer: {
        flex: 1,
        // backgroundColor:'red',
        alignSelf: 'center',
        margin:5

    },
    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        padding: 5,
    },
    innerRowContainer: {
        flexDirection: 'row',
        width: '100%',
        alignItems: 'center',
        alignSelf: 'center'
    },
    codeContainer: {
        width: '20%',
        alignItems: 'center',
        alignSelf: 'center'
    },
    codeText: {
        fontSize: 15
    },
    buttonStyle: {
        backgroundColor: colors.appYellow,
        alignContent: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        width: '60%',
        height: 44,
        marginTop: 10
    },
    buttonTextStyle: {
        color: colors.white,
        fontFamily:Fonts.Bold,
        fontSize: 16,
        textAlign: 'center'
    },
})