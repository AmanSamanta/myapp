import { StyleSheet } from "react-native";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 5,
        alignItems: 'flex-start'
    },
    inputRowContainer: {
        width: '100%',
        marginTop: 30,
        flexDirection: "row",
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'space-evenly'
    },
    inputOuterContainer: {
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
        width: '45%',
        padding: 5,
        borderRadius: 10
    },
    labelText: {
        color: colors.placeholderColor,
        fontSize: 13,
        marginLeft: 5
    },
    inputMainStyle: {
        height: 37,
        width: '100%',
        backgroundColor:colors.white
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
        height: 37,
        width: '100%',
        backgroundColor:colors.white
    },
    eyeIconStyle:{
        marginBottom:22,
        paddingRight:2,
        padding:5
    }
})

export default styles