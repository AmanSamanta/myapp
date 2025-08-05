import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, Modal, SafeAreaView } from "react-native";
import MapView from 'react-native-maps';
import { Marker } from 'react-native-maps';

// Files
import styles from "./styles";
import icons from '../../assets/icons/index'
import CustomButton from '../../components/CustomButton'
import colors from "../../utils/colors";

const AdjustingPin = (props) => {

    const { onDrag } = props

    const [coordinateValues, setCoordinateValues] = useState({
        latitude: 28.7041,
        longitude: 77.1025,
        latitudeDelta: 41.2800,
        longitudeDelta: 0.1956
    })

    return (
        <View>
            <Modal
                animationType='slide'
                visible={props.isAdjustingPin}>
                <SafeAreaView style={{ width: '100%', height: '100%', backgroundColor: colors.white }}>

                    <View style={styles.mapView}>
                        <MapView
                            style={[{ width: '100%', height: "100%" }, styles.map]}
                            initialRegion={coordinateValues}
                            region={coordinateValues}
                            
                        >
                            <Marker
                                coordinate={{
                                    latitude: coordinateValues?.latitude,
                                    longitude: coordinateValues?.longitude
                                }}
                                draggable={true}
                                // description={"marker.description"}
                                onDrag={(value) => {
                                    setCoordinateValues({ marker: value?.nativeEvent?.coordinate })
                                    onDrag(value?.nativeEvent?.coordinate)
                                    console.log("value?.nativeEvent ====p=p=p=p=p=p>>>", value?.nativeEvent?.coordinate);
                                }}
                            />
                        </MapView>
                        <TouchableOpacity onPress={props.onClose} >
                            <Image
                                style={styles.crossIcon}
                                source={icons.CrossIcon}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.addresstagView}>
                        <Text style={styles.addresstagText}>
                            {'Adjust pin'}
                        </Text>
                        <Text style={styles.adjustPinDesc}>
                            {'Move the pin to choose the precise location of your address. With the correct entrance, drivers can deliver orders faster.'}
                        </Text>

                    </View>
                    <CustomButton
                        label={"Confirm Location"}
                        // onPress={nevigateToPaymentScreen(coordinateValues)}
                        onPress={props.nevigateToPaymentScreen}
                    // onPress={() => setIsVisible(!isVisible)}
                    />
                </SafeAreaView>
            </Modal>
        </View>
    )
}

export default AdjustingPin