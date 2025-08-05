import React, { useState } from "react";
import { Text, SafeAreaView, Image, TouchableOpacity, ImageBackground } from "react-native";

// Files
import styles from "./styles";

// Global icons
import Images from "../../assets/images";

// Components
import CustomButton from "../../components/CustomButton";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import Loader from '../../components/Loader'

//API
//import { CancelOrder } from "../../api/Methods/auth";

const SuccessScreen = ({ navigation, route }) => {

    const { PlaceOrderId } = route?.params
    console.log('PlaceOrderId  ====>>>', PlaceOrderId);


    const[loading,setLoading] = useState(false)

    //================== CancelOrder API =================================

    // const cancelorderAPI = async (item) => {
    //     setLoading(true)
    //     console.log("ADDRESS ID +++===+++>>>>>>>>>....", item);
    //     try {

    //         const response = await CancelOrder({
    //             placeOrderId: PlaceOrderId
    //         })
    //         console.log('CancelOrder API ====>>>', response.data);
    //         if (response.status === 200) {
    //             Toast.show(response?.data?.message)
    //             //navigation.navigate('SuccessScreen')
    //         }
    //         setLoading(false)

    //     } catch (error) {
    //         console.log('CancelOrder API error===>>', error?.response?.data);
    //         setLoading(false)

    //     }
    // }

    //===================================================================

    return (
        <SafeAreaView style={styles.mainContainer}>
            <ImageBackground
                style={styles.imageBgStyle}
                source={Images.Success}
            >
                <Text style={styles.gotorderText}>
                    {'We got your order!'}
                </Text>
                <Image style={styles.thumbsupimage}
                    source={Images.ThumbsUp}
                />
            </ImageBackground>
            <CustomButton
                label="Return To Cart"
                //onPress={() => navigation.goBack()}
                onPress={() => navigation.navigate('StoreScreen')}
            />
            <TouchableOpacity
                // onPress={() => navigation.goBack()}
                onPress={() => 
                    //cancelorderAPI()
                    navigation.navigate('CancelOrderScreen', {
                        PlaceOrderId: PlaceOrderId
                    })
                }
                style={styles.cancelordertext}>
                <Text style={{
                    fontSize: 16,
                    fontFamily: Fonts.Regular,
                    color: colors.appYellow,

                }}>
                    {'Cancel Order'}
                </Text>
            </TouchableOpacity>
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}


export default SuccessScreen;