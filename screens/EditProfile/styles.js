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
    profilePicView:{
        width: 134,
        height:134,
        alignSelf:'center',
        marginTop:10
    },
    profilePic:{
        width: 134,
        height:134,
        borderRadius:100
    },
    editprofilePic:{
        width: 18,
        height:18
    },
    editiconView:{
        backgroundColor:colors.appYellow,
        width:30,
        height:30,
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        position:'absolute',
        top:"75%",
        left:'75%'

    },
    mainUserDataContainer:{
        width:'90%',
        alignSelf:'center',
        marginTop:10
    },
    verifiedView:{
        backgroundColor: "#93E354",
        width: 63,
        height: 19,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius:40
    },
    verificationData:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        width:'100%',
        marginTop:15
    },
    verifiedText:{
        fontSize: 13,
        fontFamily: Fonts.Regular,
        color: colors.white
    },
    heading:{
        fontSize:10,
        fontFamily:Fonts.SemiBold,
        color:colors.appGray,
        marginLeft:15
    },
    userData:{
        fontSize:16,
        fontFamily:Fonts.Medium,
        color:colors.Black
    },
    emailInputMainStyle: {
        height: 55,
        width: '100%',
        backgroundColor:colors.white,

    },
})

export default styles;