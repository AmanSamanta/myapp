import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        justifyContent:'flex-start'
    },
    innerContainer:{
        width:'100%'
    },
    tabBar:{
        width:'40%',
        flexDirection:'row',
        justifyContent:'space-between',
        alignSelf:'center',
        marginTop:30
    },
    tabTex:{
        fontSize:16,
        fontFamily:Fonts.Regular
    },
    deliveryText:{
        width:'50%',
        flexDirection:'row',
        height:25,
        justifyContent:'center',
        alignItems:'center',
        alignSelf:'center',
        marginTop:20,
        // backgroundColor:'red'
    },
    delivery:{
       fontSize:17,
       fontFamily:Fonts.Black,
       color:colors.Black,
       width:90,
    //    backgroundColor:'green'
    },
    broadway:{
       fontSize:16,
       fontFamily:Fonts.Black,
       color:colors.Black,
       borderBottomWidth:1,
       borderBottomColor: colors.Black,
       numberOfLines: 1,
    },
    iconView:{
        width:10,
        height:10,
        justifyContent:'center',
        alignItems:'center'
    },
    downicon:{
        width:20,
        height:10
    },
    exploreCategoriesView:{
        width:'100%',
        alignSelf:'center',
        backgroundColor: "#fff6ee",
        paddingTop: 15,
        paddingBottom: 25,
        // backgroundColor:'red',
        // marginTop:30
    },
    exploreDrinksView:{
        width:'100%',
        alignSelf:'center',
        marginTop:20,
        paddingLeft: 15,
        paddingEnd: 15
    },
    Categories:{
        fontSize:16,
        fontFamily:Fonts.Medium,
        color:colors.MainHeadingTextColor,
        
    },
    mapView:{
        flexDirection:'row',
        width:'100%',
        alignItems:'center',
        marginTop:20,
        justifyContent:'space-between'
    },
    exploreLiquorTextView:{
        flexDirection:'row',
        justifyContent:'space-between',
        marginBottom: 10,
    },
    exploreliquortext:{
        fontSize:16,
        fontFamily:Fonts.Medium,
        color:colors.MainHeadingTextColor,
    },
    seealltext:{
        fontSize:16,
        fontFamily:Fonts.Medium,
        color:colors.MainHeadingTextColor,
        // flexDirection: 'row-reverse'
    },
    seealltext1:{
        fontSize:16,
        fontFamily:Fonts.Medium,
        color:colors.MainHeadingTextColor,
        marginLeft:300,
        paddingBottom:2
    },
    liquordrinksView:{
        width:80,
        height:100,
        borderRadius:10,
        borderWidth:3,
        borderColor:colors.appBackground,
        justifyContent:'center',
        alignItems:'center',
        // marginTop:20,
        // backgroundColor:'red'
    },
    savedAddressView:{
        width:'100%',
        borderRadius:10,
        borderWidth:3,
        borderColor:colors.appBackground,
        //justifyContent:'center',
        alignItems:'center',
        flexDirection:'row',
        // marginTop:20,
        // backgroundColor:'red'
    },
    salesCoupenView:{
        width:340,
        height:"auto",
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center',
        // backgroundColor:'red'
    },
    locationView:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        // backgroundColor:'blue'
    },
    mainSpecialDrinksContainer: {
        width: '100%',
        //height: 643,
        height: 550,
        backgroundColor: colors.white,
        // backgroundColor: 'red',
        marginTop: 'auto',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20
    },
    modalView:{
        width:'80%',
        marginTop:30,
        alignSelf:'center'
    },
    findDrinkText:{
        color:colors.Black,
        zIndex: 1,
        fontSize: 24,
        marginRight:40
    },
    findDrinkDesc:{
        color:colors.Black,
        fontSize:16,
        marginTop:10
    },
    inputMainStyle: {
        height: 42,
        width: '92%',
        marginTop:20,
        backgroundColor:colors.white,
        borderColor: colors.placeholderColor,
        borderWidth:1
    },
    iconStyle:{
        justifyContent:'center',
        width:20,
        height:30
    },
    locationMainContainer:{
        marginTop:50
    },
    locationContainer:{
        width:'90%',
        alignSelf:'center',
        alignItems:'center',
        marginTop:90,
        flexDirection:'row'
    },
    savedAddressContainer:{
        width:'85%',
        alignSelf:'center',
        flexDirection:'row',
        margin:5,
    },
    iconView:{
        justifyContent:'center',
        width:30
    },
    nearIcon:{
        width:25,
        height:30,
        resizeMode: 'contain',
        tintColor:colors.Black,
    },
    locationText:{
        width:300,
        marginStart:5,
    },
    locationTxt1:{
        fontSize:16
    },
    locationTxt2:{
        fontSize:13,
        color:colors.placeholderColor,
        position:"relative"
    },
    locationTxt3:{
        color:colors.Black,
        fontFamily:Fonts.Medium,
        marginStart: 20,
        marginTop: 20,
        fontSize:20
    },
    locationTxt4:{
        color:colors.Black,
        fontFamily:Fonts.Medium,
        fontSize:20
    },
    flatlistView:{
        width:"100%",
        height:"100%",
        paddingEnd:10,
    },
    scrollableView:{
        flexDirection:'row',
        justifyContent:'space-between',
        width:'100%',
        height:245,
        marginTop:2,
        alignSelf:'center',
        alignItems:'center',
        // paddingHorizontal:15
    },
    deleteIconContainer: {
        flex: 1,
        //backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        marginTop:2,
        flexDirection: "row",
    },
    container: {
        flex: 1,
        //backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        marginTop:35,
        flexDirection: "row",
    },

})

export default styles