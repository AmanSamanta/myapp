import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Modal,
  ScrollView,
  FlatList,
  ImageBackground,
} from "react-native";

// Files
import styles from "./styles";

// Global icons
import icons from "../../assets/icons";
import Images from "../../assets/images";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
// Components
import CustomInput from "../../components/CustomInput";
import ExploreLocations from "../../components/ExploreLocations";
import ExploreCategories from "../../components/ExploreCategories";
import StoreNearYourComp from "../../components/StoreNearYourComp";
import Loader from "../../components/Loader";

//Redux
import { useSelector, useDispatch } from "react-redux";
import { CartItems } from "../../Redux/actions";

// API
import {
<<<<<<< HEAD
  HomeCategoriesApi,
  TrendingProductsApi,
  StoreNearYourApi,
  ServiceNearYourApi,
  GetALLAddress,
  AddFavorites,
} from "../../api/Methods/auth";
=======
    HomeCategoriesApi,
    TrendingProductsApi,
    StoreNearYourApi,
    ServiceNearYourApi,
    GetALLAddress,
    AddFavorites,
    GetCartItemsAPI,
}
    from "../../api/Methods/auth";
>>>>>>> swapan-v1
import { useIsFocused } from "@react-navigation/native";
import ServiceNearYourComp from "../../components/ServiceNearYouComp";
import HomeCategoriesComp from "../../components/HomeCategoriesComp";
import ProductsComp from "../../components/ProductsComp";

const HomeScreen = ({ navigation, props }) => {
  const isFocused = useIsFocused();

<<<<<<< HEAD
  const [tab, setTab] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [homeCategoryArray, setHomeCategoryArray] = useState([]);
  const [featureProductsArray, setFeatureProductsArray] = useState([]);
  const [trendingProductsArray, settrendingProductsArray] = useState([]);
  const [storeNearYourArray, setStoreNearYourArray] = useState([]);
  const [serviceNearYourArray, setServiceNearYourArray] = useState([]);
  const [address, setAddress] = useState("");

  const [menuid, setMenuid] = useState("");
=======
    const isFocused = useIsFocused()
    const dispatch = useDispatch()
    const { cartItems, isGuestUser, userDetails } = useSelector(state => state.authToken)
    const [tab, setTab] = useState(1)
    const [isVisible, setIsVisible] = useState(false)
    const [loading, setLoading] = useState(false)
    const [homeCategoryArray, setHomeCategoryArray] = useState([])
    const [featureProductsArray, setFeatureProductsArray] = useState([])
    const [trendingProductsArray, settrendingProductsArray] = useState([])
    const [storeNearYourArray, setStoreNearYourArray] = useState([])
    const [serviceNearYourArray, setServiceNearYourArray] = useState([])
    const [address, setAddress] = useState('')
>>>>>>> swapan-v1

  useEffect(() => {
    homeCategories();
    FeatureProducts();
    TrendingProducts();
    StoreNearYour();
    //ServiceNearYour()
    getaddress();
    addfav();
  }, [isFocused]);

<<<<<<< HEAD
  //====================== Home Categories ==============================
  const homeCategories = async () => {
    setLoading(true);
    try {
      const response = await HomeCategoriesApi({
        id: null,
      });
      // console.log('HomeCategories response===>>', response?.data?.data);
      setHomeCategoryArray(response?.data?.data);
    } catch (error) {
      console.log("HomeCategories erroor===>>", error);
    } finally {
      setLoading(false);
=======
    useEffect(() => {
        homeCategories()
        FeatureProducts()
        TrendingProducts()
        StoreNearYour()
        //ServiceNearYour()
        getaddress()
        if (!isGuestUser) {
            getcartquantity()
        }
    }, [isFocused])


    //================ GetCartQuantity API ====================
    const getcartquantity = async () => {
        setLoading(true)
        try {
            const response = await GetCartItemsAPI({
                id: isGuestUser ? null : userDetails?.id,
            })
            // setCartData(response.data?.data)
            // console.log('GetCartQuantity =======>>', response.data);
            // setRestaurantId(response.data?.data[0]?.restuarantId)
            dispatch(CartItems(response.data?.data))
        } catch (error) {
            console.log("GetCartQuantity error===>>>", error);
        }
        finally {
            setLoading(false)
        }
    }
    //===================================================================

    //====================== Home Categories ==============================
    const homeCategories = async () => {
        setLoading(true)
        try {
            const response = await HomeCategoriesApi({
                id: null
            })
            // console.log('HomeCategories response===>>', response?.data?.data);
            setHomeCategoryArray(response?.data?.data)
        } catch (error) {
            console.log('HomeCategories erroor===>>', error);
        } finally {
            setLoading(false)
        }
>>>>>>> swapan-v1
    }
  };
  //===================================================================

  //====================== Feature Products ==============================
  const FeatureProducts = async () => {
    try {
      setLoading(true);
      const response = await TrendingProductsApi({
        page: 1,
        limit: 5,
        id: null,
        ProductService: 1,
      });
      // console.log("FeatureProducts response===>>>", response?.data?.data?.products);
      setFeatureProductsArray(response.data?.data?.products);
      setLoading(false);
    } catch (error) {
      console.log("FeatureProducts error===>>>", error?.response?.data);
      setLoading(false);
    }
  };
  //===================================================================

  //====================== Trending Products ==============================
  const TrendingProducts = async () => {
    try {
      setLoading(true);
      const response = await TrendingProductsApi({
        page: 1,
        limit: 5,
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
  //===================================================================

  //====================== Store Near You ==============================
  const StoreNearYour = async () => {
    try {
      setLoading(true);
      const response = await StoreNearYourApi({
        page: 1,
        pagersize: 4,
        id: null,
        business_type: "product",
        cat1: "all",
        cat2: "all",
        lat: 0,
        long: 0,
        latlongflag: "false",
        miles: "all",
        page_type: "sponsored",
      });
      // console.log("StoreNearYour response===>>>", response?.data[0]?.businessdata);
      setStoreNearYourArray(response?.data[0]?.businessdata);
      setLoading(false);
    } catch (error) {
      console.log("StoreNearYour error===>>>", error);
      setLoading(false);
    }
  };
  //===================================================================

  //====================== Service Near You ==============================
  const ServiceNearYour = async () => {
    try {
      setLoading(true);
      const response = await ServiceNearYourApi({
        page: 1,
        pagersize: 4,
        id: null,
        business_type: "product",
        cat1: "all",
        cat2: "all",
        lat: 0,
        long: 0,
        latlongflag: "false",
        miles: "all",
        page_type: "sponsored",
      });
      // console.log("ServiceNearYour response===>>>", response?.data[0]?.servicedata);
      setServiceNearYourArray(response?.data[0]?.servicedata);
      setLoading(false);
    } catch (error) {
      console.log("ServiceNearYour error===>>>", error);
      setLoading(false);
    }
  };
  //===================================================================

  //====================== Add FavMenu ==============================
  const addfav = async () => {
    setLoading(true);
    try {
      const response = await AddFavorites({
        menuId: menuid,
      });
      console.log("AddFavorites API ====>>>", response?.data);
    } catch (error) {
      console.log("AddFavorites error===>>", error?.response?.data);
    } finally {
      setLoading(false);
    }
  };
  //===================================================================

  //================ GetALLAddress API ====================
  const getaddress = async () => {
    setLoading(true);
    try {
      const response = await GetALLAddress();
      // console.log("GetALLAddress ======>>>>", response.data?.data[0]);
      setAddress(response.data?.data[0]);
      setLoading(false);
    } catch (error) {
      console.log("GetALLAddress error===>>>", error?.response?.data);
      setLoading(false);
    }
  };
  //=====================================================================

  // const liquor = [
  //     {
  //         id: 1,
  //         image: icons.Wine,
  //         name: 'Whisky'
  //     },
  //     {
  //         id: 2,
  //         image: icons.Beer,
  //         name: 'Gin'
  //     },
  //     {
  //         id: 3,
  //         image: icons.Liquore,
  //         name: 'Rum'
  //     },
  //     {
  //         id: 4,
  //         image: icons.Beer,
  //         name: 'Whisky'
  //     }
  // ]

  const bannerData = [
    {
      id: 1,
      image: Images.DebtechBanner,
    },
    {
      id: 2,
      image: Images.webBuildableBanner,
    },
  ];
  const BannerRenderItem = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate("SaleCoupenScreen")}
        style={styles.salesCoupenView}
      >
        <Image
          style={{
            width: "95%",
            height: 120,
            borderRadius: 10,
            resizeMode: "contain",
          }}
          source={item?.image}
        />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.innerContainer}>
        <View style={styles.deliveryText}>
          <Text style={styles.delivery}>{"Delivery to: "}</Text>
          <TouchableOpacity
            onPress={() => setIsVisible(true)}
            style={styles.locationView}
          >
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: colors.appGray,
              }}
            >
              <Text style={styles.broadway}>
                {/* {address?.address} */}
                {"2921 Broadway, New York, NY 10026, USA"}
              </Text>
            </View>
            <View style={styles.iconView}>
              <Image style={styles.downicon} source={icons.arrowDownIcon} />
            </View>
          </TouchableOpacity>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{
            marginTop: 40,
            marginBottom: 70,
          }}
        >
          <View>
            <Image
              style={{ width: "100%", height: 150, resizeMode: "cover" }}
              source={Images.Banner}
            />

            <View style={styles.exploreCategoriesView}>
              <Text style={styles.Categories}>{"Explore Categories"}</Text>
              <HomeCategoriesComp
                exploreCategories={homeCategoryArray}
                navigation={navigation}
              />
            </View>

            <View style={styles.exploreDrinksView}>

              <Text style={styles.Categories}>{"Feature product"}</Text>
              <TouchableOpacity
                  onPress={() =>
                    navigation.navigate("AllProductScreen", {
                    //   Item: item,
                    })
                  }
                >
                <Text style={styles.seealltext1}>{"See all"}</Text>
                </TouchableOpacity>
              <ProductsComp
                data={featureProductsArray}
                navigation={navigation}
              // onFavPress={() => addfav()}
              />
            </View>
            <View style={styles.exploreLiquorView}>
              <View style={styles.exploreLiquorTextView}>
                <Text style={styles.exploreliquortext}>
                  {"Great stores Near Your"}
                </Text>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate("StoreSeeAllScreen", {
                      //   Item: item,
                    })
                  }
                >
                  <Text style={styles.seealltext}>{"See all"}</Text>
                </TouchableOpacity>
              </View>
              {/* <ImageBackground source={Images.StoreBack} resizeMode="cover" style={{ height: 100, width: "100%" }}> */}
              <StoreNearYourComp
                storeNearYourData={storeNearYourArray}
                navigation={navigation}
              />
              {/* </ImageBackground> */}
            </View>

            <FlatList
              style={{
                width: "95%",
                alignSelf: "center",
                marginTop: 20,
              }}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              data={bannerData}
              renderItem={BannerRenderItem}
              keyExtractor={(item) => item.id}
            />

            <View style={styles.exploreCategoriesView} >
              <Text style={[styles.Categories, { paddingLeft: 15 }]}>
                {'Explore Categories'}
              </Text>
              <HomeCategoriesComp
                exploreCategories={homeCategoryArray}
                navigation={navigation}
              />
            </View>

            <View style={styles.exploreDrinksView}>
              <Text style={styles.Categories}>
                {'Feature Products'}
              </Text>
              <ProductsComp
                data={featureProductsArray}
                navigation={navigation}
              // onFavPress={() => addfav()}
              />
            </View>

<<<<<<< HEAD
            <View style={styles.exploreDrinksView}>
              <View style={styles.exploreLiquorTextView}>
                <Text style={styles.exploreliquortext}>{'Great stores Near Your'}</Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('SubCategory')}
                >
                  <Text style={styles.seealltext}>{'See all'}</Text>
                </TouchableOpacity>
              </View>
              {/* <ImageBackground source={Images.StoreBack} resizeMode="cover" style={{ height: 100, width: "100%" }}> */}
              <StoreNearYourComp
                storeNearYourData={storeNearYourArray}
                navigation={navigation} />
              {/* </ImageBackground> */}
            </View>
=======
                        <View style={styles.exploreDrinksView}>
                            <View style={styles.exploreLiquorTextView}>
                                <Text style={styles.exploreliquortext}>{'Great stores Near Your'}</Text>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate("StoreSeeAllScreen", {})}
                                >
                                    <Text style={styles.seealltext}>{'See all'}</Text>
                                </TouchableOpacity>
                            </View>
                            {/* <ImageBackground source={Images.StoreBack} resizeMode="cover" style={{ height: 100, width: "100%" }}> */}
                            <StoreNearYourComp
                                storeNearYourData={storeNearYourArray}
                                navigation={navigation} />
                            {/* </ImageBackground> */}
                        </View>
>>>>>>> swapan-v1


            <FlatList
              style={{
                width: '95%',
                alignSelf: 'center',
                marginTop: 25
              }}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              data={bannerData}
              renderItem={BannerRenderItem}
              keyExtractor={item => item.id}
            />

            <View style={styles.exploreDrinksView}>
              <Text style={styles.Categories}>
                {'Trending Products'}
              </Text>
              <ProductsComp
                data={trendingProductsArray}
                navigation={navigation}
              // onFavPress={() => addfav()}
              />
            </View>

            {/* <View style={styles.exploreLiquorView}>
            <View style={styles.exploreDrinksView}>
              <Text style={styles.Categories}>{"Trending Products"}</Text>
              <ProductsComp
                data={trendingProductsArray}
                navigation={navigation}
                // onFavPress={() => addfav()}
              />
            </View>

            {/* <View style={styles.exploreLiquorView}>
                            <View style={styles.exploreLiquorTextView}>
                                <Text style={styles.exploreliquortext}>{'Service Near Your'}</Text>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('SubCategory')}
                                >
                                    <Text style={styles.seealltext}>{'See all'}</Text>
                                </TouchableOpacity>
                            </View>
                            <ServiceNearYourComp
                                serviceNearYourData={serviceNearYourArray}
                                navigation={navigation} />
                        </View> */}
          </View>
        </ScrollView>
        <View>
          <Modal transparent={true} visible={isVisible}>
            <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.7)" }}>
              <View style={styles.mainSpecialDrinksContainer}>
                <View style={styles.modalView}>
                  <Text style={styles.findDrinkText}>{"Delivery Address"}</Text>
                </View>

                <CustomInput
                  mainStyle={styles.inputMainStyle}
                  placeholder={"Enter Your Address"}
                  maxLength={15}
                  fileIcon={icons.Search}
                  fileIconStyle={styles.iconStyle}
                />
                <TouchableOpacity
                  onPress={() => setIsVisible(false)}
                  // onPress={() => setIsVisible(true)}
                  style={styles.locationMainContainer}
                >
                  <View style={styles.locationContainer}>
                    <View style={styles.iconView}>
                      <Image style={styles.nearIcon} source={icons.Near} />
                    </View>
                    <View style={styles.locationText}>
                      <Text style={styles.locationTxt1}>
                        {"Current Location"}
                      </Text>
                      <Text style={styles.locationTxt2}>
                        {"2921 Broadway, New York, NY 10026, USA"}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      </View>
      <Loader loading={loading} isShowIndicator={true} />
    </SafeAreaView>
  );
};

export default HomeScreen;
