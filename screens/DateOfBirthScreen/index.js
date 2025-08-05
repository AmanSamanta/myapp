import React, { useState } from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity } from "react-native";
import Toast from 'react-native-simple-toast'

// Libraries
import { StackActions } from '@react-navigation/native';
import DatePicker from 'react-native-date-picker'
import moment from "moment";

// Files
import styles from './styles';

// Global Icons
import icons from "../../assets/icons";

// Components
import AuthHeader from "../../components/Header";
import CustomButton from "../../components/CustomButton";
import Loader from "../../components/Loader";

// API
import { VerifyAge } from '../../api/Methods/auth'

import { useDispatch } from "react-redux";
import { Initialinfo, setToken } from "../../Redux/actions";

const DateOfBirthScreen = ({ navigation, route }) => {

    const email = route?.params?.Email

    const dispatch = useDispatch()


    const [date, setDate] = useState(new Date())
    const [open, setOpen] = useState(false)
    const [selectedOption, setSelectedOption] = useState(0)
    const [selectedMonth, setSelectedMonth] = useState('')
    const [selectedDate, setSelectedDate] = useState('')
    const [selectedYear, setSelectedYear] = useState('')

    const [dob, setDob] = useState('')
    const [loading, setLoading] = useState(false)


    const ageVerification = async () => {
        let dob = selectedDate + '-' + selectedMonth + '-' + selectedYear
        try {
            setLoading(true)

            const response = await VerifyAge({
                email: email,
                dob: dob
            })
            console.log('response====>>>', response.data);
            if (response.status == 200) {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'HomeStack' }],
                })
                //navigation.navigate("Login")
                // dispatch(setToken())
                // dispatch(Initialinfo(false))
            }
            setLoading(false)

        } catch (error) {
            console.log('error===>>', error?.response?.data?.message);
            Toast.show(error?.response?.data?.message)
            setLoading(false)

        }
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <AuthHeader
                onPress={() => navigation.goBack()}
                heading={"Enter your date of birth"}
                subHeading={"Please verfiy if you are 21 or older."}
            />
            <View style={styles.birthRowContainer}>
                <TouchableOpacity
                    onPress={() => {
                        setOpen(true)
                        setSelectedOption(1)
                    }}>
                    <View style={styles.dateContainer}>
                        <Text style={styles.dateText}>{selectedMonth ? selectedMonth[0] : "MM"}</Text>
                        <View style={styles.iconButton}>
                            <Image
                                style={{ width: '100%', height: '100%', }}
                                source={icons.arrowDownIcon}
                            />
                        </View>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        setOpen(true)
                        setSelectedOption(2)
                    }}>
                    <View style={styles.dateContainer}>
                        <Text style={styles.dateText}>{selectedDate ? selectedDate[0] : "DD"}</Text>
                        <View style={styles.iconButton}>
                            <Image
                                style={{ width: '100%', height: '100%', }}
                                source={icons.arrowDownIcon}
                            />
                        </View>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        setOpen(true)
                        setSelectedOption(3)
                    }}>
                    <View style={styles.dateContainer}>
                        <Text style={styles.dateText}>{selectedYear ? selectedYear[0] : "YYYY"}</Text>
                        <View style={styles.iconButton}>
                            <Image
                                style={{ width: '100%', height: '100%', }}
                                source={icons.arrowDownIcon}
                            />
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
            <DatePicker
                modal
                mode="date"
                open={open}
                date={date}
                onConfirm={(date) => {
                    setOpen(false)
                    setDate(date)
                    if (selectedOption === 1) {
                        // let formatedDate = moment(date).format('MM')
                        // const finalDate = formatedDate.split('-')
                        // setSelectedDate(finalDate)
                        let formatedMonth = moment(date).format('MM')
                        let formatedDay = moment(date).format('DD')
                        let formatedYear = moment(date).format('YYYY')
                        const finalMonth = formatedMonth.split('-')
                        const finalDay = formatedDay.split('-')
                        const finalYear = formatedYear.split('-')
                        setSelectedMonth(finalMonth)
                        setSelectedDate(finalDay)
                        setSelectedYear(finalYear)
                    }
                    else if (selectedOption === 2) {
                        // let formatedDate = moment(date).format('DD')
                        // const finalDate = formatedDate.split('-')
                        // setSelectedDate(finalDate)
                        let formatedMonth = moment(date).format('MM')
                        let formatedDay = moment(date).format('DD')
                        let formatedYear = moment(date).format('YYYY')
                        const finalMonth = formatedMonth.split('-')
                        const finalDay = formatedDay.split('-')
                        const finalYear = formatedYear.split('-')
                        setSelectedMonth(finalMonth)
                        setSelectedDate(finalDay)
                        setSelectedYear(finalYear)
                    }
                    else if (selectedOption === 3) {
                        // let formatedDate = moment(date).format('YYYY')
                        // const finalDate = formatedDate.split('-')
                        // setSelectedYear(finalDate)
                        let formatedMonth = moment(date).format('MM')
                        let formatedDay = moment(date).format('DD')
                        let formatedYear = moment(date).format('YYYY')
                        const finalMonth = formatedMonth.split('-')
                        const finalDay = formatedDay.split('-')
                        const finalYear = formatedYear.split('-')
                        setSelectedMonth(finalMonth)
                        setSelectedDate(finalDay)
                        setSelectedYear(finalYear)
                    }

                }}
                onCancel={() => {
                    setOpen(false)
                }}
            />
            <CustomButton
                label={"Continue"}
                onPress={() => ageVerification()}
            // onPress={() => navigation.navigate('HelloWelcome')}
            // navigation.StackAction.screen("HelloWelcome")

            />
            <Loader loading={loading} isShowIndicator={true} />

        </SafeAreaView>
    )
}

export default DateOfBirthScreen;