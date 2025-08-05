import { StyleSheet } from "react-native";

// Global Colors
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 5,
        alignItems: 'flex-start'
    },
    birthRowContainer: {
        width: '90%',
        alignSelf: 'center',
        // alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop:30
    },
    dateContainer: {
        width: 110,
        height: 50,
        flexDirection:"row",
        justifyContent:'space-evenly',
        borderRadius: 10,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        backgroundColor:colors.white,
        alignItems:'center'
    },
    dateText:{
        fontSize:16,
        fontWeight:'600',
        textAlign:'center'
    },
    iconButton:{
        width:20,
        height:20
    }
})

export default styles;