import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: 5,
        // alignItems: 'flex-start',
    },
    innerMainContainer: {
        flex: 1,
        marginStart: 10,
        marginEnd: 10,
        // alignSelf: 'center'
    },
    skipTextView: {
        width: 110,
        height: 35,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        backgroundColor: colors.appBackground,
        marginLeft: 'auto',

    },
    skipText: {
        fontSize: 16,
        fontFamily: Fonts.Regular,
        color: colors.Black,
    },
    storeText: {
        fontSize: 18,
        fontFamily: Fonts.Medium,
        color: colors.TextColor,
        marginTop: 5
    },
    cartText: {
        fontSize: 20,
        fontFamily: Fonts.SemiBold,
        color: colors.Black,
        marginTop: 15,
        marginBottom: 5,
        alignSelf: 'center'
    },
    basketView: {
        justifyContent: 'center',
        width: '100%',
        alignItems: 'center',
        marginTop: 200
    },
    basketText: {
        fontSize: 20,
        fontFamily: Fonts.SemiBold,
        color: colors.Black,
        width: 217,
        textAlign: 'center',
        alignSelf: 'center'
    },
    browsingTextView: {
        backgroundColor: colors.appYellow,
        width: 146,
        height: 40,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    checkoutButton: {
        backgroundColor: colors.MainHeadingTextColor,
        width: "90%",
        height: 50,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginBottom: 25,
    },
    cartsMainConatiner: {
        width: '100%',
        backgroundColor: colors.white,
        borderRadius: 10,
        alignSelf: 'center',
        padding: 10,
        flexDirection: 'row',
        marginTop: 10,
        overflow: 'hidden',
        elevation: 4, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        // margin: 10,
    },
    productDesc: {
        marginLeft: 10,
    },
    incrementDecrement: {
        width: 17,
        height: 18,
        borderColor: colors.appYellow,
        borderWidth: 1,
        borderRadius: 3,
        textAlign: 'center',
        color: colors.Black
    },
    incrementDecrementView: {
        flexDirection: 'row',
        width: 80,
        justifyContent: 'space-between',
        marginTop: 15,
    },
    flatlistView: {
        // alignSelf: 'center',
        flex: 1,
        paddingBottom: 20
    },
    cartsMainConatiner: {
        width: '100%',
        // flex: 1,
        backgroundColor: colors.white,
        borderRadius: 10,
        padding: 15,
        elevation: 4, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        // marginStart: 5,
        marginTop: 20,
        marginBottom: 10
    },
})

export default styles