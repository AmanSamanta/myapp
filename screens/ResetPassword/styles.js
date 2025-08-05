import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";

// Global Colors
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 5
    },
    
    rowContainer: {
        width: '100%',
        height: 50,
        paddingHorizontal:20,
        marginTop: 30,
        flexDirection: 'row',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent:'space-between',
        // backgroundColor:colors.appBackground
    },
    inputContainerStyle: {
        borderColor: colors.appBackground,
        backgroundColor:colors.appBackground,
        borderWidth:1,
        height:50,
        borderRadius:10,
        width:'100%',
        // shadowColor: "#000000",
        // shadowOffset: {
        //     width: 0,
        //     height: 2,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 3.84,

        // elevation: 5,
        marginTop:10
    },

    pickerContainer:{
        width:70,
        height:50,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        // borderColor:'red',
        // borderWidth:1,
        backgroundColor:colors.white,
        borderRadius:10,
        flexDirection:'row',
        justifyContent:'space-evenly'
    },
    iconContainer:{
        width:25,
        height:25,
        alignSelf:'center',
        alignItems:'center',
        justifyContent:'center'
    },
    flagIconStyle:{
        width:25,
        height:25,
        marginLeft:5,
        alignSelf:"center",
    },
    emailInputOuterContainer: {
        backgroundColor: colors.white,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        height: 60,
        width: '92%',
        padding: 5,
        borderRadius: 10,
        alignSelf: 'center',
        marginTop: 20
    },
    emailInputMainStyle: {
        height: 35,
        width: '100%',
        backgroundColor:colors.white
    },
    eyeIconStyle:{
        marginBottom:22,
        paddingRight:2
    },
    labelText:{
        fontFamily:Fonts.Regular,
        fontSize:16,
        color:colors.Black
    }
})

export default styles;