import React, { useState, useRef } from "react";
import {
    View,
    Text,
    SafeAreaView,
    Image,
    Dimensions,
    ImageBackground,
    TouchableOpacity
} from "react-native";
import { StackActions } from '@react-navigation/native';
import { useDispatch } from 'react-redux'


// Libraries
import Carousel from 'react-native-snap-carousel';

// Files
import styles from "./styles";
import Images from "../../assets/images";

// Components
import CarouselDots from '../../components/CarouselDots';
import CustomButton from '../../components/CustomButton';
import { Skip } from "../../Redux/actions";
import { GuestUser } from "../../Redux/actions";


const OnboardingScreen = ({ navigation }) => {

    const { width, height } = Dimensions.get('window');

    const dispatch = useDispatch()

    const carouselRef = useRef()

    const [indicator, setIndicator] = useState(0)

    const carouselList = [
        {
            image: Images.carouselMobile,
            title: 'Choose Your Favorite Drink',
            description: 'Find your favorite drink anytime from your location easily'
        },
        {
            image: Images.carouselMotorcycle,
            title: 'We Focus On Your Celebration',
            description: 'Be it a game night or long day after work,\nwe are always here to refresh you'
        },
        {
            image: Images.carouselDeliveryman,
            title: 'Quick Delivery',
            description: 'Because chilled drinks are always better'
        },
    ]

    const renderItem = ({ item, index }) => {
        return (
            <View style={styles.carousleMainContainer}>
                <ImageBackground
                    source={Images.carouselBackground}
                    style={styles.imageBackground}
                    resizeMode='stretch'
                >
                    <Image
                        resizeMode="contain"
                        style={{ width: "100%", height: "90%", marginTop: 15, }}
                        source={item?.image}
                    />
                </ImageBackground>
                <View style={styles.bottomContainer}>
                    <Text style={styles.title}>{item?.title}</Text>
                    <Text style={styles.description}>{item?.description}</Text>
                    {index < 2 ?
                        <TouchableOpacity style={styles.skipButton}
                            // onPress={() => {
                            //     setIndicator(indicator + 1)
                            //     carouselRef.current.snapToNext()
                            // }}
                            onPress={() => {
                                dispatch(Skip(true))
                                dispatch(GuestUser(true))
                                dispatch
                                navigation.reset({
                                    index: 0,
                                    routes: [{ name: 'HomeStack' }],
                                })
                            }}
                        >
                            <Text style={styles.skipText}>{"SKIP"}</Text>
                        </TouchableOpacity> :
                        <>
                            <CustomButton
                                style={{ marginTop: 20, marginBottom: 10 }}
                                label={"Get Started"}
                                onPress={() => navigation.navigate('LoginScreen')}
                                //onPress={() => navigation.navigate('DateOfBirthScreen')}
                            />
                            <TouchableOpacity
                                onPress={() => navigation.navigate('Login')}
                            >
                                <Text style={styles.loginText}>{"Or Log In Here"}</Text>
                            </TouchableOpacity>
                        </>
                    }
                </View>
            </View >
        )
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <Carousel
                // scrollEnabled={false}
                ref={carouselRef}
                layout={'default'}
                data={carouselList}
                sliderWidth={width}
                itemWidth={width}
                // itemHeight={width}
                renderItem={renderItem}
                onSnapToItem={(index) => {
                    setIndicator(index);
                }}
            />
            <View style={styles.carouselDotsContainer}>
                <CarouselDots
                    selectedIndex={indicator}
                    showSkip={true}
                    count={3}
                    onSnapToItem={(index) => {
                        setIndicator(index);
                    }}
                />
            </View>
        </SafeAreaView>
    )
}

export default OnboardingScreen