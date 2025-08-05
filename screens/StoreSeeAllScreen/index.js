import React, { useState, useEffect } from "react";
import {
<<<<<<< HEAD
  View,
  SafeAreaView,
  ScrollView,
  FlatList
=======
    View,
    SafeAreaView,
    ScrollView,
    FlatList
>>>>>>> swapan-v1
} from "react-native";
import { useIsFocused } from "@react-navigation/native";

// Components
import HeaderHome from "../../components/HeaderHome";
import ProductsComp from "../../components/ProductsComp";
import Loader from "../../components/Loader";
import CheckBoxComponent from "../../components/CheckBoxComponent";
import ExploreLocations from "../../components/ExploreCategories";
import CarouselDots from "../../components/CarouselDots";
// Styles
<<<<<<< HEAD
import styles from "./style";
=======
import styles from "./styles";
>>>>>>> swapan-v1
import { StoreNearYourApi } from "../../api/Methods/auth";
import StoreComp from "../../components/StoreComp";
import RadioButton from "../../components/RadioButton";

<<<<<<< HEAD
const StoreSeeAllScreen = ({ navigation }) => {
  const isFocused = useIsFocused();
  // const Item = route?.params?.Item;

  const [loading, setLoading] = useState(false);
  const [storeSeeAlldata, setstoreSeeAlldata] = useState([]);


  useEffect(() => {
    getStoreSeeAll();
  }, [isFocused]);

  //===================== GetProductByStoreAPI ========================

  const getStoreSeeAll = async () => {
      try {
        setLoading(true);
        const response = await StoreNearYourApi({
          page: 1,
          pagersize: 20,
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
        setstoreSeeAlldata(response?.data[0]?.businessdata);
        setLoading(false);
      } catch (error) {
        console.log("setstoreSeeAll error===>>>", error);
        setLoading(false);
      }
    };
  
  //=================================================================

  return (
    <SafeAreaView style={styles.mainContainer}>
      <HeaderHome
        onPress={() => navigation.goBack()}
        heading={"Product"}
           
      />
       {/* <StoreComp 
                storeNearYourData={storeSeeAlldata}
                navigation={navigation}
              />
      <CarouselDots
              storeNearYourData={storeSeeAlldata}
              navigation={navigation}
            /> */}
       {/* <CheckBoxComponent
             storeNearYourData={storeSeeAlldata}
             navigation={navigation}/> */}

        <ProductsComp
            storeNearYourData={storeSeeAlldata}
            navigation={navigation}/>

        {/* <ExploreLocations 
             storeNearYourData={storeSeeAlldata}
             navigation={navigation}/>    */}


      <Loader loading={loading} isShowIndicator={true} />
    </SafeAreaView>
  );

  
=======
//Redux
import { useDispatch, useSelector } from 'react-redux';
import { GuestUser, UserDetails } from "../../Redux/actions";

const StoreSeeAllScreen = ({ navigation }) => {
    const { isGuestUser, userDetails } = useSelector(state => state.authToken)
    const isFocused = useIsFocused();
    // const Item = route?.params?.Item;

    const [loading, setLoading] = useState(false);
    const [storeSeeAlldata, setstoreSeeAlldata] = useState([]);

    useEffect(() => {
        getStoreSeeAll();
    }, [isFocused]);

    //===================== GetProductByStoreAPI ========================
    const getStoreSeeAll = async () => {
        try {
            setLoading(true);
            const response = await StoreNearYourApi({
                page: 1,
                pagersize: 20,
                id: isGuestUser ? null : userDetails?.id,
                business_type: "product",
                cat1: "all",
                cat2: "all",
                lat: 0,
                long: 0,
                latlongflag: "false",
                miles: "all",
                page_type: "allbusinesslisting",
            });
            // console.log("StoreNearYour response===>>>", response?.data[0]?.businessdata);
            setstoreSeeAlldata(response?.data[0]?.businessdata);
            setLoading(false);
        } catch (error) {
            console.log("setstoreSeeAll error===>>>", error);
            setLoading(false);
        }
    };
    //=================================================================

    return (
        <SafeAreaView style={styles.mainContainer}>
            <HeaderHome
                onPress={() => navigation.goBack()}
                heading={"Great Stores Near Your"}
            />
            <StoreComp
                storeNearYourData={storeSeeAlldata}
                navigation={navigation}
            />
            <Loader loading={loading} isShowIndicator={true} />
        </SafeAreaView>
    );


>>>>>>> swapan-v1
};

export default StoreSeeAllScreen;
