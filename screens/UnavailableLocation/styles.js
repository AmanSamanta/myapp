import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";

// Global colors
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor:colors.white,
    },
   
    innerContainer:{
        width:'90%',
        marginTop:50,
        alignSelf:'center'
    },
    findDrinkText:{
        color:colors.Black,
        fontSize: 24,
        width:319,
        fontFamily:Fonts.SemiBold
    },
    findDrinkDesc:{
        color:colors.Black,
        fontSize:16,
        marginTop:10,
        width:321,
        fontFamily:Fonts.Regular

    },
    
})

export default styles;