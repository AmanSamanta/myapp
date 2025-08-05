
import React, { useState, useEffect } from "react";
import { StyleSheet, View, Image, TouchableOpacity, Text, FlatList, Modal } from "react-native";
import colors from "../utils/colors";
import icons from "../assets/icons";
import Fonts from "../assets/Fonts/Index";

const HomeCategoriesComp = (props) => {

    const { exploreCategories, navigation } = props

    const [isVisible, setIsVisible] = useState(false)

    const renderItem = ({ item, index }) => {
        // console.log("Item == = == > > > >",item);
        return (
            <View style={styles.mainContainer}>
                {/* {
                    index == 5 ?
                        <TouchableOpacity
                            onPress={() => setIsVisible(true)}
                            style={[styles.inputContainerStyle, props.mainStyle]}>

                            <Image style={styles.dotsview} source={{uri:item?.image}} />

                        </TouchableOpacity>
                        :
                        <TouchableOpacity
                            onPress={() => props.navigation.navigate('SubCategory', {
                                MenuCategoryData: item
                            })}
                            style={[styles.inputContainerStyle, props.mainStyle]}>

                            <Image style={styles.drinksview} source={{ uri: item?.image}} />

                        </TouchableOpacity>
                } */}
                <TouchableOpacity
                    onPress={() => props.navigation.navigate('ProductByCatagory', {
                        Item: item
                    })}
                    style={[styles.inputContainerStyle, props.mainStyle]}>
                    <Image style={styles.drinksview} source={{ uri: item?.image }} />
                </TouchableOpacity>
                {/* <View style={{
                    width: 100,
                    height: 50,
                    justifyContent: 'center',
                    alignSelf: 'center',
                    alignItems: 'center',
                }}> */}
                <View style={{
                    // width: 90,
                    justifyContent: 'center',
                    alignSelf: 'center',
                    alignItems: 'center',
                }}>
                    <Text style={styles.drinknameTExt}>{item?.name}</Text>
                </View>
            </View>
        )
    }
    
    const modalrenderItems = ({ item, index }) => {
        return (
            <View style={styles.mainContainer}>
                <TouchableOpacity
                    onPress={() => setIsVisible(false)}
                    style={[styles.inputContainerStyle, props.mainStyle]}>

                    <Image style={styles.drinksview} source={item.image} />

                </TouchableOpacity>
                <Text style={styles.drinknameTExt}>{item.name}</Text>
            </View>
        )
    }

    return (
        <>
            <FlatList
                style={styles.flatlistView}
                numColumns={3}
                data={exploreCategories}
                renderItem={renderItem}
            />
            {/* <View>
                <Modal
                    transparent={true}
                    visible={isVisible}
                >
                    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.7)' }}>
                        <View style={styles.mainSpecialDrinksContainer}>
                            <Text style={styles.specialText}>{'Specials'}</Text>
                            <View
                                style={styles.specialTextContainer}
                            // onPress={onClickDrink}
                            >

                                <FlatList
                                    style={styles.flatlistView}
                                    numColumns={3}
                                    data={exploreCategories}
                                    renderItem={modalrenderItems}
                                />
                            </View>
                        </View>

                    </View>
                </Modal>
            </View> */}
        </>

    )
}

const styles = StyleSheet.create({
    inputContainerStyle: {
        // borderRadius: 10,
        // width: "80%",
        // height: 110,
        // backgroundColor: colors.appBackground,
        // justifyContent: 'center',
        // alignItems: 'center',
        // marginTop: 10
        width: "100%",
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20
    },
    drinksview: {
        width: 90,
        height: 90,
    },
    mainContainer: {
        width: "33%",
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor:'green',

    },
    drinknameTExt: {
        fontSize: 16,
        fontFamily: Fonts.Regular,
        color: colors.TextColor
    },
    flatlistView: {
        width: "100%",
        alignSelf: 'center',
    },
    dotsview: {
        width: 44,
        height: 10
    },
    mainSpecialDrinksContainer: {
        width: '100%',
        height: 437,
        backgroundColor: colors.appBackground,
        // backgroundColor: 'red',
        marginTop: 'auto',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20
    },
    specialText: {
        width: '90%',
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        fontSize: 20,
        fontFamily: Fonts.Regular,
        color: colors.Black,
        marginTop: 20

    },
    specialTextContainer: {
        width: '90%',
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
    }

})

export default HomeCategoriesComp;