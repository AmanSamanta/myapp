import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, ImageBackground, ScrollView } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import Toast from 'react-native-simple-toast'
import { useSelector } from "react-redux";

// Files
import styles from "./styles";

// Global icons
import icons from "../../assets/icons";
import Images from "../../assets/images";

// Components
import CustomButton from "../../components/CustomButton";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import NoOfCarts from "../../components/NoOfCarts";
import Loader from "../../components/Loader";

//API
import { BusinessDetailsApi } from "../../api/Methods/auth";
import ProductsComp from "../../components/ProductsComp";
import HeaderHome from "../../components/HeaderHome";
import FilterCheckbox from "../../components/FilterCheckbox";

const ProductByStore = ({ navigation, route }) => {

    const isFocused = useIsFocused()
    const Item = route?.params?.Item
<<<<<<< HEAD
    const ProductDetails = route?.params || ''
    const { cartItems } = useSelector(state => state.authToken)

=======
    const { isGuestUser, userDetails } = useSelector(state => state.authToken)
>>>>>>> swapan-v1
    const [loading, setLoading] = useState(false)
    const [businessDetailsData, setBusinessDetailsData] = useState('')


    useEffect(() => {
        // console.log("ItemDetails", Item?.slug)
        GetBusinessDetails(Item?.slug)
        addcart();
    }, [isFocused])

    //===================== GetProductByStoreAPI ========================
    const GetBusinessDetails = async (slug) => {
        setLoading(true)
        try {
            const response = await BusinessDetailsApi({
                // slug: "Living_Green_Aquaponics",
                slug: Item?.slug.replace(/-/g, "_"),
                id: isGuestUser ? null : userDetails?.id,
            })
            // console.log('GetBusinessDetails response===>>', response?.data);
            setBusinessDetailsData(response?.data)
        } catch (error) {
            console.log('GetBusinessDetails erroor===>>', error);
        } finally {
            setLoading(false)
        }
    }
    //=================================================================


    return (
        <SafeAreaView style={styles.mainContainer}>
            <HeaderHome
                onPress={() => navigation.goBack()}
                heading={Item?.first_name} />
            {/* <View style={styles.headerView}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                >
                    <Image style={{ width: 30, height: 30, tintColor: colors.TextColor }} source={icons.backIcon} />
                </TouchableOpacity>
                <TouchableOpacity>
                    <NoOfCarts
                        mainContainerStyle={{
                            position: 'absolute',
                            top: -10,
                            right: -10,
                            backgroundColor: '#231F20',
                        }}
                        noOfItems={cartItems}
                    />
                    <Image style={{ width: 30, height: 30, tintColor: colors.Black }} source={icons.Store} />
                </TouchableOpacity>
            </View> */}

            <ScrollView style={{ marginTop: 0, width: '100%', alignSelf: 'center', marginBottom: 20 }}
                showsVerticalScrollIndicator={false}>
                <ImageBackground
                    style={styles.imageBgStyle}
                    source={{ uri: businessDetailsData?.banner_photo }}
                >
                    <Image style={{ width: 96, height: 96, marginTop: 150, borderRadius: 50 }} source={{ uri: (businessDetailsData?.profile_photo) }} />
                </ImageBackground>
                <View style={{ marginTop: 0, width: '95%', alignSelf: 'center', }}>
                    <View style={styles.favView}>
                        <Text style={{ fontSize: 18, fontFamily: Fonts.SemiBold, color: colors.MainHeadingTextColor, width: "80%", marginTop: 5 }}>
                            {/* {Item?.first_name} */}
                            Our Products
                        </Text>
                        <Image
                            style={{
                                width: 30,
                                height: 30,
                            }}
                            source={icons.Chat}
                        />
                    </View>

                    <View style={styles.exploreDrinksView}>
                        {/* <Text style={styles.Categories}>
                            {'Trending Products'}
                        </Text> */}
                        <FilterCheckbox/>
                        <ProductsComp
                            data={businessDetailsData?.products}
                            navigation={navigation}
                        />
                    </View>
                </View>

            </ScrollView>
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}


export default ProductByStore;