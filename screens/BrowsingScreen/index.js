import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, FlatList } from "react-native";
import { useIsFocused } from "@react-navigation/native";

// Files
import styles from "./styles";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import icons from "../../assets/icons";

// Components
import CustomInput from "../../components/CustomInput";
import Loader from "../../components/Loader";

// API
import { InsertSearch } from "../../api/Methods/auth";
import { GetSearch } from "../../api/Methods/auth";
import { AutoComplete } from "../../api/Methods/auth";

const BrowsingScreen = ({ navigation }) => {
    const isFocused = useIsFocused()

    const [loading, setLoading] = useState(false)
    const [searchItem, setIsSearchItem] = useState('')
    const [recentSearch, setRecentSearch] = useState('')
    const [topSearch, setTopSearch] = useState('')
    const [autocompleteData, setAutocompleteData] = useState('')


    useEffect(() => {
        searchItems()
        autocomplete()
    }, [isFocused])

    //===================== GetSearch API ==============================
    const searchItems = async () => {
        try {
            setLoading(true)
            const response = await GetSearch()
            console.log('Get Search API===>>>', response.data?.data);
            setRecentSearch(response.data?.data?.recent)
            setTopSearch(response.data?.data?.top)
            setLoading(false)
        } catch (error) {
            console.log("error===>>>", error?.response?.data);
            setLoading(false)
        }
    }
    //===================================================================
    //===================== AutoComplete API ==============================
    const autocomplete = async () => {
        try {
            setLoading(true)
            const response = await AutoComplete(searchItem)
            console.log('AutoCompletee   eeee API===>>>', response.data?.data);
            setLoading(false)
        } catch (error) {
            console.log("AutoCompletee   eeee error===>>>", error?.response?.data);
            setLoading(false)
        }
    }
    //===================================================================
    //===================== search API ==============================
    const search = async () => {
        setLoading(true)
        try {

            const response = await InsertSearch({
                name: searchItem
            })
            console.log('InsertSearch ====>>>', response.data);
        } catch (error) {
            console.log('InsertSearch error===>>', error);
        }

        finally {
            setLoading(false)
        }
    }
    //===================================================================

    const recentRenderItem = ({ item, index }) => {
        return (
            <TouchableOpacity style={{
                width: "70%",
                flexDirection: 'row',
                alignSelf: 'center',
                marginTop: 30
            }}>
                <View style={{
                    width: "15%",
                    justifyContent: 'center'
                }}>
                    <Image style={{ width: 20, height: 20 }} source={icons.Searach} />
                </View>
                <View style={{
                    width: "80%",
                    justifyContent: 'center'
                }}>
                    <Text style={{
                        fontSize: 16,
                        fontFamily: Fonts.Regular,
                        color: colors.Black
                    }}>
                        {item?.name}
                    </Text>
                </View>

            </TouchableOpacity>
        )
    }
    const topRenderItem = ({ item, index }) => {
        return (
            <TouchableOpacity style={{
                width: "70%",
                flexDirection: 'row',
                alignSelf: 'center',
                marginTop: 30
            }}>
                <View style={{
                    width: "15%",
                    justifyContent: 'center'
                }}>
                    <Image style={{ width: 20, height: 20 }} source={icons.Searach} />
                </View>
                <View style={{
                    width: "80%",
                    justifyContent: 'center'
                }}>
                    <Text style={{
                        fontSize: 16,
                        fontFamily: Fonts.Regular,
                        color: colors.Black
                    }}>
                        {item?.name}
                    </Text>
                </View>

            </TouchableOpacity>
        )
    }

    const autocompletetext = [
        {
            id: 1,
            text: 'helo'

        },
        {
            id: 2,
            text: 'helo'

        },
        {
            id: 3,
            text: 'helo'

        },
    ]
    const autocompleteRenderItem = ({ item, index }) => {
        return (
            <TouchableOpacity style={{
                width: "90%",
                height:50,
                alignSelf: 'center',
                justifyContent:'center',
                paddingHorizontal:10,
                backgroundColor: colors.appBackground,
                // marginTop: 30
            }}>
                <Text style={{
                    fontSize: 16,
                    fontFamily: Fonts.Regular,
                    color: colors.Black
                }}>
                    {item?.text}
                </Text>
            </TouchableOpacity>
            // </View>
        )
    }
    return (
        <SafeAreaView style={styles.mainContainer}>
            <CustomInput
                mainStyle={styles.searchbarContainer}
                openFile={() => navigation.goBack()}
                fileIconStyle={styles.backicon}
                fileIcon={icons.SearchBack}
                placeholder={'Beer, Wine, Bars, etc'}
                iconStyle={styles.filtericon}
                icon={icons.Searach}
                value={searchItem}
                onChangeText={(text) => setIsSearchItem(text)}
                onPress={() => search()}
            />
            {searchItem?.length > 0 ? <FlatList
                showsVerticalScrollIndicator={false}
                data={autocompletetext}
                renderItem={autocompleteRenderItem}
            /> : null}
            {searchItem?.length < 1 ?
                <>
                    <View style={{
                        width: "80%",
                        alignSelf: 'center',
                        alignSelf: 'center',
                        marginTop: 30
                    }}>
                        <Text style={{
                            fontSize: 16,
                            fontFamily: Fonts.SemiBold,
                            color: colors.Black
                        }}>
                            {'Recent'}
                        </Text>
                    </View>
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        data={recentSearch}
                        renderItem={recentRenderItem}
                    />
                    <View style={{
                        width: "80%",
                        alignSelf: 'center',
                        alignSelf: 'center',
                        // marginTop:30
                    }}>
                        <Text style={{
                            fontSize: 16,
                            fontFamily: Fonts.SemiBold,
                            color: colors.Black
                        }}>
                            {'Top Searches'}
                        </Text>
                    </View>
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        data={topSearch}
                        renderItem={topRenderItem}
                    />
                </> : null}

            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}


export default BrowsingScreen;