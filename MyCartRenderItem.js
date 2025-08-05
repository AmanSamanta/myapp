import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, FlatList, Modal, ScrollView, StyleSheet } from "react-native";

// Global Icons
import icons from "../assets/icons";

//Global Fonts
import Fonts from "../assets/Fonts/Index";

// Global Colors
import colors from "../utils/colors";

const MyCartRenderItem = (item) => {

    // console.log("item---", item)
    const [isOpenEditor, setIsOpenEditor] = useState(false)
    const [quantity, setQuantity] = useState(item?.item?.qty)
    const increamentFnc = () => {
        setQuantity(parseInt(quantity + 1))
    }
    const decreamentFnc = () => {
        setQuantity(parseInt(quantity - 1))
        if (quantity <= 0) {
            setQuantity(0)
        }
    }
    return (
        <View style={styles.cartsMainConatiner}>
            <TouchableOpacity
            // onPress={() => navigation.navigate('', {
            //     ItemDetails: item
            // })}
            style={{flexDirection: 'row'}}>
                <View style={{ borderColor: colors.appGray, borderWidth: 1, borderRadius: 3, height: 22, marginRight: 5, paddingStart: 4, paddingEnd: 4 }}>
                    <Text style={{
                        fontSize: 14,
                        fontFamily: Fonts.Medium,
                        color: colors.appGray
                    }}>
                        {item?.item?.qty}x
                    </Text>
                </View>
                <View style={{width: 80}}>
                    <Image style={{ width: 80, height: 90, marginTop: 0, borderRadius: 5 }} source={{ uri: (item?.item?.product?.images[0]?.image) }} />
                </View>
                <View style={styles.productDesc}>
                    <Text numberOfLines={2} ellipsizeMode="tail"
                    style={{
                        fontSize: 18,
                        fontFamily: Fonts.Medium,
                        color: colors.TextColor
                    }}>
                        {item?.item?.product?.name}
                    </Text>
                    <Text style={{
                        fontSize: 20,
                        fontFamily: Fonts.Medium,
                        color: colors.TextColor,
                        marginTop: 5
                    }}>
                        {"$" + item?.item?.product?.price}
                    </Text>
                    {
                        !isOpenEditor && (
                            <View style={{ flexDirection: 'row', marginTop: 10 }}>
                                <TouchableOpacity style={{}} onPress={() => setIsOpenEditor(true)}>
                                    <Text style={{
                                        fontSize: 18,
                                        fontFamily: Fonts.Bold,
                                        color: colors.MainHeadingTextColor
                                    }}>
                                        Edit
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => removecart(item)}>
                                    <Text style={{
                                        fontSize: 18,
                                        fontFamily: Fonts.Bold,
                                        color: colors.MainHeadingTextColor
                                    }}>
                                        Remove
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    {
                        isOpenEditor && (
                            <View style={{ flex: 1, flexDirection: 'row', marginTop: 0, }}>
                                <View style={{ flexDirection: 'row', }}>
                                    <View style={styles.incrementDecrementView}>
                                        <TouchableOpacity style={styles.incrementDecrement} onPress={() => decreamentFnc()}>
                                            <Text style={{ color: colors.MainHeadingTextColor, fontSize: 20, fontFamily: Fonts.Bold, alignSelf: 'center', marginTop: -5 }}>
                                                {'-'}
                                            </Text>
                                        </TouchableOpacity>
                                        <Text style={{ fontSize: 18, fontFamily: Fonts.Medium, color: colors.MainHeadingTextColor, marginTop: -2 }}>
                                            {quantity}
                                        </Text>
                                        <TouchableOpacity style={styles.incrementDecrement} onPress={() => increamentFnc()}>
                                            <Text style={{ color: colors.MainHeadingTextColor, fontSize: 17, fontFamily: Fonts.Bold, alignSelf: 'center', marginTop: -3 }}>
                                                {'+'}
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                                <View style={{ justifyContent: 'center', marginStart: 20, marginTop: 5 }}>
                                    <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => { setIsOpenEditor(false) }}>
                                        <Text style={{
                                            fontSize: 18,
                                            fontFamily: Fonts.Bold,
                                            color: colors.MainHeadingTextColor
                                        }}>
                                            SAVE
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default MyCartRenderItem;

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: colors.white,
        paddingHorizontal: 5,
        alignItems: 'flex-start',
    },
    innerMainContainer: {
        width: '100%',
        alignSelf: 'center'
    },
    skipTextView: {
        width: 110,
        height: 35,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        backgroundColor: colors.appBackground,
        marginLeft: 'auto',

    },
    skipText: {
        fontSize: 16,
        fontFamily: Fonts.Regular,
        color: colors.Black,
    },
    cartText: {
        fontSize: 25,
        fontFamily: Fonts.SemiBold,
        color: colors.Black,
        marginTop: 20
    },
    basketView: {
        justifyContent: 'center',
        width: '100%',
        alignItems: 'center',
        marginTop: 200
    },
    basketText: {
        fontSize: 20,
        fontFamily: Fonts.SemiBold,
        color: colors.Black,
        width: 217,
        textAlign: 'center',
        alignSelf: 'center'
    },
    browsingTextView: {
        backgroundColor: colors.appYellow,
        width: 146,
        height: 40,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    cartsMainConatiner: {
        flex: 1,
        backgroundColor: colors.white,
        borderRadius: 10,
        padding: 10,
        marginTop: 10,
        elevation: 4, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        marginStart: 5,
        marginEnd: 5,
        marginTop: 10,
        marginBottom: 10
    },
    productDesc: {
        // width: '100%',
        flex: 1,
        marginLeft: 10,
    },
    incrementDecrement: {
        width: 22,
        height: 20,
        borderColor: colors.MainHeadingTextColor,
        borderWidth: 1,
        borderRadius: 3,
    },
    incrementDecrementView: {
        flexDirection: 'row',
        width: 80,
        justifyContent: 'space-between',
        marginTop: 15,
    },
})