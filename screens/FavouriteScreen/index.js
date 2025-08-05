import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";

// Files
import styles from "./styles";
import Fonts from "../../assets/Fonts/Index";

// Global icons
import icons from "../../assets/icons";

// Components
import colors from "../../utils/colors";
// import FavoritesDrinks from "../../components/FavoritesDrinks";
import Loader from "../../components/Loader";

// API
import { GetFavMenu } from "../../api/Methods/auth";
import { GetALLAddress } from "../../api/Methods/auth";

const FavouriteScreen = ({ navigation }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [menuList, setMenuList] = useState("");
  const [addresss, setAddress] = useState("");

  useEffect(() => {
    DisplayFavMenu();
    address();
  }, []);

  const DisplayFavMenu = async () => {
    try {
      setLoading(true);
      const response = await GetFavMenu();
      // console.log('DisplayFavMenu===>>>',response.data?.data);
      if (response.status == 200) {
        setMenuList(response.data);
      }
      setLoading(false);
    } catch (error) {
      console.log("error===>>>", error?.response?.data);
      setLoading(false);
    }
  };

  const address = async () => {
    try {
      setLoading(true);
      const response = await GetALLAddress();
      // console.log('GetALLAddress API ===>>>',response.data.data[0]?.address);
      if (response.status == 200) {
        setAddress(response.data.data[0]?.address);
      }
      setLoading(false);
    } catch (error) {
      console.log("GetALLAddress error===>>>", error);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.innerContainer}
      >
        <View style={styles.locationView}>
          <Image style={{ width: 24, height: 24 }} source={icons.Location} />
          <View>
            <Text
              style={{
                fontSize: 8,
                fontFamily: Fonts.Regular,
                color: colors.Black,
              }}
            >
              {"DELIVER TO"}
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontFamily: Fonts.Medium,
                color: colors.Black,
              }}
            >
              {addresss}
            </Text>
          </View>
        </View>
        {/* <View style={styles.exploreDrinksView}>
                    <View style={styles.exploreSubCategoriesView}>

                        <Text style={{ fontSize: 24, fontFamily: Fonts.Medium, color: colors.Black, marginLeft: 20 }}>
                            {'Favorites'}
                        </Text>
                    </View>
                    <FavoritesDrinks
                        onArrowPress={() => setIsVisible(true)}
                        MenuList={menuList}
                    />
                </View> */}

        <View>
          <Modal transparent={true} visible={isVisible}>
            <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.7)" }}>
              <View style={styles.mainSpecialDrinksContainer}>
                <TouchableOpacity
                  onPress={() => setIsVisible(false)}
                  // onPress={() => setIsVisible(true)}
                  style={styles.locationMainContainer}
                >
                  <View style={styles.locationContainer}>
                    <View style={styles.iconView}>
                      <Image style={styles.nearIcon} source={icons.DewDrink} />
                    </View>
                    <View style={styles.locationText}>
                      <Text style={styles.locationTxt1}>
                        {"Carlsberg Premium Beer"}
                      </Text>
                      <Text style={styles.locationTxt2}>
                        {"375ml Can  |  5%"}
                      </Text>
                      <View
                        style={{
                          flexDirection: "row",
                          width: "100%",
                          justifyContent: "space-between",
                          marginTop: 10,
                        }}
                      >
                        <View>
                          <Text
                            style={{
                              fontSize: 16,
                              fontFamily: Fonts.Medium,
                              color: colors.appYellow,
                            }}
                          >
                            {"Qty"}
                          </Text>
                          <View style={styles.incrementDecrementView}>
                            <TouchableOpacity>
                              <Text style={styles.incrementDecrement}>
                                {"-"}
                              </Text>
                            </TouchableOpacity>
                            <Text>{"1"}</Text>
                            <TouchableOpacity>
                              <Text style={styles.incrementDecrement}>
                                {"+"}
                              </Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                        <View
                          style={{
                            width: "50%",
                            justifyContent: "space-between",
                          }}
                        >
                          <Text
                            style={{
                              fontSize: 16,
                              fontFamily: Fonts.Medium,
                              color: colors.appYellow,
                            }}
                          >
                            {"Price"}
                          </Text>
                          <Text>{"$ 7.00"}</Text>
                        </View>
                      </View>
                      <View
                        style={{
                          width: 255,
                          height: 50,
                          borderColor: colors.appYellow,
                          borderWidth: 2,
                          borderRadius: 5,
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: 10,
                          marginTop: 20,
                        }}
                      >
                        <View
                          style={{
                            width: 160,
                            height: 40,
                            justifyContent: "center",
                          }}
                        >
                          <Text>{"CREDIT CARD"}</Text>
                          <Text>{"**** **** **** 0001"}</Text>
                        </View>
                        <View
                          style={{
                            width: 25,
                            height: 25,
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <Image
                            style={{
                              width: 20,
                              height: 20,
                              tintColor: colors.Black,
                            }}
                            source={icons.TowardsArrow}
                          />
                        </View>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      </ScrollView>
      <Loader loading={loading} isShowIndicator={true} />
    </SafeAreaView>
  );
};

export default FavouriteScreen;
