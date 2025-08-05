import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal:5,
        alignItems: 'flex-start'
    },
    profileMainContainer:{
        width:'90%',
        alignSelf:'center',
        flexDirection:'row',
        alignItems:'center',
        marginTop:20
    },
    profileImgView:{
        backgroundColor:colors.appBackground,
        width:70,
        height:70,
        borderRadius:100,
    },
    PaymentView:{
        width:"100%",
        height:90,
        flexDirection:'row',
        alignSelf:'center',
        alignItems:'center',
        justifyContent:'space-between',
        // backgroundColor:'red',
        // marginBottom:"20%"
        // marginTop:20,
    },
    changepassword:{
        width:"100%",
        flexDirection:'row',
        alignSelf:'center',
        alignItems:'center',
        justifyContent:'space-between',
        // backgroundColor:'green'
    },
    paymentTextview:{
        flexDirection:'row',
        width:"78%",
        height:90,
        alignItems:'center',
        justifyContent:'space-between', 
        borderBottomWidth:1,
        borderBottomColor:colors.placeholderColor
        // backgroundColor:'red'
    },
    changepasswordTextview:{
        flexDirection:'row',
        width:"78%",
        height:90,
        alignItems:'center',
        justifyContent:'space-between', 
        borderBottomWidth:1,
        borderBottomColor:colors.placeholderColor,
        // backgroundColor:'red'
    },
    iconView:{
        width:"20%",
        height:50,
        justifyContent:'center',
        alignItems:'center'

    },
    mastercardIcon:{
        width:25,
        height:25
    },
    flatlistView:{
        height:"70%",
        marginTop:20,
        // backgroundColor:'yellow'
    },
    creditText:{
        fontSize:16,
        color:colors.Black,
        fontFamily:Fonts.Regular
    },

})

export default styles