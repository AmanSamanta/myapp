import { StyleSheet, Dimensions } from "react-native";

// Global colors
import colors from "../../utils/colors";
import Fonts from "../../assets/Fonts/Index";
import { Colors } from "react-native/Libraries/NewAppScreen";

const { width, height } = Dimensions.get('window');


const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor:colors.white
    },
    carouselDotsContainer:{
        width:"100%",
        position:'absolute',
        // top:'60%',
        bottom:'35%',
        alignSelf:'center',
        alignItems:'center',
    },
    carousleMainContainer:{
        width:"100%",
        height:'100%',
    },
    imageBackground:{
        width:'100%',
        height:height/1.5,
        // height:'90%',
        // height:623,
        alignSelf:'center',
        alignItems:'center',
    },
    imageContainer:{
        width:'100%',
        height:'75%',
        justifyContent:'center',
        // backgroundColor:'red'
    },
    bottomContainer:{
        width:'100%',
        paddingVertical:20,
        backgroundColor:colors.white,
        alignSelf:'center',
        alignItems:'center'
    },
    title:{
        fontFamily:Fonts.SemiBold,
        color:colors.Black,
        fontSize:20,
        margin:5,
        textAlign:'center'
    },
    description:{
     fontSize:12,
     fontFamily:Fonts.Regular,
     color:colors.Black,
     textAlign:'center',
    //  backgroundColor:'red'
    },
    skipButton:{
        marginTop:20,
    },
    skipText:{
        fontSize:16,
        color:colors.appYellow,
        fontFamily:Fonts.Regular
    },
    loginText:{
        fontSize:16,
        color:colors.appYellow,
        fontFamily:Fonts.Regular,
        textDecorationLine:'underline'
    }
})

export default styles;