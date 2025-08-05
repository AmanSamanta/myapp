import React, { useState, useEffect } from "react";
import { StyleSheet, View, Image, TouchableOpacity, Text, FlatList, Modal } from "react-native";
import colors from "../utils/colors";
import Images from "../assets/images";
import Fonts from "../assets/Fonts/Index";
<<<<<<< HEAD
=======
import RenderHTML from 'react-native-render-html';
>>>>>>> swapan-v1

const StoreComp = (props) => {

    const { storeNearYourData } = props
<<<<<<< HEAD
    const renderItem = ({ item, index }) => {
        return (
            <TouchableOpacity style={styles.mainContainer}
                onPress={() => props.navigation.navigate('ProductByList', {
                    Item: item
                })}
            >
                <View style={styles.imageContainerStyle} key={index}>
                    <Image style={styles.imageView} source={{ uri: item.profile_photo }} 
                    borderBottomLeftRadius={8}
                    borderTopLeftRadius={9}/>
                    {/* <Text style={{
                        fontSize: 16,
                        fontFamily: Fonts.Medium,
                        color: colors.Black,
                    }}>
                        {item.name}
                    </Text> */}

            <View style={styles.labelViewContainer}>
                <Text style={{fontSize: 12, fontFamily: Fonts.Bold, color: colors.TextColor,}}>ALL Product
                </Text>
                <Text style={{fontSize: 12, fontFamily: Fonts.Bold, color: colors.TextColor,}}>$ 2.5 price
                </Text>

            </View>
                </View>
=======

    const renderItem = ({ item }) => {
        // console.log('item==>>', item);
        return (
            <TouchableOpacity style={styles.mainContainer}
                onPress={() => props.navigation.navigate('ProductByStore', {
                    Item: item
                })}
            >
                <View style={{flexDirection: 'column', flex: 1, }}>
                    <View style={[styles.imageContainerStyle]}>
                        <Image style={styles.imageView} source={{ uri: item.profile_photo }}
                            borderBottomLeftRadius={10}
                            borderTopLeftRadius={10} />
                    </View>
                    <View style={styles.labelViewContainer}>
                    <Text style={{ fontSize: 16, fontFamily: Fonts.Medium, color: colors.TextColor }}>
                        {item?.first_name}
                    </Text>
                    {/* <Text style={{ fontSize: 14, fontFamily: Fonts.Medium, color: colors.appGray, numberOfLines: 1, ellipsizeMode: "tail"}}>
                       <RenderHTML source={{ html: item?.business_description || ''}}/>
                    </Text> */}
                </View>
                </View>


                {/* <TouchableOpacity style={styles.heartview}
                    onPress={onFavPress}
                >
                    <Image style={styles.hearticon} source={icons.HeartOutLine} />
                </TouchableOpacity> */}
>>>>>>> swapan-v1
            </TouchableOpacity>
        )
    }

    return (
        <>
            <FlatList
                style={styles.flatlistView}
<<<<<<< HEAD
                // numColumns={3}
                data={storeNearYourData}
=======
                data={storeNearYourData}
                numColumns={2}
>>>>>>> swapan-v1
                renderItem={renderItem}
            />
        </>

    )
}
<<<<<<< HEAD
const styles = StyleSheet.create({
    imageContainerStyle: {
        width: 100, // Adjust width if needed
        height: 100, // Keep height equal to maintain aspect ratio
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden', // Ensures no overflow of image
    },
    imageView: {
        width: "100%",
        height: "120%", // Change from fixed height to full container height
        resizeMode: 'contain', // Prevents cropping and fits the image
    },
    mainContainer: {
        width: "100%",
        height: 100,
        alignSelf: 'center',
        justifyContent: 'flex-start',
        alignItems: 'center',
        borderColor: colors.appGray,
        borderWidth: 3,
        borderRadius: 10,
        flexDirection: 'row',
        marginTop: 5,
        overflow: 'hidden', // Prevents child elements from overflowing
        backgroundColor: '', // Light wheat background for margin box
    },
    sidePanel: {
        width: 20,  // Chocolate-colored side panel beside the box
        height: "100%",
        backgroundColor: '', // Chocolate color
        position: 'absolute',
        right: 0, // Positioned beside the box on the right side
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10,
=======

const styles = StyleSheet.create({
    imageContainerStyle: {
        flex: 1,
        justifyContent: 'center',
    },
    imageView: {
        width: "100%",
        height: 100,
        resizeMode: 'contain',
        alignSelf: 'center'
    },
    mainContainer: {
        flex: 1,
        alignSelf: 'center',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderColor: colors.appBackground,
        borderWidth: 3,
        borderRadius: 10,
        flexDirection: 'row',
        margin: 5

>>>>>>> swapan-v1
    },
    drinknameTExt: {
        fontSize: 18,
        fontFamily: Fonts.Regular,
        color: colors.Black
    },
    flatlistView: {
<<<<<<< HEAD
        width: "90%",
        alignSelf: 'center',
        paddingBottom: 10
    },
    labelViewContainer: {
        width: '72%',
        height: 60,
        marginLeft: 10,
        justifyContent: 'space-between'
=======
        width: "100%",
        alignSelf: 'center',
        paddingBottom: 20
    },
    labelViewContainer: {
        flex: 1,
        padding: 10,
        alignItems: 'center'
>>>>>>> swapan-v1
    },
    hearticon: {
        width: 24,
        height: 24,
    },
    heartview: {
        width: "10%",
        height: 80,
        alignItems: 'center',
    }
<<<<<<< HEAD
});
=======

})
>>>>>>> swapan-v1




// const styles = StyleSheet.create({
//     flatlistView: {
//         width: "100%",
//         alignSelf: 'center',
//     },
//     mapView: {
//         flexDirection: 'row',
//         // width: '20%',
//         alignItems: 'center',
//         padding:10,
//         marginTop: 40,
//         marginRight: 10,
//         marginleft:10,
//         justifyContent: 'space-between'
//     },
//     liquordrinksView: {
//         width: '100%',
//         height: 92,
//         borderRadius: 2,
//         borderWidth: 8,
//         borderColor: colors.DarkChocolate,
//         justifyContent: 'center',
//         alignItems: 'center',
//         // marginTop:20,
//         // backgroundColor:'red'
//     },
// })

export default StoreComp;