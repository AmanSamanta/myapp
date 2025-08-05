import React, { useState, useEffect } from "react";
import {
  View,
  ScrollView,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { useDispatch } from "react-redux";

// Components & Styles
import HeaderHome from "../../components/HeaderHome";
import styles from "./styles";
import icons from "../../assets/icons";
import Images from "../../assets/images";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import Loader from "../../components/Loader"; // <-- Make sure you have this component

// API
import {
  CartListApi,
  GetProductBusinessApi,
  RemoveCartApi,
  GetCartItemsAPI,
} from "../../api/Methods/auth";
import { CartItems } from "../../Redux/actions";

const StoreScreen = ({ navigation, address, onPress }) => {
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [cartData, setCartData] = useState([]);
  const [restaurantId, setRestaurantId] = useState("");
  const [cartDetailsData, setCartDetailsData] = useState([]);
  const [getProductBusiness, setGetProductBusiness] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const increamentFnc = () => setQuantity(prev => prev + 1);
  const decreamentFnc = () => setQuantity(prev => Math.max(prev - 1, 0));

  useEffect(() => {
    if (isFocused) {
      fetchCartList();
      fetchBrandItems();
      fetchCartQuantity();
    }
  }, [isFocused]);

  const fetchCartQuantity = async () => {
    setLoading(true);
    try {
      const response = await GetCartItemsAPI();
      const items = response.data?.data || [];
      setCartData(items);
      setRestaurantId(items[0]?.restuarantId || "");
      dispatch(CartItems(items.length));
    } catch (error) {
      console.log("getCartQuantity error:", error?.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchCartList = async () => {
    setLoading(true);
    try {
      const response = await CartListApi({
         id: 363 
         
        });
      setCartDetailsData(response?.data?.data || []);
    } catch (error) {
      console.log("fetchCartList error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBrandItems = async () => {
    setLoading(true);
    try {
      const response = await GetProductBusinessApi({
        id: 363,
        first_name: "",
      });
      setGetProductBusiness(response?.data?.data || []);
    } catch (error) {
      console.log("fetchBrandItems error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveCart = async (item) => {
    setLoading(true);
    try {
      await RemoveCartApi({
        cart_id: item?.id || null,
        id: 336,
      });
      fetchCartList(); // Refresh after removing
    } catch (error) {
      console.log("removeCart error:", error?.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.cartsMainConatiner}>
      
      <View style={styles.productImage}>
        <Image
          source={{ uri: item?.product?.categories?.[0]?.images?.[0] }}
          style={{
            width: 90,
            height: 90,
            resizeMode: "cover",
            borderBottomLeftRadius: 5,
            borderTopLeftRadius: 5,
          }}
        />
      </View>

      <View style={styles.productDesc}>
        <Text style={{ margin: 0, fontSize: 12, fontFamily: Fonts.Medium, color: colors.Black }}>
          {item?.menuDetails}
        </Text>
        <Text style={{ fontSize: 14, fontFamily: Fonts.Medium, color: colors.Black }}>
          {item?.product?.name}
        </Text>
        <Text style={{ fontSize: 12, fontFamily: Fonts.Regular, color: colors.appGray }}>
          {item?.menuDetails}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleRemoveCart(item)}>
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.productPrice}>
        <Text style={{ fontSize: 20, fontFamily: Fonts.Medium, color: colors.DarkBrown }}>
          {"$" + item?.product?.calculated_price}
        </Text>
        <View style={{ flexDirection: "row" }}>
          <View style={styles.incrementDecrementView}>
            <TouchableOpacity onPress={decreamentFnc}>
              <Text style={styles.incrementDecrement}>-</Text>
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontFamily: Fonts.Medium, color: colors.MainHeadingTextColor }}>
              {quantity}
            </Text>
            <TouchableOpacity onPress={increamentFnc}>
              <Text style={styles.incrementDecrement}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
    </TouchableOpacity>
  );

  return (
     <SafeAreaView style={styles.mainContainer}>
    <HeaderHome onPress={() => navigation.goBack()} />

    <ScrollView style={styles.innerMainContainer} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.container} onPress={onPress}>
        <Image
          source={{
            uri: "https://admin.localimart.com/product/original/QL0buSNy2kJHmOHCebxIPdESYxuHC37AQYO0fsGz.jpeg",
          }}
          style={styles.image}
        />
        <View style={styles.textContainer}>
          <Text style={styles.label}>Delivery details</Text>
          <Text style={styles.address}>{address}</Text>
          <Text style={styles.dateTime}>13/08/2022</Text>
        </View>
        <Text style={styles.arrow}>{">"}</Text>
      </TouchableOpacity>

      <Text style={styles.cartText}>Rageshwari Collection</Text>

      {cartDetailsData.length > 0 ? (
        cartDetailsData.map((item) => (
          <View key={item?.id?.toString()}>{renderItem({ item })}</View>
        ))
      ) : (
        <TouchableOpacity style={styles.browsingTextView} onPress={() => navigation.navigate("")}>
          <Text style={{ fontSize: 16, fontFamily: Fonts.Regular, color: colors.white }}>
            Start Browsing
          </Text>
        </TouchableOpacity>
      )}
   

    <Loader loading={loading} isShowIndicator={true} />
   </ScrollView>
 
    <View style={styles.checkoutContainer}>
      <TouchableOpacity style={styles.checkoutButton} onPress={() => navigation.navigate("CheckoutScreen")}>
        <Text style={{ fontSize: 16, fontFamily: Fonts.Regular, color: colors.white }}>
          Checkout - 70 $
        </Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
);
};

export default StoreScreen;
