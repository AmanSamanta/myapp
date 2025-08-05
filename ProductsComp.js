import React, { useEffect } from "react";
import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  Text,
  FlatList,
} from "react-native";
import colors from "../utils/colors";
import images from "../assets/images";
import Fonts from "../assets/Fonts/Index";
import icons from "../assets/icons";

const ProductsComp = (props) => {
  const { data, onFavPress, Propular } = props;

  const renderItem = ({ item }) => {
    // console.log('item==>>', item);
    return (
      <TouchableOpacity
        style={styles.mainContainer}
        onPress={() =>
          props.navigation.navigate("ProductDetails", {
            Item: item,
          })
        }
      >
        <View style={[styles.imageContainerStyle]}>
          <Image
            style={styles.imageView}
            source={{ uri: item?.default_image?.image }}
            borderBottomLeftRadius={10}
            borderTopLeftRadius={10}
          />
        </View>
        <View style={styles.labelViewContainer}>
          <Text
            style={{
              fontSize: 16,
              fontFamily: Fonts.Bold,
              color: colors.TextColor,
            }}
          >
            {item?.name}
          </Text>
          <Text style={{ fontSize: 10, fontFamily: Fonts.Medium, color: colors.drinkDescriptionColor }}>
                        {/* {item?.unit + "ml "} */}
                    </Text>
          <Text
            style={{
              fontSize: 20,
              fontFamily: Fonts.Medium,
              color: colors.MainHeadingTextColor,
            }}
          >
            {"$ " + item?.price.toFixed(2)}
          </Text>
        </View>

        {/* <TouchableOpacity style={styles.heartview}
                    onPress={onFavPress}
                >
                    <Image style={styles.hearticon} source={icons.HeartOutLine} />
                </TouchableOpacity> */}
      </TouchableOpacity>
    );
  };

  return (
    <FlatList style={styles.flatlistView} data={data} renderItem={renderItem} />
  );
};

const styles = StyleSheet.create({
  imageContainerStyle: {
    width: 110,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  imageView: {
    width: "100%",
    height: 95,
    resizeMode: "cover",
  },
  mainContainer: {
    width: "100%",
    height: 100,
    alignSelf: "center",
    justifyContent: "space-between",
    alignItems: "center",
    borderColor: colors.appBackground,
    borderWidth: 3,
    borderRadius: 10,
    flexDirection: "row",
    marginTop: 10,
  },
  drinknameTExt: {
    fontSize: 18,
    fontFamily: Fonts.Regular,
    color: colors.Black,
  },
  flatlistView: {
    width: "100%",
    alignSelf: "center",
    paddingBottom: 20,
  },
  labelViewContainer: {
    width: "72%",
    height: 60,
    marginLeft: 10,
    justifyContent: "space-between",
  },
  hearticon: {
    width: 24,
    height: 24,
  },
  heartview: {
    width: "10%",
    height: 80,
    alignItems: "center",
  },
});

export default ProductsComp;


// import React, { useState } from "react";
// import {
//   StyleSheet,
//   View,
//   TouchableOpacity,
//   Text,
//   FlatList,
//   Image,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import colors from "../utils/colors";
// import Fonts from "../assets/Fonts/Index";

// const ProductsComp = (props) => {
//   const navigation = useNavigation(); 
//   const { data } = props;

//   const [isDropdownVisible, setDropdownVisible] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("All Category");

//   const categories = ["Dresses", "Jewelry", "Shoes", "Accessories", "Handbags"];

//   const toggleDropdown = () => {
//     setDropdownVisible(!isDropdownVisible);
//   };

//   const handleCategoryPress = (item) => {
//     // setSelectedCategory(category);
//     setDropdownVisible(false);
//     props.navigation.navigate("ProductDetails", { Item: item }); 
//   };

//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.mainContainer}
//       onPress={() =>
//         props.navigation.navigate("ProductDetails", { Item: item })
//       }
//     >
//       <View style={styles.imageContainerStyle}>
//         <Image
//           style={styles.imageView}
//           source={{ uri: item?.default_image?.image }}
//           borderBottomLeftRadius={10}
//           borderTopLeftRadius={10}
//         />
//       </View>
//       <View style={styles.labelViewContainer}>
//         <Text style={styles.productText}>{item?.name}</Text>
//         <Text style={styles.priceText}>{"$ " + item?.price.toFixed(2)}</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Dropdown Section */}
//       <View style={styles.dropdownSection}>
//         <TouchableOpacity style={styles.dropdownHeader} onPress={toggleDropdown}>
//           <Text style={styles.dropdownText}>{selectedCategory}</Text>
//         </TouchableOpacity>
//         {isDropdownVisible && (
//           <View style={styles.dropdownList}>
//             {categories.map((category, index) => (
//               <TouchableOpacity key={index} onPress={() => handleCategoryPress(category)}>
//                 <Text style={styles.dropdownItem}>{category}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         )}
//       </View>

//       {/* Products List */}
//       <FlatList style={styles.flatlistView} data={data} renderItem={renderItem} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     width: "100%",
//     alignSelf: "center",
//     paddingBottom: 20,
//   },
//   dropdownSection: {
//     marginBottom: 10,
//   },
//   dropdownHeader: {
//     padding: 10,
//     borderWidth: 1,
//     borderColor: colors.Gray,
//     borderRadius: 5,
//     backgroundColor: colors.White,
//   },
//   dropdownText: {
//     fontSize: 16,
//     fontFamily: Fonts.Medium,
//     color: colors.Black,
//   },
//   dropdownList: {
//     backgroundColor: colors.White,
//     borderWidth: 1,
//     borderColor: colors.Gray,
//     borderRadius: 5,
//     marginTop: 5,
//   },
//   dropdownItem: {
//     padding: 10,
//     fontSize: 16,
//     fontFamily: Fonts.Regular,
//     color: colors.Black,
//   },
//   imageContainerStyle: {
//     width: 110,
//     height: 100,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   imageView: {
//     width: "100%",
//     height: 95,
//     resizeMode: "cover",
//   },
//   mainContainer: {
//     width: "100%",
//     height: 100,
//     alignSelf: "center",
//     justifyContent: "space-between",
//     alignItems: "center",
//     borderColor: colors.appBackground,
//     borderWidth: 3,
//     borderRadius: 10,
//     flexDirection: "row",
//     marginTop: 10,
//   },
//   productText: {
//     fontSize: 18,
//     fontFamily: Fonts.Regular,
//     color: colors.Black,
//   },
//   priceText: {
//     fontSize: 20,
//     fontFamily: Fonts.Medium,
//     color: colors.MainHeadingTextColor,
//   },
//   flatlistView: {
//     width: "100%",
//     alignSelf: "center",
//   },
//   labelViewContainer: {
//     width: "72%",
//     height: 60,
//     marginLeft: 10,
//     justifyContent: "space-between",
//   },
// });

// export default ProductsComp;
