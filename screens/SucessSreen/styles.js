import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        alignItems: 'flex-start'
    },
   
    imageBgStyle:{
        width:'100%',
        height:521,
        justifyContent:'center'
    },
    gotorderText:{
        fontSize: 25,
        fontFamily: Fonts.SemiBold,
        color: colors.white,
        textAlign: 'center',
        width: 200,
        alignSelf: 'center',
    },
    cancelordertext:{
        width:110,
        height: 20,
        alignSelf: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: colors.appYellow,
        marginBottom:30
    },
    thumbsupimage:{
        width: 130.17,
        height: 118.33,
        alignSelf: 'center',
        marginTop: 40
    }
    

})

export default styles