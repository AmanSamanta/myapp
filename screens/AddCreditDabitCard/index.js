import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity, Alert } from "react-native";
import Toast from 'react-native-simple-toast'
import { useGooglePay } from '@stripe/stripe-react-native';
import { useIsFocused } from "@react-navigation/native";
// import stripe from 'tipsi-stripe';

// stripe.setOptions({
//     publishableKey: 'pk_test_51GvnGCIz6Wkq0mtVf7DTEQcbqMk9lRoX0dsBTYDYjWkQuB7gcYpepwSPk5ypYOFJ5H8Q7UdBnqOtkFXO1s2qXNuh00r3ZGdhpP',
//     //merchantId: 'MERCHANT_ID', // Optional
//     androidPayMode: 'test', // Android only
// })

// Files
import styles from "./styles";

// Global icons
import icons from "../../assets/icons";

// Components
import AuthHeader from "../../components/Header";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput"
import Loader from "../../components/Loader";

//API
import { AddCardDetailsAPI } from "../../api/Methods/auth";

const AddDebitCreditCard = ({ navigation }) => {

    const isFocused = useIsFocused()

    const params = {
        number: '4242424242424242',
        expMonth: 12,
        expYear: 24,
        cvc: '223',
        name: 'Test User',
        currency: 'usd',
        addressLine1: '123 Test Street',
        addressLine2: 'Apt. 5',
        addressCity: 'Test City',
        addressState: 'Test State',
        addressCountry: 'Test Country',
        addressZip: '55555',
    }

    const errorParams = {
        number: '4242424242424241',
        expMonth: 12,
        expYear: 24,
        cvc: '223',
        name: 'Test User',
        currency: 'usd',
        addressLine1: '123 Test Street',
        addressLine2: 'Apt. 5',
        addressCity: 'Test City',
        addressState: 'Test State',
        addressCountry: 'Test Country',
        addressZip: '55555',
    }

    const [name, setName] = useState('')
    const [cardNumber, setCardNumber] = useState('')
    const [expiryDate, setExpiryDate] = useState('')
    const [cvv, setCvv] = useState('')
    const [loading, setLoading] = useState(false)
    const [tokken, setToken] = useState('')

    useEffect(() => {
        // formBody()
        payWithGoogle()
    }, [isFocused])

    // useEffect(() => {
    //     initStripe({
    //         publishableKey: 'pk_test_51GvnGCIz6Wkq0mtVf7DTEQcbqMk9lRoX0dsBTYDYjWkQuB7gcYpepwSPk5ypYOFJ5H8Q7UdBnqOtkFXO1s2qXNuh00r3ZGdhpP',
    //         merchantIdentifier: 'merchant.identifier',
    //     });
    // }, []);

    // =============== AddCardDetailsAPI ===================

    const inputCheck = () => {
        if (name === '') {
            Toast.show('Enter a name')
        }
        else if (cardNumber === '') {
            Toast.show("Enter a Card Number")
        }
        else if (expiryDate === '') {
            Toast.show('Enter Expiry Date')
        }
        else if (cvv === '') {
            Toast.show('Enter cvv')
        }
        else {
            addcarddetails()
        }
    }

    const addcarddetails = async () => {
        try {
            setLoading(true)
            let ExpireCardDate = expiryDate.split('/')
            console.log('ExpireCardDate==>>', ExpireCardDate);
            const response = await AddCardDetailsAPI({
                cardToken: tokken,
                isDefault: true
            })
            console.log('AddCardDetails API ====>>>', response.data);
            if (response.status == 200) {
                Toast.show(response?.data?.message)
                navigation.navigate('PushNotifications')
            }


        } catch (error) {
            console.log('error===>>', error?.response?.data);


        }
        finally {
            setLoading(false)
        }
    }
    const formBody = async () => {

        return fetch("https://api.stripe.com/v1/tokens", {
            method: "post",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/x-www-form-urlencoded",
                Authorization: "Bearer " + "AIzaSyBOwwGUZwwgvqRelnZjAmdc7ctEcj4I2ew",
            },
            body: formBody,
        });
    }
    const payWithGoogle = async () => {
        console.log('Creatinng Token Stripe')
        const token = await stripe.createTokenWithCard(params)
        setToken(token.tokenId)
        console.log('Token Created from stripe===', token)
    };
    return (
        <SafeAreaView style={styles.mainContainer}>
            <AuthHeader
                onPress={() => navigation.goBack()}
            />
            <View style={styles.header}>
                <Text style={styles.addText}>
                    {'Add Card'}
                </Text>
                <TouchableOpacity style={styles.iconView}>
                    <Image style={styles.cameraIcon} source={icons.CameraIcon} />
                </TouchableOpacity>
            </View>
            <View style={styles.emailInputOuterContainer}>

            {/* <CardField
                postalCodeEnabled={true}
                placeholders={{
                    number: '4242 4242 4242 4242',
                }}
                cardStyle={{
                    backgroundColor: '#DDDDDD',
                    textColor: '#000000',
                }}
                style={{
                    width: '100%',
                    height: 50,
                    marginVertical: 30,
                }}
                onCardChange={(cardDetails) => {
                    console.log('cardDetails', cardDetails);
                }}
                onFocus={(focusedField) => {
                    console.log('focusField', focusedField);
                }}
            /> */}


            </View>
            <CustomButton
                label="Save Card"
                onPress={() => inputCheck()}
            // onPress={() => payWithGoogle()}
            // onPress={() => navigation.navigate('PushNotifications')}
            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}


export default AddDebitCreditCard;