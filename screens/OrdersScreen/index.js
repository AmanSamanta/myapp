import React, {useState, useEffect} from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, FlatList } from "react-native";
import { useIsFocused } from "@react-navigation/native";

// Files
import styles from './styles';
import icons from "../../assets/icons";

// Components
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import Loader from "../../components/Loader";

// API
import { GetOrdersAPI } from "../../api/Methods/auth";
import HeaderHome from "../../components/HeaderHome";

const OrdersScreen = ({ navigation, route }) => {

    const isFocused = useIsFocused()

    const [loading, setLoading] = useState(false)
    const [orders, setOrders] = useState('')

    useEffect(() => {
        getorder()
    }, [isFocused])

    //================ GetOrders API ====================
    const getorder = async () => {
        setLoading(true)
        try {
            const response = await GetOrdersAPI()
            console.log('Get Orders API ===>>>', response.data?.data?.data);
            setOrders(response.data?.data?.data)
            setLoading(false)
        } catch (error) {
            console.log("Get Orders error ===== ++ >>>", error);
            setLoading(false)
        }
    }


    //===================================================================
    const cartitems = [
        {
            id: 1,
            OrderNo: '#38429374328',
            DateTime: 'June 15, 2022 at 6:15 PM',
            Items: '2 Items',
            orderDetails: 'Barclays Premium Beer x 1, Smrinoff Lemon Vodka x 1',
            Location: 'Track Order',
            Price: '$ 6.90'
        },
        {
            id: 2,
            OrderNo: '#12739284743',
            DateTime: 'June 15, 2022 at 6:15 PM',
            Items: '2 Items',
            orderDetails: 'Barclays Premium Beer x 1, Smrinoff Lemon Vodka x 1',
            Location: 'Re-Order',
            Price: '$ 2.98'
        },
        {
            id: 3,
            OrderNo: '#10002938425',
            DateTime: 'June 15, 2022 at 6:15 PM',
            Items: '2 Items',
            orderDetails: 'Barclays Premium Beer x 1, Smrinoff Lemon Vodka x 1',
            Location: 'Track Order',
            Price: '$ 12.90'
        },
        {
            id: 4,
            OrderNo: '#38429374328',
            DateTime: 'June 15, 2022 at 6:15 PM',
            Items: '2 Items',
            orderDetails: 'Barclays Premium Beer x 1, Smrinoff Lemon Vodka x 1',
            Location: 'Re-Order',
            Price: '$ 10.70'
        },
        {
            id: 5,
            OrderNo: '#10002938425',
            DateTime: 'June 15, 2022 at 6:15 PM',
            Items: '2 Items',
            orderDetails: 'Barclays Premium Beer x 1, Smrinoff Lemon Vodka x 1',
            Location: 'Track Order',
            Price: '$ 4.33'
        },
    ]

    const renderItem = ({ item, index }) => {
        return (
            <View style={styles.orderView}>
                <View style={styles.orderDetailView}>
                    <View style={styles.orderDesc}>
                        <Text style={{ fontSize: 14, fontFamily: Fonts.SemiBold, color: colors.Black }}>
                            {"#"+item?.orderNo}
                        </Text>
                        <Text style={{ fontSize: 14, fontFamily: Fonts.Regular, color: colors.Black }}>
                            {item?.deliveryTime}
                        </Text>
                        <Text style={{ fontSize: 10, fontFamily: Fonts.Medium, color: colors.Black, marginTop:10 }}>
                            {item?.numberOfItems + " items"}
                        </Text>
                        <Text style={{ fontSize: 8, fontFamily: Fonts.Regular, color: colors.appGray, marginTop:5 }}>
                            {item?.orderWithQuantity}
                        </Text>
                    </View>
                    <View style={styles.orderLocPriceview}>
                        <View style={styles.locPriceAdjustment}>
                            <View style={{flexDirection:'row', width:80, justifyContent:'space-between'}}>
                                <Image style={{width:16, height:16}} source={item.Location==='Track Order'?icons.Location:icons.Refresh} />
                            <Text style={{ fontSize: 12, fontFamily: Fonts.Medium, color: colors.appYellow }}>
                                {item?.orderStatus}
                            </Text>
                            </View>
                            <Text style={{ fontSize: 20.44, fontFamily: Fonts.Medium, color: colors.appYellow }}>
                                {item?.payablePrice}
                            </Text>
                        </View>

                    </View>
                </View>
            </View>
        )
    }



    return (
        <SafeAreaView style={styles.mainContainer}>
            <HeaderHome
                onPress={() => navigation.goBack()}
                heading={"Check-Out"}
            />
            <FlatList
                style={styles.flatlistView}
                showsVerticalScrollIndicator={false}
                data={orders}
                renderItem={renderItem}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default OrdersScreen;