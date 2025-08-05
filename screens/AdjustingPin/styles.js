import { StyleSheet } from "react-native";

// Global colors
import colors from "../../utils/colors";
import Fonts from "../../assets/Fonts/Index";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor:colors.white,
    },
    mapView:{
        width:'100%',
        height:"65%",
    },
    map: {
        ...StyleSheet.absoluteFillObject
    },
    addresstagView:{
        width: '90%',
        height:100,
        alignSelf:'center',
        marginTop:20
    },
    addresstagText:{
        fontSize:24,
        fontFamily:Fonts.Regular,
        color:colors.Black,
        marginTop:10

    },
    adjustPinDesc:{
        fontSize:15,
        fontFamily:Fonts.Regular,
        color:colors.Black,
        marginTop:5
    },
    crossIcon:{
        width:24,
        height:21,
        position:'absolute',
        left:20,
        top:20
    }
    
})

export default styles;