import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, FlatList, Modal, ScrollView } from "react-native";
import { useIsFocused } from "@react-navigation/native";

// Files
import styles from "./styles";
import icons from "../../assets/icons";

// Global Images
import Images from '../../assets/images'
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

// API
import { DeleteCartAPI, GetCartItemsAPI, UpdateCartAPI } from "../../api/Methods/auth";

//Redux
import { useSelector, useDispatch } from "react-redux";
import { CartItems } from "../../Redux/actions";
import MyCartRenderItem from "../../components/MyCartRenderItem";

const MyCartScreen = ({ navigation }) => {

    const isFocused = useIsFocused()
    const dispatch = useDispatch()
    const { isGuestUser, userDetails } = useSelector(state => state.authToken)
    const [loading, setLoading] = useState(false)
    const [cartData, setCartData] = useState([])
    const [restaurantId, setRestaurantId] = useState('')

    useEffect(() => {
        userDetails?.id && getCartItemsdata()
    }, [isFocused])

    const filterCartByStore = async (cartData) => {
        const result = {};
        cartData.forEach((item) => {
            if (!result[item.business?.first_name]) {
                result[item.business?.first_name] = {
                    store: item.business?.first_name,
                    items: [],
                    total: 0,
                };
            }
            const itemTotal = item.product?.price * item.qty;
            result[item.business?.first_name].items.push(item);
            result[item.business?.first_name].total += itemTotal;
        });
        setCartData(Object.values(result))
        // setCartData(response.data?.data)
        // console.log('GetCartItems =======>>', Object.values(result));
        // setRestaurantId(response.data?.data[0]?.restuarantId)
        dispatch(CartItems(cartData))
    }

    //================ Remove Product API ====================
    const removeProduct = async (cartId) => {
        setLoading(true)
        try {
            const response = await DeleteCartAPI({
                cart_id: cartId,
                id: isGuestUser ? null : userDetails?.id,
            })
            filterCartByStore(response?.data?.data)
        } catch (error) {
            console.log("GetCartQuantity error===>>>", error);
        }
        finally {
            setLoading(false)
        }
    }
    //===================================================================

    //================ Update Product API ====================
    const updateProduct = async (businessId, productId, type) => {
        setLoading(true)
        try {
            const response = await UpdateCartAPI({
                id: isGuestUser ? null : userDetails?.id,
                business_id: businessId,
                product_id: productId,
                type: type //add/sub
            })
            // setCartData(response.data?.data)
            // console.log('GetCartQuantity =======>>', response.data);
            // setRestaurantId(response.data?.data[0]?.restuarantId)
            // dispatch(CartItems(data?.length))
            filterCartByStore(response?.data?.data)
        } catch (error) {
            console.log("GetCartQuantity error===>>>", error);
        }
        finally {
            setLoading(false)
        }
    }
    //===================================================================

    //========================= GetCartItemsAPI =========================
    const getCartItemsdata = async () => {
        setLoading(true)
        try {
            const response = await GetCartItemsAPI({
                id: userDetails?.id,
            })
            filterCartByStore(response.data?.data)
        } catch (error) {
            console.log("GetCartItems error===>>>", error);
        }
        finally {
            setLoading(false)
        }
    }
    //===================================================================


    const renderItem = ({ item, index }) => {
        return (
            <View style={{}}>
                <Text style={styles.storeText}>
                    {item?.store}
                </Text>
                <FlatList
                    keyExtractor={item => item.product_id}
                    style={styles.flatlistView}
                    data={item?.items}
                    renderItem={productRenderItem}
                />
                <TouchableOpacity
                    style={styles.checkoutButton}
                    onPress={() => navigation.navigate('CheckoutScreen', {
                        ItemDetails: item
                    })}
                >
                    <Text style={{
                        fontSize: 22,
                        fontFamily: Fonts.Regular,
                        color: colors.white
                    }}>
                        Checkout ${item?.total}
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }

    const productRenderItem = ({ item, index }) => {
        return (
            <MyCartRenderItem item={item} index={index} />
        )
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            {
                cartData?.length > 0 ?
                    <View style={styles.innerMainContainer}>
                        <TouchableOpacity style={styles.skipTextView}>
                            <Text style={styles.skipText}>{'Orders'}</Text>
                        </TouchableOpacity>
                        <View style={styles.cartsMainConatiner}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={{ fontSize: 18, fontFamily: Fonts.SemiBold, color: colors.Black, }}>{'Delivery Details'}</Text>
                                <Image style={{ width: 25, height: 25 }} source={icons.TowardsArrow} />
                            </View>
                            <View style={{ flexDirection: 'row', }}>
                                <Image style={{ width: 65, height: 65 }} source={icons.AddressMap} />
                                <View style={{ flex: 1, paddingStart: 5 }}>
                                    <Text numberOfLines={2} ellipsizeMode="tail" style={{ flex: 1, fontSize: 16, fontFamily: Fonts.SemiBold, color: colors.Black, }}>{'42606 Callalily Way, Ashburn, VA 20148, United States'}</Text>
                                    <Text style={{ fontSize: 16, fontFamily: Fonts.SemiBold, color: colors.Black, }}>{'30/05/2025 6:30 am - 4:30 pm'}</Text>
                                </View>
                            </View>
                        </View>
                        <Text style={styles.cartText}>
                            {'Your cart ready to go'}
                        </Text>
                        <FlatList
                            // ListEmptyComponent={
                            //     <>
                            //         <View style={styles.basketView}>
                            //             <Image style={{ width: 115, height: 115 }} source={Images.ShoppingBasket} />
                            //         </View>
                            //         <Text style={styles.basketText}>
                            //             {'Add items to start a basket'}
                            //         </Text>
                            //         <TouchableOpacity
                            //             style={styles.browsingTextView}
                            //             onPress={() => navigation.navigate("SearchScreen")}
                            //         >
                            //             <Text style={{
                            //                 fontSize: 16,
                            //                 fontFamily: Fonts.Regular,
                            //                 color: colors.white
                            //             }}>
                            //                 {'Start Browsing'}
                            //             </Text>
                            //         </TouchableOpacity>
                            //     </>
                            // }
                            showsVerticalScrollIndicator={false}
                            keyExtractor={item => item.id}
                            style={styles.flatlistView}
                            data={cartData}
                            renderItem={renderItem}
                        />
                    </View> :
                    <>
                        <View style={styles.basketView}>
                            <Image style={{ width: 115, height: 115 }} source={Images.ShoppingBasket} />
                        </View>
                        <Text style={styles.basketText}>
                            {'Add items to start a basket'}
                        </Text>
                        <TouchableOpacity
                            style={styles.browsingTextView}
                            onPress={() => navigation.navigate("SearchScreen")}
                        >
                            <Text style={{
                                fontSize: 16,
                                fontFamily: Fonts.Regular,
                                color: colors.white
                            }}>
                                {'Start Browsing'}
                            </Text>
                        </TouchableOpacity>
                    </>
            }

            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}


export default MyCartScreen;