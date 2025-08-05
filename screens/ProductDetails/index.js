import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  Dimensions,
  FlatList,
} from "react-native";
import { useIsFocused } from "@react-navigation/native";
import Toast from "react-native-simple-toast";
import { useSelector } from "react-redux";
import Carousel from "react-native-snap-carousel";
import HTML from "react-native-render-html";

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
import CarouselDots from "../../components/CarouselDots";

//API
import { AddToCartApi, ProductDetailsApi } from "../../api/Methods/auth";
import HeaderHome from "../../components/HeaderHome";

const ProductDetails = ({ navigation, route }) => {
  const isFocused = useIsFocused();
  const Item = route?.params?.Item;
  const { cartItems } = useSelector((state) => state.authToken);

  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [productDetailsData, setProductDetailsData] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(0);

  const increamentFnc = () => {
    setQuantity(parseInt(quantity + 1));
  };
  const decreamentFnc = () => {
    setQuantity(parseInt(quantity - 1));
    if (quantity <= 0) {
      setQuantity(0);
    }
  };

  const { width, height } = Dimensions.get('window');
  const carouselRef = useRef()
  const [indicator, setIndicator] = useState(0)
  const carouselList = [
    {
      image: Images.carouselMobile,
      title: 'Choose Your Favorite Drink',
      description: 'Find your favorite drink anytime from your location easily'
    },
    {
      image: Images.carouselMotorcycle,
      title: 'We Focus On Your Celebration',
      description: 'Be it a game night or long day after work,\nwe are always here to refresh you'
    },
    {
      image: Images.carouselDeliveryman,
      title: 'Quick Delivery',
      description: 'Because chilled drinks are always better'
    },
  ]

  useEffect(() => {
    GetProductDetails()
    addcart()
  }, [isFocused])

  //===================== Add Cart API ================================
  const addcart = async () => {
    setLoading(true)
    try {
      const response = await AddToCartApi({
        // menuId: ProductDetailsData?.ProductDetailsData?.menus[0]?._id,
        // product_id: productDetailsData?.thumb?.product_id,
        // business_id: productDetailsData?.business_id,
        // qty: quantity,
        // stock_id: productDetailsData?.stock?.id,
        // id: productDetailsData?.id
      //  ====
      product_id: 98,
      business_id: 234,
      qty:1,
      stock_id:139,
      id:363

      })
      // console.log(productDetailsData?.thumb?.product_id)
      console.log('Add Cart API ====>>>', response.data);
      if (response.status === 200) {
        Toast.show("Added successfully to the cart.")
        //navigation.navigate('HomeScreen')
      }
      setLoading(false)
    } catch (error) {
      console.log('addcart error===>>', error?.response?.data);
      setLoading(false)

    }
  }
  //===================================================================

  //===================== GetProductByStoreAPI ========================
  const GetProductDetails = async () => {
    setLoading(true)
    try {
      const response = await ProductDetailsApi({
        slug: Item?.slug,
        id: null,
      })
      // console.log('GetProductDetails ===>>>', response.data?.data);
      setProductDetailsData(response?.data?.data)
      setSelectedPrice(response?.data?.data?.stocks[0]?.price)
    } catch (error) {
      console.log("GetProductDetails error===>>>", error);
    }
    finally {
      setLoading(false)
    }
  }
  //=================================================================

  const renderItem = ({ item, index }) => {
    return (
      <View style={styles.carousleMainContainer}>
        <Image
          style={{ width: "95%", height: "100%", resizeMode: 'cover', borderRadius: 10 }}
          source={{ uri: item?.image }}
        />
      </View >
    )
  }

  const productSizeRenderItem = ({ item, index }) => {
    return (
      <TouchableOpacity style={styles.productSizeContainer}
        onPress={() => setSelectedPrice(item?.price)}>
        <Text style={{
          fontSize: 18, fontFamily: Fonts.Medium, color: colors.white,
          paddingLeft: 15, paddingEnd: 15,
        }}>
          {item?.attr_values[0]?.attr_value?.name}
        </Text>
      </TouchableOpacity >
    )
  }
};
//=================================================================

const renderItem = ({ item, index }) => {
  return (
    <SafeAreaView style={styles.mainContainer}>
      <HeaderHome
        onPress={() => navigation.goBack()}
        heading={Item?.name} />
      <ScrollView style={{ marginTop: 0, width: '95%', alignSelf: 'center', flexDirection: 'column', marginBottom: 20 }}
        showsVerticalScrollIndicator={false}>
        <View>
          <Carousel
            // scrollEnabled={false}
            ref={carouselRef}
            layout={'default'}
            data={productDetailsData?.images}
            sliderWidth={width}
            itemWidth={width}
            // itemHeight={width}
            renderItem={renderItem}
            onSnapToItem={(index) => {
              setIndicator(index);
            }}
          />
          <View style={styles.carouselDotsContainer}>
            <CarouselDots
              selectedIndex={indicator}
              showSkip={true}
              count={productDetailsData?.images?.length}
              onSnapToItem={(index) => {
                setIndicator(index);
              }}
            />
          </View>
        </View>
        <View style={{ width: "100%", alignSelf: 'center', marginTop: 30 }}>
          <HTML source={{ html: productDetailsData?.short_description }} />
          <FlatList
            style={{
              width: '100%',
              alignSelf: 'center',
              marginTop: 15
            }}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            data={productDetailsData?.stocks}
            renderItem={productSizeRenderItem}
            keyExtractor={item => item.id}
          />
          <View style={{
            width: "100%",
            flexDirection: 'row',
            justifyContentL: 'center',
            alignItems: "center",
            justifyContent: 'space-between',
            marginTop: 15,
          }}>
            <Text style={{ fontSize: 26, fontFamily: Fonts.Bold, color: colors.MainHeadingTextColor }}>{"$ " + selectedPrice.toFixed(2)}</Text>
            <View style={{ flexDirection: 'row', }}>
              <View style={styles.incrementDecrementView}>
                <TouchableOpacity
                  onPress={() => decreamentFnc()}
                >
                  <Text style={styles.incrementDecrement}>
                    {'-'}
                  </Text>
                </TouchableOpacity>
                <Text style={{ fontSize: 18, fontFamily: Fonts.Medium, color: colors.MainHeadingTextColor }}>
                  {quantity}
                </Text>
                <TouchableOpacity onPress={() => increamentFnc()}>
                  <Text style={styles.incrementDecrement}>
                    {'+'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* <Text style={{ fontSize: 16, fontFamily: Fonts.Medium, color: colors.Black }}>{'$' + " " + (productDetailsData?.)}</Text> */}
          </View>
          <Text style={{ fontSize: 16, fontFamily: Fonts.Regular, color: colors.MainHeadingTextColor, marginTop: 20 }}>Description: </Text>
          <HTML source={{ html: productDetailsData?.description }} />
          {/* <Text style={{ fontSize: 10, fontFamily: Fonts.Medium, color: colors.appGray, }}>
                    {Item?.unit + details?.unit_size + "%" + " | " + ' 20-25 Minutes '}
                </Text> */}
        </View>
      </ScrollView>
        <NoOfCarts
           data={productDetailsData?.data}
           navigation={navigation}
           />
      <CustomButton label="Add To cart" onPress={() => addcart()} />
      <Loader loading={loading} isShowIndicator={true} />
    </SafeAreaView>
  );
};

export default ProductDetails;
