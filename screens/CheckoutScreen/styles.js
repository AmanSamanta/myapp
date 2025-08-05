<<<<<<< HEAD
import { StyleSheet } from 'react-native';
import colors from '../../utils/colors';
import Fonts from '../../assets/Fonts/Index';
import { Colors } from 'react-native/Libraries/NewAppScreen';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.appBackground,
    padding: 15,
  },
  map: {
    height: 150,
    width: '100%',
    borderRadius: 10,
    marginBottom: 10,
  },
  addressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
  },
  timeContainer: {
    alignItems: 'flex-end',
  },
  timeText: {
    fontSize: 14,
  },
  priceBox: {
    borderWidth: 1,
    borderColor: colors.greenColor,
    padding: 10,
    borderRadius: 8,
    marginVertical: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingTop: 10,
    marginTop: 10,
  },
  label: {
    fontSize: 14,
    color: colors.TextColor,
  },
  value: {
    fontSize: 14,
    color: colors.DarkChocolate,
    fontWeight:Fonts.Bold
  },
  coupon: {
    fontSize: 14,
    color: colors.Black,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: Fonts.Bold,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
    backgroundColor:colors.appBackground
  },
  tipRow: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  tipButton: {
    borderWidth: 1,
    borderColor: colors.CopperRed,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  tipText: {
    fontSize: 14,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  paymentIcon: {
    width: 40,
    height: 40,
    marginRight: 15,
  },
  addNew: {
    fontSize: 14,
    color: colors.Black,
  },
  cardInfo: {
    marginBottom: 20,
  },
  paymentLabel: {
    fontSize: 14,
    color: colors.Black,
  },
  cardNumber: {
    fontSize: 16,
    fontWeight: '600',
  },
  orderButton: {
    color: colors.CopperRed,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  orderButtonText: {
    color: colors.CopperRed,
    fontSize: 20,
    fontWeight: Fonts.SemiBold,
  },

  buttonContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  placeOrderButton: {
    backgroundColor: '#CDDC39', // Lime green color
    paddingVertical: 15,
    paddingHorizontal: 70,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  placeOrderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },

});
=======
import { StyleSheet } from "react-native";
import Fonts from "../../assets/Fonts/Index";
import colors from "../../utils/colors";

const styles = StyleSheet.create({
    mainContainer: {
        width: "100%",
        backgroundColor: colors.white,
        padding: 5,
        alignItems: 'flex-start'
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '90%',
        alignSelf: 'center',
        height: 30,
        alignItems: 'center'
    },
    addText: {
        fontSize: 24,
        fontFamily: Fonts.SemiBold,
        color: colors.Black
    },
    addItemView: {
        width: 108,
        height: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.appYellow,
        borderRadius: 30
    },
    inputContainerStyle: {
        width: "20%",
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',

    },
    drinksview: {
        width: 42,
        height: 89,
    },
    flatListMainContainer: {
        width: "90%",
        height: 100,
        justifyContent: 'space-between',
        alignItems: 'center',
        borderColor: colors.appInputColor,
        borderWidth: 2,
        borderRadius: 10,
        flexDirection: 'row',
        marginTop: 10,
        alignSelf: 'center'

    },
    drinknameTExt: {
        fontSize: 16,
        fontFamily: Fonts.Regular,
        color: colors.Black
    },
    flatlistView: {
        width: "100%",
        alignSelf: 'center',
        paddingBottom: 15
    },
    priceView: {
        width: '55%',
        height: 70,
        // justifyContent:'space-between',
        // backgroundColor:'yellow'
    },
    hearticon: {
        width: 35,
        height: 35,
        tintColor: colors.Black
    },
    heartview: {
        width: "25%",
        height: 80,
        alignItems: 'center',
        justifyContent: 'center'
    },
    mainSpecialDrinksContainer: {
        width: '100%',
        height: "100%",
        backgroundColor: colors.white,
        // backgroundColor: 'red',
        marginTop: 'auto',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20
    },
    modalView: {
        width: '90%',
        marginTop: 50,
        alignSelf: 'center'
    },
    crossiconView: {
        width: 70,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30
    },
    checkoutText: {
        fontSize: 25,
        fontFamily: Fonts.SemiBold,
        color: colors.Black,
    },
    headerView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '90%',
        alignSelf: 'center'
    },
    addicon: {
        width: 32.08,
        height: 23.33,
    },
    tabBar: {
        width: "85%",
        height: 37,
        borderRadius: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'center',
        backgroundColor: colors.appBackground,
        alignItems: 'center',
        marginTop: 20,
        paddingHorizontal: 5

    },
    tabTex: {
        fontSize: 16,
        fontFamily: Fonts.Regular,
        color: colors.Black
    },
    mapView: {
        width: "90%",
        height: 185,
        alignSelf: 'center',
        marginTop: 20

    },
    map: {
        ...StyleSheet.absoluteFillObject
    },
    deliveryView: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: 50,
        borderTopWidth: 1,
        borderTopColor: colors.appBackground,
        borderBottomColor: colors.appBackground,
        borderBottomWidth: 1,
        marginTop: 20,
        // paddingHorizontal:15
    },
    standardscheduleView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '85%',
        alignSelf: 'center',
        marginTop: 20
    },
    standardView: {
        width: '45%',
        height: 108,
        borderWidth: 1,
        borderColor: colors.appBackground,
        borderRadius: 10,
        paddingHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    billDetailsView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '90%',
        alignSelf: 'center',
        marginTop: 10

    },
    billDetailsDescText: {
        fontSize: 16,
        fontFamily: Fonts.Regular,
        color: colors.Black
    },
    billTotalText: {
        fontSize: 19,
        fontFamily: Fonts.Medium,
        color: colors.Black
    },
    PaymentView: {
        width: "100%",
        height: 50,
        flexDirection: 'row',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginLeft: 20,
    },
    paymentTextview: {
        flexDirection: 'row',
        width: "100%",
        height: 90,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    arrowicon: {
        width: 17.67,
        height: 19.83,
        tintColor: colors.Black
    },
    creditText: {
        fontSize: 16,
        color: colors.Black,
        fontFamily: Fonts.Regular
    },
    payementTExt: {
        fontSize: 19,
        fontFamily: Fonts.Medium,
        color: colors.Black,
        marginTop: 10,
        marginLeft: 15
    },
    customInputContainerStyle: {
        borderColor: colors.appBackground,
        backgroundColor: colors.appBackground,
        borderWidth: 1,
        height: 40,
        borderRadius: 5,
        width: '75%',
        elevation: 5,
    },
    customgiftInputContainerStyle: {
        borderColor: colors.appBackground,
        backgroundColor: colors.appBackground,
        borderWidth: 1,
        height: 42,
        borderRadius: 5,
        width: '90%',
        elevation: 5,
        margin: 10
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
})

export default styles
>>>>>>> c050d2601d5b51325347efd9e5a5a277b989362b
