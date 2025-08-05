import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: 5,
        alignItems: 'flex-start',
        paddingHorizontal: 10,
    },
    searchbarContainer: {
        width: '100%',
        alignItems: 'center',
        borderRadius: 30,
        marginTop: 30,
        justifyContent: 'center',
        paddingEnd: 15
        // paddingHorizontal:20
    },
    filtericon: {
        marginLeft: 115,
        marginBottom: 15
    },
    categoriesMainConatiner: {
        width: '90%',
        alignSelf: 'center',
        marginTop: 30,
        marginBottom: "20%"
    },
    categoriesTextView: {
        width: '100%',
        height: 30,
    },
    categoriesText: {
        fontSize: 16,
        fontFamily: Fonts.Medium,
        color: colors.Black
    },

    inputContainerStyle: {
        borderRadius: 10,
        width: 150,
        height: 150,
        backgroundColor: colors.appBackground,
        // justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        borderColor: colors.appGray,
        borderWidth: 1,
    },

    mainSpecialDrinksContainer: {
        width: '100%',
        height: "90%",
        backgroundColor: colors.white,
        // backgroundColor: 'red',
        marginTop: 'auto',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20
    },
    modalView: {
        width: '90%',
        marginTop: 50,
        alignSelf: 'center'
    },
    crossiconView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        marginRight: 20,
    },
    checkBoxView: {
        width: '90%',
        alignItems: 'center',
        flexDirection: 'row',
        marginTop: 10
    },
    flatlistView: {
        width: "100%",
    },
    savedAddressView: {
        width: '100%',
        borderRadius: 10,
        borderWidth: 3,
        borderColor: colors.appBackground,
        justifyContent: 'center',
        alignItems: 'center',
        // marginTop:20,
        // backgroundColor:'red'
    },
    savedAddressContainer: {
        width: '95%',
        alignSelf: 'center',
        flexDirection: 'row',
        margin: 5,
    },
    pill: {
        height: 35,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.appBackground,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        marginRight: 5,
    },
    list: {
        paddingHorizontal: 10,
    },
})

export default styles