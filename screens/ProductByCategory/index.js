import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  Image,
  FlatList,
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
import CustomButton from "../../components/CustomButton";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import NoOfCarts from "../../components/NoOfCarts";
import Loader from "../../components/Loader";
import FilterCheckbox from "../../components/FilterCheckbox";

//API
import {
  AddCartItemAPI,
  BusinessDetailsApi,
  ProductByCatagoryApi,
} from "../../api/Methods/auth";
import ProductsComp from "../../components/ProductsComp";
import HeaderHome from "../../components/HeaderHome";

const ProductByCatagory = ({ navigation, route }) => {
  const isFocused = useIsFocused();

  const Item = route?.params?.Item;
  const [loading, setLoading] = useState(false);
  const [productByCatagoryData, setProductByCatagoryData] = useState("");

  useEffect(() => {
    console.log("ItemDetails", Item?.slug)
    GetProductByCatagory(Item?.slug);
  }, [isFocused]);

  //===================== GetProductByStoreAPI ========================
  const GetProductByCatagory = async (slug) => {
    setLoading(true);
    try {
      const response = await ProductByCatagoryApi({
        page: 1,
        limit: 10,
        category_slug: Item.slug,
        sub_category_slug: 'all',
        id: null,
      });
    //   console.log("ProductByCatagory response===>>", response?.data);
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
      <HeaderHome onPress={() => navigation.goBack()} heading={Item?.name} />

      <ScrollView
        style={{
          marginTop: 0,
          width: "100%",
          alignSelf: "center",
          marginBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* <CheckBoxComponent/> */}
          <ProductsComp
            data={productByCatagoryData?.data?.products}
            navigation={navigation}
          />
        </View>
      </ScrollView>
      <Loader loading={loading} isShowIndicator={true} />
    </SafeAreaView>
  );
};

export default ProductByCatagory;

// import React, { useState, useEffect } from "react";
// import { View, Text, SafeAreaView, Image, TouchableOpacity, Modal, ScrollView, FlatList } from "react-native";

// // Files
// import styles from "./styles";

// // Global icons
// import icons from "../../assets/icons";
// import Images from "../../assets/images";
// import Fonts from "../../assets/Fonts/Index";
// import colors from "../../utils/colors";
// // Components
// import CustomInput from "../../components/CustomInput";
// import ExploreLocations from "../../components/ExploreLocations";
// import ExploreCategories from "../../components/ExploreCategories";
// import StoreNearYourComp from "../../components/StoreNearYourComp";
// import Loader from "../../components/Loader";

// // API
// import {
//     ProductByCatagoryApi,
//     HomeCategoriesApi,

// }
//     from "../../api/Methods/auth";
// import { useIsFocused } from "@react-navigation/native";

// const ProductByCatagory = ({ route, navigation }) => {

//     const isFocused = useIsFocused()

//     const [tab, setTab] = useState(1)
//     const [isVisible, setIsVisible] = useState(false)
//     const [loading, setLoading] = useState(false)
//     const [ProductByCatagoryArray, setProductByCatagoryArray]= useState([])
//     const [homeCategoryArray, setHomeCategoryArray] = useState([])
//     const [restaurantData, setRestaurantData] = useState([])
//     const [address, setAddress] = useState('')

//     const [menuid, setMenuid] = useState('')

//     useEffect(() => {
//         console.log("Selected Category:", category);
//         // Fetch products based on category from API or local data
//     }, [category]);
//         ProductByCatagory()
//     //     // FeatureProducts()
//     //     // TrendingProducts()
//     //     // StoreNearYour()
//     //     // ServiceNearYour()
//         getaddress()
//     // }, [isFocused])

//     //====================== Home Categories ==============================
//     const ProductByCatagory = async () => {
//         setLoading(true)
//         try {
//             const response = await ProductByCatagoryApi({
//                 id: null
//             })
//             console.log('ProductByCatagory response===>>', response?.data?.data);
//             setProductByCatagoryArray(response?.data?.data)
//         } catch (error) {
//             console.log('ProductByCatagory erroor===>>', error);
//         } finally {
//             setLoading(false)
//         }
//     }
//     //===================================================================

//     //====================== Feature Products ==============================
//     // const FeatureProducts = async () => {
//     //     try {
//     //         setLoading(true)
//     //         const response = await TrendingProductsApi({
//     //             page: 1,
//     //             limit: 5,
//     //             id: null,
//     //             ProductService: 1,
//     //         })
//     //         // console.log("FeatureProducts response===>>>", response?.data?.data?.products);
//     //         setFeatureProductsArray(response.data?.data?.products)
//     //         setLoading(false)
//     //     } catch (error) {
//     //         console.log("FeatureProducts error===>>>", error?.response?.data);
//     //         setLoading(false)
//     //     }
//     // }
//     //===================================================================

//     //====================== Trending Products ==============================
//     // const TrendingProducts = async () => {
//     //     try {
//     //         setLoading(true)
//     //         const response = await TrendingProductsApi({
//     //             page: 1,
//     //             limit: 5,
//     //             id: null,
//     //             ProductService: 1,
//     //         })
//     //         // console.log("TrendingProducts response===>>>", response?.data?.data?.products);
//     //         settrendingProductsArray(response.data?.data?.products)
//     //         setLoading(false)
//     //     } catch (error) {
//     //         console.log("TrendingProducts error===>>>", error?.response?.data);
//     //         setLoading(false)
//     //     }
//     // }
//     //===================================================================

//     //====================== Store Near You ==============================
//     // const StoreNearYour = async () => {
//     //     try {
//     //         setLoading(true)
//     //         const response = await StoreNearYourApi({
//     //             page: 1,
//     //             pagersize: 4,
//     //             id: null,
//     //             business_type: "product",
//     //             cat1: "all",
//     //             cat2: "all",
//     //             lat: 0,
//     //             long: 0,
//     //             latlongflag: "false",
//     //             miles: "all",
//     //             page_type: "sponsored"
//     //         })
//     //         // console.log("StoreNearYour response===>>>", response?.data[0]?.businessdata);
//     //         setStoreNearYourArray(response?.data[0]?.businessdata)
//     //         setLoading(false)
//     //     } catch (error) {
//     //         console.log("StoreNearYour error===>>>", error);
//     //         setLoading(false)
//     //     }
//     // }
//     //===================================================================

//     //====================== Service Near You ==============================
//     // const ServiceNearYour = async () => {
//     //     try {
//     //         setLoading(true)
//     //         const response = await ServiceNearYourApi({
//     //             page: 1,
//     //             pagersize: 4,
//     //             id: null,
//     //             business_type: "product",
//     //             cat1: "all",
//     //             cat2: "all",
//     //             lat: 0,
//     //             long: 0,
//     //             latlongflag: "false",
//     //             miles: "all",
//     //             page_type: "sponsored"
//     //         })
//     //         // console.log("ServiceNearYour response===>>>", response?.data[0]?.servicedata);
//     //         setServiceNearYourArray(response?.data[0]?.servicedata)
//     //         setLoading(false)
//     //     } catch (error) {
//     //         console.log("ServiceNearYour error===>>>", error);
//     //         setLoading(false)
//     //     }
//     // }
//     //===================================================================

//     //====================== Add FavMenu ==============================
//     // const addfav = async () => {
//     //     setLoading(true)
//     //     try {

//     //         const response = await AddFavorites({
//     //             menuId: menuid
//     //         })
//     //         console.log('AddFavorites API ====>>>', response?.data);

//     //     } catch (error) {
//     //         console.log('AddFavorites error===>>', error?.response?.data);
//     //     }
//     //     finally {
//     //         setLoading(false)
//     //     }
//     // }
//     //===================================================================

//     //================ GetALLAddress API ====================
//     const getaddress = async () => {
//         setLoading(true)
//         try {
//             const response = await GetALLAddress()
//             // console.log("GetALLAddress ======>>>>", response.data?.data[0]);
//             setAddress(response.data?.data[0])
//             setLoading(false)
//         } catch (error) {
//             console.log("GetALLAddress error===>>>", error?.response?.data);
//             setLoading(false)
//         }
//     }
//     //=====================================================================

//     // const bannerData = [
//     //     {
//     //         id: 1,
//     //         image: Images.DebtechBanner,
//     //     },
//     //     {
//     //         id: 2,
//     //         image: Images.webBuildableBanner,
//     //     },
//     // ]
//     // const BannerRenderItem = ({ item }) => {
//     //     return (
//     //         <TouchableOpacity
//     //             onPress={() => navigation.navigate('SaleCoupenScreen')}
//     //             style={styles.salesCoupenView} >
//     //             <Image style={{ width: '95%', height: 120, borderRadius: 10, resizeMode: "contain" }} source={item?.image} />
//     //         </TouchableOpacity>
//     //     )
//     // }

//     const products = [
//         // {
//         //   id: "1",
//         //   name: "PALAZZO SET",
//         //   price: "$140",
//         //   image: require("../../assets/palazzo.jpg"), // Replace with actual image path
//         // },
//         // {
//         //   id: "2",
//         //   name: "PEACH LEHENGA CHOLI",
//         //   price: "$135",
//         //   image: require("../../assets/peach_lehenga.jpg"),
//         // },
//         // {
//         //   id: "3",
//         //   name: "RED AND BLACK WITH GOLDEN",
//         //   price: "$125",
//         //   image: require("../../assets/red_black.jpg"),
//         // },
//         // {
//         //   id: "4",
//         //   name: "RED AND GREEN WITH GOLDEN",
//         //   price: "$125",
//         //   image: require("../../assets/red_green.jpg"),
//         // },
//       ];

//         const handlePress = (item) => {
//           console.log("Selected Product:", item.name);
//           // Navigate or perform action
//         };

//     return (
//         <View style={styles.container}>
//         <Text style={styles.header}>Dress ( {products.length} results )</Text>
//         <FlatList
//           data={products}
//           keyExtractor={(item) => item.id}
//           renderItem={({ item }) => (
//             <TouchableOpacity style={styles.card} onPress={() => handlePress(item)}>
//               <Image source={item.image} style={styles.image} />
//               <Text style={styles.name}>{item.name}</Text>
//               <Text style={styles.price}>{item.price}</Text>
//             </TouchableOpacity>
//           )}
//         />
//       </View>
//     );
//   };

// export default ProductByCatagory;
