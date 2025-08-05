import React, { useState, useEffect } from "react";
<<<<<<< HEAD
import {
  View,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { useSelector } from "react-redux";
import Toast from "react-native-simple-toast";

// Styles & Assets
import styles from "./styles";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

// Components
import HeaderHome from "../../components/HeaderHome";
import Loader from "../../components/Loader";

// APIs (Make sure these exist)
import {
  CountriesApi,
  UseraddressApi,
  StatesApi,
} from "../../api/Methods/auth";

const CheckoutScreen = ({ navigation }) => {
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(false);
  const [serviceNearYourArray, setServiceNearYourArray] = useState([]);
  const [menuid, setMenuId] = useState(null); // Default placeholder
  const [userAddress, setUserAddress] = useState(null);

  useEffect(() => {
    if (isFocused) {
      Countries();
      States();
      Useraddress();
    }
  }, [isFocused]);

  const Countries = async () => {
    setLoading(true);
    try {
      const response = await CountriesApi({
        menuId: menuid,
        name: Afghanistan,
        id: 1,
      });
      console.log("Countries API ====>>>", response?.data);
    } catch (error) {
      console.log("Countries error===>>", error?.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const Useraddress = async () => {
    setLoading(true);
    try {
      const response = await UseraddressApi({
        menuId: menuid,
        id: 363,
      });

      console.log("Useraddress API ====>>>", response?.data);
    } catch (error) {
      console.log("Useraddress error===>>", error?.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const States = async () => {
    setLoading(true);
    try {
      const response = await StatesApi({
        country_id: 231,
        id: 363,
      });
      setServiceNearYourArray(response?.data?.[0]?.servicedata || []);
    } catch (error) {
      console.log("States error===>>>", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <HeaderHome onPress={() => navigation.goBack()} heading={"Check-out"} />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Map */}
          <Image source={{ uri: "" }} style={styles.map} />

          {/* Address Info */}
          <View style={styles.addressContainer}>
            <View>
              <Text style={styles.title}>
                {userAddress?.productName || "Product Name"}
              </Text>

              <Text style={styles.subtitle}>
                {userAddress?.addressLine || "Broadway, New York, USA"}
              </Text>
            </View>
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>
                {userAddress?.startTime || "0:00 pm"}
              </Text>
              <Text style={styles.timeText}>
                {userAddress?.endTime || "0:00 pm"}
              </Text>
            </View>
          </View>

          {/* Pricing Info */}
          <View style={styles.priceBox}>
            <View style={styles.row}>
              <Text style={styles.label}>Subtotal</Text>
              <Text style={styles.value}>
                {"$" + (item?.product?.calculated_price || "0.00")}
              </Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Coupon</Text>
              <Text style={styles.coupon}>
                {"-$" + (item?.product?.coupon || "0.00")}
              </Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Taxes</Text>
              <Text style={styles.value}>
                {"$" + (item?.product?.tax || "0.00")}
              </Text>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>
                {"$" + (item?.product?.total_price || "0.00")}
              </Text>
            </View>
          </View>

          {/* Tips */}
          <Text style={styles.sectionTitle}>Add tips</Text>
          <View style={styles.tipRow}>
            {["10%", "15%", "20%"].map((tip) => (
              <TouchableOpacity key={tip} style={styles.tipButton}>
                <Text style={styles.tipText}>{tip}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.tipButton}>
              <Text style={styles.tipText}>Custom</Text>
            </TouchableOpacity>
          </View>

          {/* Payment Method */}
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentRow}>
            <Image
              source={{ uri: "https://via.placeholder.com/40" }}
              style={styles.paymentIcon}
            />
            <TouchableOpacity>
              <Text style={styles.addNew}>Add new...</Text>
            </TouchableOpacity>
          </View>

          {/* Card Info */}
          <View style={styles.cardInfo}>
            <Text style={styles.paymentLabel}>Payment</Text>
            <Text style={styles.cardNumber}>
              CREDIT/DEBIT CARD{"\n"}•••• •••• ••••
            </Text>
          </View>

          {/* Place Order Button */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.placeOrderButton}>
              <Text style={styles.placeOrderText}>Place Order</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <Loader loading={loading} isShowIndicator={true} />
    </SafeAreaView>
  );
};

export default CheckoutScreen; 
=======
import { View, Text, SafeAreaView, Image, TouchableOpacity, FlatList, Modal, ScrollView, Pressable } from "react-native";
import MapView, { Marker } from 'react-native-maps';
import { useIsFocused } from "@react-navigation/native";
import Toast from "react-native-simple-toast";

// Libraries
import DatePicker from 'react-native-date-picker'
import moment from "moment";

// Files
import styles from "./styles";
import colors from "../../utils/colors";
import Fonts from "../../assets/Fonts/Index";

// Global Images
import icons from "../../assets/icons";
import Images from '../../assets/images'

// Components
import AuthHeader from "../../components/Header";
import CustomButton from "../../components/CustomButton";
import RadioButton from "../../components/RadioButton";
import CustomInput from "../../components/CustomInput";

//API
import { GetCheckOut } from "../../api/Methods/auth";
import { GetPromo } from "../../api/Methods/auth";
import { GetDeliveryTime } from "../../api/Methods/auth";
import { PlaceOrder } from "../../api/Methods/auth";
import { GetALLAddress } from "../../api/Methods/auth";
import { MenuLocation } from "../../api/Methods/auth";
import { ListofCard } from "../../api/Methods/auth";
import HeaderHome from "../../components/HeaderHome";
import MyCartRenderItem from "../../components/MyCartRenderItem";
import CheckBox from "@react-native-community/checkbox";

const CheckoutScreen = ({ navigation, route }) => {

    const isFocused = useIsFocused()
    const { ItemDetails } = route?.params
    let productDetails = [...ItemDetails?.items]
    // console.log("ItemDetailssssssssssss", ItemDetails);

    const [isVisible, setIsVisible] = useState(false)
    const [tab, setTab] = useState(1)
    const [date, setDate] = useState(new Date())
    const [open, setOpen] = useState(false)
    const [quantity, setQuantity] = useState(1)
    const [gift, setGift] = useState(false)
    const [loading, setLoading] = useState(false)
    const [checkoutdata, setChheckoutdata] = useState('')
    const [isStandard, setIsStandard] = useState(false)
    const [isSchedule, setIsSchedule] = useState(false)
    const [gifto, setGiftTo] = useState('')
    const [giftfrom, setGiftrom] = useState('')
    const [giftnote, setGiftnote] = useState('')
    const [promocode, setPromocode] = useState('')
    const [getAddress, setGetAddress] = useState('')
    const [selectedItem, setSelectedItem] = useState('')
    const [listofallCard, setListofAllCard] = useState('')
    const [flatListData, setFlaListData] = useState(productDetails)
    const [time, setTime] = useState('')
    const [promo, setPromo] = useState('')
    const OPTIONS = ['10%', '18%', '20%', 'Custom'];
    const [selectedTips, setSelectedTips] = useState(null);

    useEffect(() => {
        getcheckoutDetails()
        getpromocode()
        getaddress()
        getRestaurantLocation()
        listofAllCards()
    }, [isFocused])


    const getCurrentTime = () => {
        const currentDate = new Date()
        let timeDifference = ''
        let fullTime = ''
        // let selectedDate =''
        // let selectedFormatedTime=''

        // let finalTime=''

        // let formatedTime = currentDate.toString()
        // formatedTime=formatedTime.split(' ')
        // currentTime=formatedTime[4]

        timeDifference = date?.getTime() - currentDate?.getTime()
        let msec = timeDifference;
        const hh = Math.floor(msec / 1000 / 60 / 60);
        msec -= hh * 1000 * 60 * 60;
        const mm = Math.floor(msec / 1000 / 60);
        msec -= mm * 1000 * 60;
        const ss = Math.floor(msec / 1000);
        msec -= ss * 1000;
        console.log('mm==>>', mm);
        setTime(mm)
        // selectedDate = date.toString()
        // selectedDate=selectedDate.split(' ')
        // selectedFormatedTime=selectedDate[4]
        // console.log('selectedFormatedTime===>>',selectedFormatedTime);

        // finalTime=parseInt(currentTime-selectedFormatedTime)
        // console.log('finalTime==>>',finalTime);
    }

    //================ ListofCard API ====================
    const listofAllCards = async () => {

        setLoading(true)
        try {
            const response = await ListofCard()
            // console.log('ListofCard API ===>>>', response.data?.data[0]);
            setListofAllCard(response.data?.data[0])
            // console.log('ListofCard API ===>>>', listofallCard);
        } catch (error) {
            // console.log("ListofCard API error===>>>", error?.response?.data);
        }
        finally {
            setLoading(false)

        }
    }

    //================ GetCheckOut API ====================
    const getcheckoutDetails = async () => {
        setLoading(true)
        try {
            const response = await GetCheckOut('13', 'delivery')
            // console.log('get checkout Details API===>>>', response.data?.data[0]);
            setChheckoutdata(response.data.data[0])
        } catch (error) {
            // console.log("get checkout Details error===>>>", error?.response?.data);
        }
        finally {
            setLoading(false)
        }
    }
    //===================================================================
    //================ GetPromo API ====================
    const getpromocode = async () => {
        setLoading(true)
        try {
            const response = await GetPromo()
            // console.log('get Promo code API = = == = ===>>>', response.data?.data);
            setPromocode(response.data?.data[0])
        } catch (error) {
            // console.log("get Promo code error===>>>", error);
        }
        finally {
            setLoading(false)
        }
    }
    //===================================================================

    //================ MenuLocation API =============================
    const getRestaurantLocation = async () => {
        setLoading(true)
        try {
            const response = await MenuLocation()
            console.log("MenuLocation ===== = = = =>>>> >>>", response.data);
        } catch (error) {
            console.log("MenuLocation error ===>>>", error.response?.data);
        }
        finally {
            setLoading(false)
        }
    }
    //===================================================================


    //================ GetALLAddress API ====================
    const getaddress = async () => {
        setLoading(true)
        try {
            const response = await GetALLAddress()
            // placeorderAPI(response.data?.data[0])
            setGetAddress(response.data?.data[0])
            setLoading(false)
        } catch (error) {
            console.log("error===>>>", error);
            setLoading(false)
        }
    }
    //=====================================================================

    //================== PlaceOrder API =================================

    const placeorderAPI = async () => {
        setLoading(true)
        try {

            const response = await PlaceOrder({
                restuarantId: 1,
                address: getAddress?._id,
                deliveryTime: "00:20:00",
                cardId: listofallCard?.cardId,
                isGift: true,
                giftTo: gifto,
                giftFrom: giftfrom,
                giftNote: giftnote,
                deliveryType: "delivery",
                promocodeId: checkoutdata?._id,
                tip: 0
            })
            if (response.status === 200) {
                Toast.show(response.data?.message)
                navigation.navigate('SuccessScreen', {
                    PlaceOrderId: response.data?.data?._id
                })
                setIsVisible(false)

            }
            setLoading(false)
        } catch (error) {
            console.log('PlaceOrder API error===>>', error);
            setLoading(false)

        }
    }

    //===================================================================

    const productRenderItem = ({ item, index }) => {
        return (
            <MyCartRenderItem item={item} index={index} />
        )
    }


    return (
        <SafeAreaView style={styles.mainContainer}>
            <HeaderHome
                onPress={() => navigation.goBack()}
                heading={"Check-Out"}
            />
            <View >
                <View style={styles.mainSpecialDrinksContainer}>
                    <View style={styles.tabBar}>
                        <TouchableOpacity
                            style={{
                                width: "50%",
                                height: 29,
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: 30,
                                backgroundColor: tab == 1 ? colors.white : colors.appBackground
                            }}
                            onPress={() => setTab(1)}
                        >
                            <Text
                                style={styles.tabTex}>
                                {'Delivery'}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{
                                width: "50%",
                                height: 29,
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: 30,
                                backgroundColor: tab == 2 ? colors.white : colors.appBackground
                            }}
                            onPress={() => setTab(2)}
                        >
                            <Text
                                style={styles.tabTex}>
                                {'Pick-Up'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView>
                        <View style={styles.mapView}>
                            {/* <MapView
                                            style={[{ width: '100%', height: "100%", borderRadius: 15, }, styles.map]}
                                            initialRegion={{
                                                latitude: 37.78825,
                                                longitude: -122.4324,
                                                latitudeDelta: 0.0922,
                                                longitudeDelta: 0.0421,
                                            }}
                                        >
                                            <Marker
                                                coordinate={{ latitude: 37.78825, longitude: -122.4324 }}
                                                title="My Marker"
                                                description="This is a description"
                                            />
                                        </MapView> */}
                        </View>
                        <View style={styles.deliveryView}>
                            <Text style={{ color: colors.Black, fontFamily: Fonts.Medium, fontSize: 17, width: "80%", paddingEnd: 15, paddingLeft: 10 }}>
                                {'Customer delivery address will be show here...  street 1002346'}
                            </Text>
                            <Text style={{ color: colors.Black, fontFamily: Fonts.Medium, fontSize: 17, width: "20%" }}>
                                {"6:15 AM - 8:15 PM"}
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.payementTExt}>
                                {'Review Order'}
                            </Text>
                            <FlatList
                                showsVerticalScrollIndicator={false}
                                keyExtractor={item => item.id}
                                style={styles.flatlistView}
                                data={flatListData}
                                renderItem={productRenderItem}
                            />
                        </View>

                        <View style={{ alignSelf: 'center', marginTop: 30 }}>
                            <Text style={styles.payementTExt}>
                                {'Add a Promo Code'}
                            </Text>
                            <View style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginTop: 10
                            }}>
                                <CustomInput
                                    mainStyle={styles.customInputContainerStyle}
                                    value={promo}
                                    onChangeText={(text) => setPromo(text)}
                                    innerStyle={{ width: '100%' }}
                                    placeholder={promocode?.code}
                                />
                                <TouchableOpacity style={{
                                    width: "20%",
                                    height: 40,
                                    backgroundColor: colors.appYellow,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderRadius: 10
                                }}>
                                    <Text style={{
                                        color: colors.white,
                                        fontFamily: Fonts.Regular,
                                        fontSize: 18
                                    }}>
                                        {'Apply'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={{ marginTop: 30, borderColor: colors.appYellow, borderWidth: 1, borderRadius: 7, margin: 7 }}>
                            <View style={styles.billDetailsView}>
                                <Text style={styles.billDetailsDescText}>
                                    {"Subtotal"}
                                </Text>
                                <Text style={styles.billDetailsDescText}>
                                    {"$" + checkoutdata?.totalPrice || ''}
                                </Text>
                            </View>
                            <View style={styles.billDetailsView}>
                                <Text style={styles.billDetailsDescText}>
                                    {"Promotion"}
                                </Text>
                                <Text style={styles.billDetailsDescText}>
                                    {checkoutdata?.discount ?
                                        '$' + checkoutdata?.discount
                                        :
                                        "$0"
                                    }
                                </Text>
                            </View>
                            <View style={styles.billDetailsView}>
                                <Text style={styles.billDetailsDescText}>
                                    {"Delivery Fee"}
                                </Text>
                                <Text style={styles.billDetailsDescText}>
                                    {checkoutdata?.DeliveryFee ?
                                        '$' + checkoutdata?.DeliveryFee
                                        :
                                        "$ 0"
                                    }
                                </Text>
                            </View>
                            <View style={styles.billDetailsView}>
                                <Text style={styles.billDetailsDescText}>
                                    {"Service Fee"}
                                </Text>
                                <Text style={styles.billDetailsDescText}>
                                    {checkoutdata?.ServiceFee ?
                                        '$' + checkoutdata?.ServiceFee
                                        :
                                        "$ 0"
                                    }
                                </Text>
                            </View>
                            <View style={styles.billDetailsView}>
                                <Text style={styles.billDetailsDescText}>
                                    {"Taxes"}
                                </Text>
                                <Text style={styles.billDetailsDescText}>
                                    {checkoutdata ?
                                        '$' + checkoutdata?.taxes
                                        :
                                        "$ 0"
                                    }
                                </Text>
                            </View>
                            <View style={[styles.billDetailsView, { marginBottom: 10 }]}>
                                <Text style={styles.billTotalText}>
                                    {"Total:"}
                                </Text>
                                <Text style={styles.billTotalText}>
                                    {checkoutdata ?
                                        '$' + checkoutdata?.total
                                        :
                                        "$ 0"
                                    }
                                </Text>
                            </View>
                        </View>

                        <View>
                            <Text style={styles.payementTExt}>
                                {'Add tips'}
                            </Text>
                            <View style={{ padding: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
                                {OPTIONS.map((option, index) => (
                                    <Pressable
                                        key={index}
                                        style={styles.option}
                                        onPress={() => setSelectedTips(option)}
                                    >
                                        <CheckBox
                                            onValueChange={(value) => {
                                                // console.log('valu===>>', value)
                                                setSelectedTips(option)
                                            }}
                                            value={selectedTips === option ? true : false}
                                        />
                                        <Text style={{ color: colors.Black, fontFamily: Fonts.Medium, fontSize: 16, marginLeft: 3, }}>
                                            {option}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>
                        </View>

                        <Text style={styles.payementTExt}>
                            {'Payment'}
                        </Text>
                        <TouchableOpacity style={styles.PaymentView}>
                            <View style={styles.paymentTextview}>
                                <View>
                                    <Text style={styles.creditText}> {listofallCard?.cardType + " " + "card"} </Text>
                                    <Text style={styles.creditText}> {'**** **** ****' + " " + listofallCard?.cardNumber} </Text>
                                </View>
                                <View>
                                    <Image style={styles.arrowicon} source={icons.TowardsArrow} />
                                </View>
                            </View>
                        </TouchableOpacity>
                        <CustomButton
                            label="Place Order"
                            style={{ marginTop: 70, marginBottom: 80 }}

                            onPress={() => {
                                placeorderAPI()
                            }}

                        />
                    </ScrollView>
                </View>
            </View>
            <Loader loading={loading} isShowIndicator={true} />
        </SafeAreaView>
    )
}


export default CheckoutScreen;
>>>>>>> c050d2601d5b51325347efd9e5a5a277b989362b
