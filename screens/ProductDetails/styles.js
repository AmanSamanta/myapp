import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        alignItems: 'flex-start'
    },
    carouselDotsContainer:{
        width:"100%",
        position:'absolute',
        marginTop: 220,
        alignSelf:'center',
        alignItems:'center',
    },
    carousleMainContainer:{
        width:"100%",
        height:246,
    },
    productSizeContainer:{
        height:40,
        backgroundColor: colors.MainHeadingTextColor,
        borderRadius: 7,
        alignItems: 'center',
        justifyContent: 'center',
        marginEnd: 12
    },
    imageBgStyle:{
        width:"100%",
        height:350,
        justifyContent:'center',
        alignItems:'center'
    },
    headerView:{
        width:"90%",
        alignSelf:'center',
        flexDirection:'row',
        justifyContent:'space-between',
        position:'absolute',
        top:30
    },

    popularTextView:{
        backgroundColor: colors.appYellow,
        width: 64,
        height: 24,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    favView:{
        width: '100%',
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    priceView: {
        width: '55%',
        height: 40,
    },
    hearticon: {
        width: 35,
        height: 35,
        tintColor:colors.Black
    },
    heartview: {
        width: "25%",
        height: 80,
        alignItems: 'center',
        justifyContent:'center',
    },
    
    drinksview: {
        width: 42,
        height: 89,
    },
    flatListMainContainer: {
        width: "100%",
        height: 100,
        justifyContent: 'space-between',
        alignItems: 'center',
        borderColor: colors.appInputColor,
        borderWidth: 2,
        borderRadius: 10,
        flexDirection: 'row',
        marginTop:10,
        alignSelf:'center',
        paddingHorizontal:10

    },
    drinknameTExt: {
        fontSize: 16,
        fontFamily: Fonts.Regular,
        color: colors.Black
    },
    incrementDecrement:{
        width: 30,
        height: 28,
        borderColor: colors.appYellow,
        borderWidth: 1,
        borderRadius: 3,
        textAlign: 'center',
        justifyContent: 'center',
        color:colors.Black,
        fontSize: 20,
    },
    incrementDecrementView:{
        flexDirection: 'row',
        width: 80,
        justifyContent: 'space-between',
        marginTop: 15,
    },
})

export default styles