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
    skipTextView:{
        width:'90%',
        flexDirection:'row-reverse',
        alignSelf:'center',
        marginTop:10
    },
    skipText:{
        fontSize:16,
        fontFamily:Fonts.Regular,
        color:colors.Black,
    },
    

})

export default styles