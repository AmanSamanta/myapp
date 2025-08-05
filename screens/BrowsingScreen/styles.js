import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.appBackground,
        paddingHorizontal:5,
        // alignItems: 'center'
    },
    searchbarContainer:{
        alignItems:'center',
        borderRadius:30,
        paddingHorizontal:15
    },
    filtericon:{
        marginLeft:140,
        marginBottom:15
    },
    
    inputContainerStyle: {
        borderRadius: 10,
        width: 150,
        height: 150,
        backgroundColor: colors.appBackground,
        // justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        borderColor: colors.appGray,
        borderWidth: 1,
    },
    backicon:{
        width:24,
        height:24
    }
   
})

export default styles