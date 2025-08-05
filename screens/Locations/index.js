import React, { useEffect, useState } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, Image, Modal } from "react-native";
import MapView from 'react-native-maps';
import { Marker } from 'react-native-maps';
import Toast from "react-native-simple-toast";
// Files
import styles from "./styles";
import Fonts from "../../assets/Fonts/Index"
import colors from "../../utils/colors";

// Components
import CustomButton from '../../components/CustomButton'
import CustomInput from '../../components/CustomInput'
import AuthHeader from "../../components/Header";
import Loader from '../../components/Loader'

// API
import {GetALLAddress} from '../../api/Methods/auth'

const Locations = (props) => {

    const [coordinates, setCoordinates] = useState({
        latitude: 38.7041,
        longitude: 77.1025,
        // latitudeDelta:41.2800,
        // longitudeDelta:0.1956
    })
    const [loading, setLoading] = useState(false)
    const [getCurrentLocation, setGetCurrentLocation] = useState('')

    useEffect(() => {
        setCoordinates(props?.coordinates)
        // console.log('in locations===>>', coordinates?.longitude);
        getLocation()
    }, [props?.coordinates])

    const getLocation = async () => {
        setLoading(true)
        try {
            const response = await fetch(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${coordinates?.latitude},${coordinates?.longitude}&key=AIzaSyBOwwGUZwwgvqRelnZjAmdc7ctEcj4I2ew`
            );
            const json = await response.json();
            console.log("JSON ==+ = == = = > >> > >",json);
            setCoordinates(json?.results[1]?.formatted_address)
          } catch (error) {
            console.error(error);
          }
          finally{
              setLoading(false)

          }
    }

    return (

        < Modal
            animationType='slide'
            visible={props.isVisible} >
            <SafeAreaView style={{ width: '100%', height: '100%', backgroundColor: colors.white }}>
                <AuthHeader

                    onPress={props.onClose}
                    heading={"Confirm your address"}
                />
                <View style={styles.mapView}>
                    <MapView
                        style={ styles.map}
                        initialRegion={{
                            latitude: 37.78825,
                            longitude: -122.4324,
                            latitudeDelta: 0.0922,
                            longitudeDelta: 0.0421,
                        }}
                    />

                    <TouchableOpacity
                        onPress={
                            props.onOpenAdjustPin
                        }
                        style={styles.adjustpinView}>
                        <Text style={{
                            fontSize: 20,
                            fontFamily: Fonts.Regular,
                            color: colors.Black
                        }}>
                            {'Adjust Pin'}
                        </Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.LocationText}>
                    {coordinates}
                </Text>
                {/* <CustomInput
                    mainStyle={styles.inputContainerStyle}
                    placeholder={"Suite/Apartment"}
                />
                <CustomInput
                    mainStyle={styles.inputContainerStyle1}
                    placeholder={"Building Name"}
                /> */}
                <View style={styles.addresstagView}>
                    <Text style={styles.addresstagText}>
                        {'Address Tag'}
                    </Text>
                    <CustomInput
                        mainStyle={styles.inputContainerStyle2}
                        placeholder={"Home, Work, Office, etc."}
                        value={props.value}
                        onChangeText={props.onChangeText}
                    />
                </View>
                <CustomButton
                    label={"Confirm Address"}
                    // onPress={() => navigation.navigate('AddCreditDebitCard')}
                    onPress={props.onConfirmPress}
                />
                <Loader loading={loading} isShowIndicator={true} />
            </SafeAreaView>
        </Modal >
    )
}

export default Locations