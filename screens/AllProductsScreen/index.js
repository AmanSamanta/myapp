import React, { useState, useEffect } from "react";
import {
<<<<<<< HEAD
  View,
  Text,
  SafeAreaView,
  Image,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
=======
    View,
    Text,
    SafeAreaView,
    Image,
    FlatList,
    TouchableOpacity,
    ImageBackground,
    ScrollView,
>>>>>>> swapan-v1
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
import CustomButton from "../../components/CustomButton";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import NoOfCarts from "../../components/NoOfCarts";
import Loader from "../../components/Loader";
import FilterCheckbox from "../../components/FilterCheckbox";

//API
import {
<<<<<<< HEAD
  AddCartItemAPI,
  BusinessDetailsApi,
  ProductByCatagoryApi,
=======
    AddCartItemAPI,
    BusinessDetailsApi,
    ProductByCatagoryApi,
>>>>>>> swapan-v1
} from "../../api/Methods/auth";
import ProductsComp from "../../components/ProductsComp";
import HeaderHome from "../../components/HeaderHome";

<<<<<<< HEAD
const AllProductScreen = ({ navigation}) => {
  const isFocused = useIsFocused();

  const [loading, setLoading] = useState(false);
  const [productByCatagoryData, setProductByCatagoryData] = useState("");
  const [categorySlug, setCategorySlug] = useState("");

  useEffect(() => {
    // console.log("ItemDetails", Item?.slug)
    GetProductByCatagory();
  }, [isFocused]);

  useEffect(() => {
    // console.log("ItemDetails", Item?.slug)
    GetProductByCatagory();
  }, [categorySlug]);


  //===================== GetProductByStoreAPI ========================
  
  const GetProductByCatagory = async () => {
    setLoading(true);
    try {
      const response = await ProductByCatagoryApi({
        page:1,
        limit: 12,
        category_slug: categorySlug,
        sub_category_slug: "all", 
        id: null,

      });
      console.log("ProductByCatagory response===>>", response?.data);
      setProductByCatagoryData(response?.data);
    } catch (error) {
      console.log("ProductByCatagory erroor===>>", error);
    } finally {
      setLoading(false);
    }
  };
  //=================================================================

  return (
<SafeAreaView style={styles.mainContainer}>
<HeaderHome onPress={() => navigation.goBack()} heading={"All Product"} />
      <ScrollView
        style={{
          marginTop: 0,
          width: "100%",
          alignSelf: "center",
          marginBottom: 20,
        }}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.container}>
          {/* <CheckBoxComponent/> */}
          <FilterCheckbox setCategorySlug={setCategorySlug}/>
          
          <ProductsComp
            data={productByCatagoryData?.data?.products}
            navigation={navigation}
          />
        </View>
      </ScrollView>
      <Loader loading={loading} isShowIndicator={true} />
    </SafeAreaView>
  );
=======
const AllProductScreen = ({ navigation }) => {
    const isFocused = useIsFocused();

    const [loading, setLoading] = useState(false);
    const [productByCatagoryData, setProductByCatagoryData] = useState("");
    const [categorySlug, setCategorySlug] = useState("");

    useEffect(() => {
        // console.log("ItemDetails", Item?.slug)
        GetProductByCatagory();
    }, [isFocused]);

    useEffect(() => {
        // console.log("ItemDetails", Item?.slug)
        GetProductByCatagory();
    }, [categorySlug]);


    //===================== GetProductByStoreAPI ========================

    const GetProductByCatagory = async () => {
        setLoading(true);
        try {
            const response = await ProductByCatagoryApi({
                page: 1,
                limit: 12,
                category_slug: categorySlug,
                sub_category_slug: "all",
                id: null,

            });
            console.log("ProductByCatagory response===>>", response?.data);
            setProductByCatagoryData(response?.data);
        } catch (error) {
            console.log("ProductByCatagory erroor===>>", error);
        } finally {
            setLoading(false);
        }
    };
    //=================================================================

    return (
        <SafeAreaView style={styles.mainContainer}>
            <HeaderHome onPress={() => navigation.goBack()} heading={"All Product"} />
            <ScrollView
                style={{
                    marginTop: 0,
                    width: "100%",
                    alignSelf: "center",
                    marginBottom: 20,
                }}
                showsVerticalScrollIndicator={true}
            >
                <View style={styles.container}>
                    {/* <CheckBoxComponent/> */}
                    <FilterCheckbox setCategorySlug={setCategorySlug} />

                    <ProductsComp
                        data={productByCatagoryData?.data?.products}
                        navigation={navigation}
                    />
                </View>
            </ScrollView>
            <Loader loading={loading} isShowIndicator={true} />
        </SafeAreaView>
    );
>>>>>>> swapan-v1
};

export default AllProductScreen;
