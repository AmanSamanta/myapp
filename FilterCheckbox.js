import React, { useState,useEffect} from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  Modal,
  ScrollView
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import colors from "../utils/colors";
import Fonts from "../../src/assets/Fonts/Index";
//component//
import CheckBoxComponent from '../../src/components/CheckBoxComponent';
import ProductsComp from '../components/ProductsComp';
//API
import {
  CategoryApi,
  GetProductBusinessApi,
  ProductByCatagoryApi
} from "../api/Methods/auth";

const FilterCheckbox = ({ setCategorySlug, categoryData ,brands}) => {
  const navigation = useNavigation();
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Category");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [getProductBusiness, setGetProductBusiness]=useState("brand")
  // const [productByCatagoryData, setProductByCatagoryData] = useState("");
  const [isModalVisible, setModalVisible] = useState(false);
  const [productByCatagoryData, setProductByCatagoryData] = useState("");
  
  const toggleDropdown = () => {
    setDropdownVisible(!isDropdownVisible);
    setModalVisible(true);
  };

  useEffect(() => {
    Categorylist();
    // toggleBrandSelection(); 
    BrandCategories();
    GetProductByCatagory();
    console.log("")
    }, []);

  const handleCategoryPress = (category) => {
    setCategorySlug(category.slug);
    setSelectedCategory(category.name);
    setDropdownVisible(false);
    setModalVisible(false);
  };
// extra//
  // const toggleBrandSelection = (brand) => {
  //   if (selectedBrands.includes(brand)) {
  //     setSelectedBrands(selectedBrands.filter((b) => b !== brand));
  //   } else {
  //     setSelectedBrands([...selectedBrands, brand]);
  //   }
  // };

   const Categorylist = async () => {
      setLoading(true);
      try {
        const response = await CategoryApi({
          full_view: 1,
          id: 363,
        });
        console.log("Categories response===>>", response?.data);
        setCategories(response?.data?.data);
      } catch (error) {
        console.log("Categories erroor===>>", error);
      } finally {
        setLoading(false);
      }
    };

// ================= getproduct Api ======================

    const BrandCategories = async () => {
      setLoading(true);
      try {
        const response = await GetProductBusinessApi({
          id: 363,
          // id: 10,
          first_name: '',
          full_name: ""
        });
        console.log("getProductBusiness response===>>", response?.data?.data);
        setGetProductBusiness(response?.data?.data);
      } catch (error) {
        console.log("getProductBusiness erroor===>>", error);
      } finally {
        setLoading(false);
      }
    };

// ==================== productbycategory Api =====================

    const GetProductByCatagory = async (slug) => {
        setLoading(true);
        try {
          const response = await ProductByCatagoryApi({
            limit: 10,
            category_slug: Item.slug,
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

  return (
    
    <View style={styles.container}>
  {/* Dropdown Section */}
  <View style={styles.dropdownSection}>
    <TouchableOpacity style={styles.dropdownHeader} onPress={toggleDropdown}>
      <Text style={styles.dropdownText}>{selectedCategory}</Text>
    </TouchableOpacity>

    {isDropdownVisible && (
      <View style={styles.dropdownList}>
        {categories?.map((category, index) => (
          <TouchableOpacity key={index} onPress={() => handleCategoryPress(category)}>
            <Text style={styles.dropdownItem}>{category?.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    )}
  </View>

  {/* Brand Section with Checkboxes */}
  {Array.isArray(getProductBusiness) && getProductBusiness.length > 0 && (
    <View style={styles.brandSection}>
      <Text style={styles.brandTitle}>Brand</Text>
      {getProductBusiness.map((brand, index) => (
        <View key={index} style={styles.checkboxContainer}>
          <CheckBoxComponent style={styles.customCheckbox} />
          <Text style={styles.checkboxLabel}>{brand?.first_name}</Text>
        </View>
      ))}
    </View>
  )}
</View>
)
};
const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignSelf: "center",
    paddingBottom: 20,
  },
  dropdownSection: {
    marginBottom: 10,
  },
  dropdownHeader: {
    padding: 10,
    borderWidth: 1,
    borderColor: colors.Gray,
    borderRadius: 5,
    backgroundColor: colors.white,
  },
  dropdownText: {
    fontSize: 16,
    fontFamily: Fonts.Medium,
    color: colors.Black,
  },
  dropdownList: {
    backgroundColor: colors.Gray,
    borderWidth: 1,
    borderColor: colors.Gray,
    borderRadius: 5,
    marginTop: 5,
  },
  dropdownItem: {
    padding: 10,
    fontSize: 16,
    fontFamily: Fonts.Bold,
    color: colors.Black,
  },
  // brand style features //
  // brandTitle: {
  //   fontSize: 20,
  //   fontWeight: "bold",
  //   marginTop: 5,
  //   marginLeft: 20,
  //   color:colors.CopperRed
  // },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",  
    justifyContent: "flex-start",
    marginVertical: -10,
    marginHorizontal: 18, 
    marginLeft:-2,
    marginRight:+150,
    padding: 5,  
    color:colors.CopperRed
  },
  checkboxLabel: {
    fontSize: 16,
    // marginLeft: 8,
    marginLeft:-175,
    marginRight:10,
    padding: 2,  
    color:colors.Black
  },
  brandContainer: {
    flexDirection: "row", 
    alignItems: "center",  
    marginBottom: 10, 
    color:colors.Black  
  },
  // customCheckbox: {
  //   width: 20, 
  //   height: 20, 
  //   borderWidth: 2,  
  //   borderColor: colors.CopperRed,  
  //   backgroundColor: colors.greenColor,
  //   borderRadius: 5,  
  //   marginRight: 10,  
  // },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    
  },
  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 10,
    alignItems: "center",
  },
  dropdownItem: {
    fontSize: 18,
    padding: 10,
    textAlign: "center",
  },
  closeButton: {
    marginTop: 15,
    fontSize: 16,
    color: "red",
  },
  ScrollView: {
    flex: 1,
    backgroundColor: "#fff", // Change background color if needed
    paddingVertical: 10, // Space on top and bottom
  },
  

});

export default FilterCheckbox;
