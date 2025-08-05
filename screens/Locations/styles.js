import { StyleSheet } from "react-native";

// Global colors
import colors from "../../utils/colors";
import Fonts from "../../assets/Fonts/Index";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor:colors.white,
    },
   
    innerContainer:{
        width:'90%',
        marginTop:10,
        alignSelf:'center'
    },
    arrowDownIconStyle:{
        width:35,
        height:35,
        marginTop:20,
        marginLeft:10
    },
    confrmText:{
        fontSize: 24,
        fontFamily:Fonts.SemiBold
    },
    mapView:{
        width:'100%',
        // backgroundColor:'red',
        marginTop:15,
        // flex:1,
        backgroundColor:'red'
    },
    map: {
        ...StyleSheet.absoluteFillObject
    },
    LocationText:{
        fontSize: 16,
        fontFamily:Fonts.Regular,
        color:colors.Black,
        width:"100%",
        textAlign:'center',
        marginTop:20

    },
    inputContainerStyle:{
        // backgroundColor:colors.appBackground,
        borderRadius:5,
        marginTop:15
    },
    inputContainerStyle1:{
        // backgroundColor:colors.appBackground,
        borderRadius:5,
        marginTop:10
    },
    inputContainerStyle2:{
        // backgroundColor:colors.appBackground,
        borderRadius:5,
        marginTop:10
    },
    addresstagView:{
        width: '100%',
        height:100,
        alignSelf:'center',
        marginTop:20
    },
    addresstagText:{
        fontSize:16,
        fontFamily:Fonts.Regular,
        color:colors.Regular,
        marginLeft:22,
        marginTop:10

    },
    adjustpinView:{
        width: 132,
        height: 42,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 60,
        backgroundColor: colors.white,
        marginTop: '43%',
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.5,
        shadowRadius: 5.84,
        elevation: 5,
    }
    
})

export default styles;