import { StyleSheet } from "react-native";

// Global Colors
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 5,
        alignItems:'flex-start'
    },
    resendRowContainer:{
        width:'100%',
        flexDirection:'row',
        paddingHorizontal:20,
        marginTop:10
    },
    resendCode:{
        fontSize:16
    },
    resendText:{
        color:colors.appYellow,
        textDecorationLine:'underline'
    }
})

export default styles;