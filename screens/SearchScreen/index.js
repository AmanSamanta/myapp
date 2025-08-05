import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, Modal, ScrollView, FlatList } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import CheckBox from '@react-native-community/checkbox';

// Files
import styles from "./styles";

// Global icons
import icons from "../../assets/icons";
import { Ionicons } from 'react-native-vector-icons/Ionicons';

// Components
import CustomInput from "../../components/CustomInput";
// import SearchCategories from "../../components/SearchCategories";
import CheckBoxComponent from '../../components/CheckBoxComponent'
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import CustomButton from "../../components/CustomButton";
import Loader from "../../components/Loader";

// API
import { ProductByCatagoryApi, GetProductBusinessApi, CategoriesApi } from '../../api/Methods/auth'
import ProductsComp from "../../components/ProductsComp";

//Redux
import { useDispatch, useSelector } from 'react-redux';
import { GuestUser, UserDetails } from "../../Redux/actions";


const SearchScreen = ({ navigation }) => {

    const isFocused = useIsFocused()

    const [isVisible, setIsVisible] = useState(false)
    const [loading, setLoading] = useState(false)
    const [searchText, setSearchText] = useState('')


    const { isGuestUser, userDetails } = useSelector(state => state.authToken)
    const [currentLat, setCurrentLat] = useState('')
    const [currentLng, setCurrentLng] = useState('')
    const [selectedCategorySlug, setSelectedCategorySlug] = useState('')
    const [selectedSubCategorySlug, setSelectedSubCategorySlug] = useState('all')
    const [selectedBusinessId, setSelectedBusinessId] = useState([])
    const [productsData, setProductsData] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [maximumPage, setMaximumPage] = useState(1);
    const [productsBusinessArr, setProductsBusinessArr] = useState([])
    const [productsCategoryArr, setProductsCategoryArr] = useState([])
    const [selectedBusinessOrCategoryArr, setSelectedBusinessOrCategoryArr] = useState([])


    useEffect(() => {
        getCurrentLocation()
        GetAllProducts()
        getProductBusiness()
        getProductCategories()
    }, [])

    useEffect(() => {
        searchText === '' && GetAllProducts()
    }, [selectedBusinessId, selectedCategorySlug, selectedSubCategorySlug])


    // ===================== Get Current location ========================
    const getCurrentLocation = async () => {
        setLoading(true)
        try {
            // Geolocation.getCurrentPosition(async (info) => {
            //     setCurrentLat(info?.coords?.latitude)
            //     setCurrentLng(info?.coords?.longitude)
            //     console.log(info)

            //     const response = await fetch(
            //         `https://maps.googleapis.com/maps/api/geocode/json?latlng=${info?.coords?.latitude},${info?.coords?.longitude}&key=AIzaSyBOwwGUZwwgvqRelnZjAmdc7ctEcj4I2ew`
            //     );
            //     const json = await response.json();
            //     console.log("JSON ==+ = == = = > >> > >", json);
            //     setCurrentAddress(json?.results[1]?.formatted_address)
            // });

        } catch (error) {
            console.error(error);
        }
        finally {
            setLoading(false)
        }
    }

    //===================== GetProductByStoreAPI ========================
    const GetAllProducts = async () => {
        // console.log("filterBusinessParams", selectedBusinessId)
        // console.log("filterCategoryParams", selectedCategorySlug)
        setLoading(true);
        setSearchText('')
        try {
            const response = await ProductByCatagoryApi({
                page: currentPage,
                limit: 12,
                category_slug: selectedCategorySlug,
                sub_category_slug: selectedSubCategorySlug,
                selected_business: selectedBusinessId.toString(),
                id: isGuestUser ? null : userDetails?.id,
            });
            // console.log("Products response===>>", response?.data);
            setProductsData(response?.data?.data);
        } catch (error) {
            console.log("Products erroor===>>", error);
        } finally {
            setLoading(false);
        }
    };
    //=================================================================

    //===================== GetProductTextSearchAPI ========================
    const GetSearchProducts = async (text) => {
        setLoading(true);
        setSelectedCategorySlug()
        setSelectedSubCategorySlug('all')
        setSelectedBusinessId([])
        setSelectedBusinessOrCategoryArr([])
        try {
            const response = await ProductByCatagoryApi({
                page: currentPage,
                limit: 12,
                id: isGuestUser ? null : userDetails?.id,
                search: text
            });
            // console.log("Products response===>>", response?.data);
            setProductsData(response?.data?.data);
        } catch (error) {
            console.log("Products erroor===>>", error);
        } finally {
            setLoading(false);
        }
    };
    //=================================================================

    // ========================= Business Api =========================
    const getProductBusiness = async () => {
        setLoading(true);
        try {
            const response = await GetProductBusinessApi({
                id: isGuestUser ? null : userDetails?.id,
            });
            // console.log("getProductBusiness response===>>", response?.data?.data);
            setProductsBusinessArr(response?.data?.data);
        } catch (error) {
            console.log("getProductBusiness erroor===>>", error);
        } finally {
            setLoading(false);
        }
    };
    //======================================================================

    // ========================== Categories Api ===========================
    const getProductCategories = async () => {
        setLoading(true);
        try {
            const response = await CategoriesApi({
                id: isGuestUser ? null : userDetails?.id,
                full_view: 1,
            });
            // console.log("getProductCategories response===>>", response?.data?.data);
            setProductsCategoryArr(response?.data?.data);
        } catch (error) {
            console.log("getProductCategories erroor===>>", error);
        } finally {
            setLoading(false);
        }
    };
    //=========================================================================


    const businessRenderItem = ({ item, index }) => {
        let isSelected = selectedBusinessId.includes(item?.id) ? true : false
        return (
            <View style={{ width: "90%", marginStart: 25, }}>
                <CheckBoxComponent
                    Text={item?.first_name}
                    isSelected={isSelected}
                    onClick={(value, _id,) => {
                        // console.log("checkBox", value +"-"+ _id)
                        setSelectedBusinessId((prev) => prev.includes(item?.id) ? prev.filter(i => i !== item?.id) : [...prev, item?.id]);
                        value ? addSelectedBusinessOrCategoryArr(item?.id, item?.first_name, '', '', '', 'business') : removeSelectedBusinessOrCategoryArr('business', item?.id)
                        GetAllProducts()
                    }}
                />
            </View>
        )
    }

    const categoryRenderItem = ({ item, index }) => {
        const isExpanded = selectedCategorySlug === item.slug;
        let isSelected = selectedCategorySlug === item?.slug ? true : false
        return (
            <View style={{ width: "90%", marginStart: 25, }}>
                {/* {
                    item?.subCategories ?
                        <>
                            <TouchableOpacity
                                style={{
                                    marginTop: 0
                                }}
                                onPress={() => toggleExpand(item.slug)}>
                                <CheckBoxComponent
                                    Text={item?.name}
                                    onClick={(value, _id,) => {
                                        //saveDrinkTypeFilter(_id, value, item?.first_name)
                                    }}
                                />
                                <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={20} />
                            </TouchableOpacity>
                            {
                                isExpanded && (
                                    <FlatList
                                        style={styles.flatlistView}
                                        data={item?.subCategories}
                                        renderItem={
                                            <CheckBoxComponent
                                                Text={item?.name}
                                                onClick={(value, _id,) => {
                                                    //saveDrinkTypeFilter(_id, value, item?.first_name)
                                                }}
                                            />
                                        }
                                    />
                                )
                            }
                        </>
                        : */}

                <TouchableOpacity style={styles.checkBoxView}
                    onPress={() => {
                        // onClick(!isCheck, props.Text)
                        // setIsCheck(!isCheck)
                        isSelected = !isSelected
                        isSelected ? setSelectedCategorySlug(item?.slug) : setSelectedCategorySlug('all')
                        isSelected ? addSelectedBusinessOrCategoryArr('', item?.name, item?.slug, '', '', 'category') : removeSelectedBusinessOrCategoryArr('category', item?.slug)
                        // GetAllProducts()
                    }}>
                    <CheckBox
                        onValueChange={(value) => {
                            // onClick(value, props.Text)
                            isSelected = !isSelected
                            isSelected ? setSelectedCategorySlug(item?.slug) : setSelectedCategorySlug('all')
                            isSelected ? addSelectedBusinessOrCategoryArr('', item?.name, item?.slug, '', '', 'category') : removeSelectedBusinessOrCategoryArr('category', item?.slug)
                            // GetAllProducts()
                        }}
                        value={isSelected}
                    />
                    <Text style={{
                        fontSize: 16,
                        fontFamily: Fonts.Regular,
                        color: colors.Black,
                        marginLeft: 10,
                    }}>{item?.name}</Text>
                </TouchableOpacity>

                {/* } */}
            </View>
        )
    }

    const addSelectedBusinessOrCategoryArr = (businessId, name, categorySlug, subCategorySlug, subCategoryName, type) => {
        type === 'category' && setSelectedBusinessOrCategoryArr(prevItems => prevItems.filter(item => item.type !== 'category'));
        const newItem = {
            id: Math.random().toString(),
            businessId: businessId,
            name: name,
            categorySlug: categorySlug,
            subCategorySlug: subCategorySlug,
            subCategoryName: subCategoryName,
            type: type
        };
        setSelectedBusinessOrCategoryArr(prevItems => [...prevItems, newItem]);
    };

    const removeSelectedBusinessOrCategoryArr = (type, checkingData) => {
        if (type === 'business') {
            setSelectedBusinessOrCategoryArr(prevItems => prevItems.filter(item => item.businessId !== checkingData));
            setSelectedBusinessId((prev) => prev.includes(checkingData) ? prev.filter(i => i !== checkingData) : [...prev, checkingData]);
        } else {
            setSelectedBusinessOrCategoryArr(prevItems => prevItems.filter(item => item.categorySlug !== checkingData));
            setSelectedCategorySlug('')
        }
    };

    const selectedItemRenderItem = ({ item, index }) => {
        return (
            <View style={styles.pill}>
                <Text style={{
                    fontSize: 15,
                    fontFamily: Fonts.Regular,
                    color: colors.TextColor,
                }}>
                    {item?.name}
                </Text>
                <TouchableOpacity style={{ backgroundColor: colors.TextColor, borderRadius: 12, marginLeft: 5 }}
                    onPress={() => {
                        if (item?.type === 'business') {
                            removeSelectedBusinessOrCategoryArr(item?.type, item?.businessId)
                        } else {
                            removeSelectedBusinessOrCategoryArr(item?.type, item?.categorySlug)
                        }
                    }}>
                    <Image style={{ width: 7, height: 7, tintColor: colors.white, margin: 6 }} source={icons.CrossIcon} />
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <CustomInput
                mainStyle={styles.searchbarContainer}
                innerStyle={{ width: '55%' }}
                // openFile={() => navigation.navigate("BrowsingScreen")}
                // onFocus={() => navigation.navigate("BrowsingScreen")}
                fileIcon={icons.Searach}
                icon={icons.Tune}
                placeholder={'Search your products here...'}
                value={searchText}
                iconStyle={styles.filtericon}
                onPress={() => setIsVisible(true)}
                onChangeText={val => {
                    GetSearchProducts(val)
                    setSearchText(val)
                }}
            />
            {
                selectedBusinessOrCategoryArr?.length > 0 ?
                    <View style={{ height: 40, marginTop: 13 }}>
                        <FlatList
                            horizontal
                            data={selectedBusinessOrCategoryArr}
                            renderItem={selectedItemRenderItem}
                            keyExtractor={item => item.id}
                            contentContainerStyle={styles.list}
                            showsHorizontalScrollIndicator={false}
                        />
                    </View> : null
            }
            <View style={{}}>
                <ProductsComp
                    data={productsData?.products}
                    navigation={navigation}
                />
            </View>

            <View>
                <Modal
                    transparent={true}
                    visible={isVisible}
                >
                    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.7)' }}>
                        <View style={styles.mainSpecialDrinksContainer}>
                            <View style={styles.crossiconView}>
                                <Text style={{
                                    fontSize: 25,
                                    fontFamily: Fonts.SemiBold,
                                    color: colors.Black,
                                    marginLeft: 20
                                }}>
                                    {'Filters'}
                                </Text>
                                <TouchableOpacity
                                    onPress={() => setIsVisible(false)}
                                >
                                    <Image style={{ width: 24, height: 21 }} source={icons.CrossIcon} />
                                </TouchableOpacity>
                            </View>

                            <Text style={{
                                fontSize: 16,
                                fontFamily: Fonts.Regular,
                                color: colors.Black,
                                marginLeft: 20,
                                marginTop: 15
                            }}>
                                {'Choose filters that will help you find your products faster.'}
                            </Text>
                            <ScrollView style={{ marginTop: 20, }}>
                                <Text style={{
                                    fontSize: 16,
                                    fontFamily: Fonts.Medium,
                                    color: colors.Black,
                                    marginLeft: 20,
                                    marginTop: 10
                                }}>
                                    {'By Brand'}
                                </Text>
                                <FlatList
                                    style={styles.flatlistView}
                                    data={productsBusinessArr}
                                    renderItem={businessRenderItem}
                                />
                                <Text style={{
                                    fontSize: 16,
                                    fontFamily: Fonts.Medium,
                                    color: colors.Black,
                                    marginLeft: 20,
                                    marginTop: 20
                                }}>
                                    {'By Category'}
                                </Text>
                                <FlatList
                                    style={styles.flatlistView}
                                    data={productsCategoryArr}
                                    keyExtractor={(item) => item.id}
                                    renderItem={categoryRenderItem}
                                />
                            </ScrollView>
                            <CustomButton
                                label={"Apply Filter"}
                                onPress={() => {
                                    GetAllProducts()
                                    setIsVisible(false)
                                }}
                                style={{ marginTop: 10, marginBottom: 10 }}
                            />
                        </View>

                    </View>

                </Modal>

            </View>
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}


export default SearchScreen;