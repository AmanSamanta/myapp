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
   
    imageBgStyle:{
        width:'100%',
        height:521,
        justifyContent:'center'
    }
    

})

export default styles