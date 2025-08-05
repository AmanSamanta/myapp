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
    
    inputContainerStyle: {
        borderColor: colors.appBackground,
        backgroundColor:colors.white,
        borderWidth:1,
        height:50,
        borderRadius:10,
        width:'90%',
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
        marginTop:10,
        marginTop:30
    },

  
})

export default styles;