import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";
import { Colors } from "react-native/Libraries/NewAppScreen";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal:10,
        alignItems: 'flex-start',
    },
    innerMainContainer:{
        width:'100%',
        alignSelf:'center'

    },
    skipTextView:{
        width:110,
        height:35,
        borderRadius:30,
        justifyContent:'center',
        alignItems:'center',
        marginTop:2,
        backgroundColor:colors.DarkChocolate,
        marginLeft:'auto',

    },
    skipText:{
        fontSize:16,
        fontFamily:Fonts.SemiBold,
        color:colors.white,
    },
    cartText:{
        fontSize:25,
        fontFamily:Fonts.SemiBold,
        color:colors.Black,
        marginTop:5,
        marginLeft:5
    },
    basketView:{
        justifyContent:'center',
        width:'100%',
        alignItems:'center',
        marginTop:200
    },
    basketText:{
        fontSize:20,
        fontFamily:Fonts.SemiBold,
        color:colors.Black, 
        width:217, 
        textAlign:'center',
        alignSelf:'center'
    },
    browsingTextView:{
        backgroundColor:colors.appYellow,
        width:146,
        height:40,
        borderRadius:30,
        justifyContent:'center',
        alignItems:'center',
        alignSelf:'center'
    },
    cartsMainConatiner:{
        backgroundColor:colors.appBackground,
        width:"100%",
      
        borderRadius:10,
        alignSelf:'center',
        padding:10,
        flexDirection:'row',
        marginTop:10,
    },
    productDesc:{
        width:'60%',
        marginLeft: 9,
        marginTop:-8,
        borderRadius:10
    },
    productPrice:{
        width:'25%',
        alignItems:'flex-end',
        height:80,
        justifyContent:'center',
        alignItems:'center',
        marginLeft:-25
    },
    // ProductImage:{
    //     width: 110,
    //     height: 100,
    //     justifyContent: "center",
    //     alignItems: "center",
    // },
    // imageView:{
    //     width: "100%",
    //     height: 50,
    //     resizeMode: "cover",
    // },
    checkoutButton: {
        backgroundColor:colors.appYellow,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        shadowColor:colors.CopperRed,
        // shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.0,
        shadowRadius: 0,
        elevation: 0,
      },
      checkoutText: {
        color:colors.TextColor,
        fontWeight:Fonts.Bold,
        fontSize: 16,
      },
      checkoutContainer: {
        marginTop:5,
        marginLeft:90,
        padding: 8,
        backgroundColor:colors.appBackground,
        alignItems: 'center',
        justifyContent: 'center',
      },

      cartItemContainer: {
        backgroundColor: '#fff',
        marginVertical: 8,
        borderRadius: 10,
        padding: 10,
        elevation: 2,
      },
      
      productDetailsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      
      productImage: {
        width: 70,
        height: 70,
        borderRadius: 8,
        marginRight: 10,
      },
      
    //   productInfo: {
    //     flex: 1,
    //   },
      
      productName: {
        fontSize: 14,
        fontFamily: Fonts.Medium,
        color: colors.Black,
      },
        
      editText: {
        fontSize: 15,
        color: '#555',
        marginRight: 15,
      },
      
      removeText: {
        fontSize: 15,
        color: colors.DarkChocolate,
        marginLeft:35
      },
      
      priceContainer: {
        alignItems: 'flex-end',
      },
      
      priceText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.DarkBrown,
      },
      incrementDecrement:{
        width: 30,
        height: 28,
        borderColor: colors.appYellow,
        borderWidth: 1,
        borderRadius: 3,
        textAlign: 'center',
        justifyContent: 'center',
        color:colors.Black,
        fontSize: 20,
    },
      incrementDecrementView:{
        flexDirection: 'row',
        width: 80,
        justifyContent: 'space-between',
        marginTop: 15,
    }, 
    
    container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:colors.appBackground,
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2, // For Android shadow
    shadowColor: colors.appGray,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: 70,
    height: 65,
    borderRadius: 3,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    height:50,
    width:100,
    color:colors.appGray
  },
  label: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
    fontWeight: '600',
  },
  address: {
    fontSize: 14,
    fontWeight: Fonts.Bold,
    color: colors.Black,
  },
  dateTime: {
    fontSize: 13,
    
  },
  arrow: {
    fontSize: 30,
    color: '#ccc',
    marginLeft: 8,
    marginTop:-10
  },
        
})

export default styles