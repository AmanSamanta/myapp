import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
} from "react-native";
import { useIsFocused } from "@react-navigation/native";
import Toast from "react-native-simple-toast";
import { useSelector } from "react-redux";

// Files
import styles from "./styles";

// Global icons
import icons from "../../assets/icons";
import Images from "../../assets/images";

// Components
// import CustomButton from "../../components/CustomButton";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
// import NoOfCarts from "../../components/NoOfCarts";
// import Loader from "../../components/Loader";

//API
import {
  HomeCategoriesApi,
  TrendingProductsApi,
  StoreNearYourApi,
  ServiceNearYourApi,
  GetALLAddress,
  AddFavorites,
  AddCartItemAPI,
  BusinessDetailsApi,
  
} from "../../api/Methods/auth";

import ProductsComp from "../../components/ProductsComp";
import HeaderHome from "../../components/HeaderHome";
import CheckBoxComponent from "../../components/CheckBoxComponent";
import Header from "../../components/Header";

const ProductByList = ({ navigation, route }) => {
  const isFocused = useIsFocused();

  const Item = route?.params?.Item;
  const ProductDetails = route?.params || "";
  const { cartItems } = useSelector((state) => state.authToken);

  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [businessDetailsData, setBusinessDetailsData] = useState("");
  const [trendingProductsArray, settrendingProductsArray] = useState([]);
  // const increamentFnc = () => {
  //     setQuantity(parseInt(quantity + 1))
  // }
  // const decreamentFnc = () => {
  //     setQuantity(parseInt(quantity - 1))
  //     if (quantity <= 0) {
  //         setQuantity(0)
  //     }
  // }

  useEffect(() => {
    ProductByListApi();
    // TrendingProducts();
    // console.log("ItemDetails", Item?.slug)
    GetBusinessDetails(Item?.slug);
  }, [isFocused]);

  //===================== Add Cart API ================================
  const addcart = async () => {
    setLoading(true);
    try {
      const response = await AddCartItemAPI({
        menuId: ProductDetails?.ProductDetails?.menus[0]?._id,
        quantity: quantity,
        restuarantId: Item?.restuarantId,
      });
      // console.log('Add Cart API ====>>>', response.data);
      if (response.status === 200) {
        Toast.show(response?.data?.message);
        navigation.navigate("HomeScreen");
      }
      setLoading(false);
    } catch (error) {
      console.log("addcart error===>>", error?.response?.data);
      setLoading(false);
    }
  };
  //===================================================================

  //===================== GetProductByStoreAPI ========================
  const GetBusinessDetails = async (slug) => {
    setLoading(true);
    try {
      const response = await BusinessDetailsApi({
        slug: "Living_Green_Aquaponics",
        id: null,
      });
      // console.log('GetBusinessDetails response===>>', response?.data);
      setBusinessDetailsData(response?.data);
    } catch (error) {
      console.log("GetBusinessDetails erroor===>>", error);
    } finally {
      setLoading(false);
    }
  };
  //=================================================================

  const ProductByListApi = async () => {
    try {
      setLoading(true);
      const response = await TrendingProductsApi({
        page: 1,
        limit: 12,
        id: null,
        ProductService: 1,
      });
      // console.log("TrendingProducts response===>>>", response?.data?.data?.products);
      settrendingProductsArray(response.data?.data?.products);
      setLoading(false);
    } catch (error) {
      console.log("TrendingProducts error===>>>", error?.response?.data);
      setLoading(false);
    }
  };


  return (
    <SafeAreaView style={styles.mainContainer}>
      <HeaderHome
        onPress={() => navigation.goBack()}
        heading={Item?.first_name}
      />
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

      <ScrollView
        style={{
          marginTop: 0,
          width: "100%",
          alignSelf: "center",
          marginBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* <ImageBackground
                    style={styles.imageBgStyle}
                    source={{ uri: businessDetailsData?.banner_photo }}
                >
                    <Image style={{ width: 96, height: 96, marginTop: 150, borderRadius: 50 }} source={{ uri: (businessDetailsData?.profile_photo) }} />
                </ImageBackground> */}

        <View style={{ marginTop: 0, width: "95%", alignSelf: "center" }}>
          <View style={styles.favView}>
            <Text
              style={{
                fontSize: 20,
                fontFamily: Fonts.SemiBold,
                color: colors.MainHeadingTextColor,
                width: "80%",
                marginLeft: 20,
              }}
            >
              Our Product
            </Text>

            <Image
              style={{
                width: 30,
                height: 30,
              }}
            />
          </View>

          <View style={styles.exploreDrinksView}>
            {/* <Text style={styles.Categories}>
                            {'Trending Products'}
                        </Text> */}

            {/* <Header/> */}
            <ProductsComp
              data={businessDetailsData?.products}
              navigation={navigation}
            />
            {/* <CheckBoxComponent/> */}
          </View>
        </View>
      </ScrollView>
      <Loader loading={loading} isShowIndicator={true} />
    </SafeAreaView>
  );
};

export default ProductByList;
