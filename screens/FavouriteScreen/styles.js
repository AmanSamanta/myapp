import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        alignItems: 'flex-start'
    },
    innerContainer:{
        width:'100%'
    },
    locationView:{
        width:'95%',
        alignSelf:'center',
        flexDirection:'row',
        alignItems:'center',
        marginTop:20
    },
    exploreSubCategoriesView:{
        width:'100%',
        alignSelf:'center',
        marginTop:30,
        flexDirection:'row',
        alignItems:'center'
    },
    exploreCategoriesView:{
        width:'90%',
        alignSelf:'center',
        marginTop:30
    },
    exploreDrinksView:{
        width:'90%',
        alignSelf:'center',
    },
    exploreLiquorTextView:{
        flexDirection:'row',
        justifyContent:'space-between',
    },
    exploreliquortext:{
        fontSize:16,
        fontFamily:Fonts.Medium,
        color:colors.Black,
    },
    mainSpecialDrinksContainer: {
        width: '100%',
        height: 345,
        backgroundColor: colors.appBackground,
        // backgroundColor: 'red',
        marginTop: 'auto',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20
    },
    modalView:{
        width:'90%',
        marginTop:50,
        alignSelf:'center'
    },
    locationMainContainer:{
        width:'90%',
        alignSelf:'center',
        marginTop:30,
        // backgroundColor:'red',
        // flexDirection:'row'
    },
    nearIcon:{
        width:57,
        height:147
    },
    locationText:{
        width:'80%',

    },
    locationContainer:{
        flexDirection:'row',
        justifyContent:'space-between'
    },
    locationTxt1:{
        fontSize:23,
        fontFamily:Fonts.SemiBold,
        color:colors.Black
    },
    locationTxt2:{
        fontSize:10,
        fontFamily:Fonts.Medium,
        color:colors.Black
    },
    incrementDecrement:{
        width: 17,
        height: 18,
        borderColor: colors.appYellow,
        borderWidth: 1,
        borderRadius: 3,
        textAlign: 'center'
    },
    incrementDecrementView:{
        flexDirection: 'row',
        width: "50%",
        justifyContent: 'space-between',
        marginTop: 15,
    }
   
})

export default styles