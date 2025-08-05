import { StyleSheet } from "react-native";

// Global Colors
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 5
    },
    
    rowContainer: {
        width: '90%',
        height: 50,
        // paddingHorizontal:20,
        marginTop: 30,
        flexDirection: 'row',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent:'space-between',
        // backgroundColor:'red'
    },
    inputContainerStyle: {
        borderColor: colors.appBackground,
        backgroundColor:colors.white,
        borderWidth:1,
        height:50,
        borderRadius:10,
        width:'78%',
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
    },

    pickerContainer:{
        width: "20%",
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
        width:35,
        height:35,
        alignSelf:"center",
    },
})

export default styles;