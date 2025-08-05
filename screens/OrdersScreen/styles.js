import { StyleSheet } from "react-native";

// Global Colors
import colors from "../../utils/colors";
import Fonts from "../../assets/Fonts/Index";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 5,
        alignItems:'flex-start'
    },
    flatlistView:{
        width:"100%",
        height:"70%",
    },
    orderView:{
        height:140,
        width:'90%',
        borderColor:colors.appInputColor,
        borderRadius:15,
        borderWidth:3,
        alignSelf:'center',
        marginTop:20,
        padding:20
    },
    orderDetailView:{
        width:'100%',
        flexDirection:'row',
        // padding:15
        
    },
    orderDesc:{
        width:'70%'
    },
    orderLocPriceview:{
        width:'30%'
    },
    locPriceAdjustment: {
        width:"100%",
        height:100,
        justifyContent:'space-between',
        alignItems:'flex-end'
    }
  
})

export default styles;