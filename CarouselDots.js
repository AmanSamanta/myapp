import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import colors from '../utils/colors';
// import AppStyles from '../utils/styles'
// import fontFamily from '../assets/fonts';

const CarouselDots = (props) => {
  const dots = [];
  for (let index = 0; index < props.count; index++) {
    if (props.selectedIndex === index) {
      dots.push(
        <View key={index + 1} style={styles.dotsContainer}>
          <View style={{ backgroundColor: colors.appOrange, alignSelf: 'center', width: 25, height: 8, borderRadius: 6 }}/>
        </View>
      );
    } else {
      <View style={{ borderColor: 'white' }} />
      dots.push(
        <View key={index + 1} style={[styles.dotsContainer,{borderWidth:0}]}>
          <View style={{ width: 9, height: 9, backgroundColor: '#CBC9D9', borderRadius: 50, borderColor: 'white', borderWidth: 1, alignItems: 'center', justifyContent: 'center' }} />
        </View>
      );
    }
  }
  return (
    <View style={{ ...styles.container, ...props.style }}>
      <View style={{ flexDirection: 'row' }}>
        {dots}
      </View>
      {/* <Text>{props.label}</Text>
      {(props.selectedIndex <= 1 || props.showSkip) && (<View>
        <TouchableOpacity
          onPress={props.skipPress}
        >
          <Text style={{ color: colors.appOrange, fontSize: 14, fontFamily: 'Roboto-Bold' }}>Skip</Text>
        </TouchableOpacity>
      </View>)} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 25,
    marginTop:30,
    height:'auto',
    // backgroundColor:'red',
    
  },
  labelText: {},
  dotsContainer: {
    marginRight: 4,
    // padding:5,
    width: 20,
    height: 20,
    borderRadius: 10,
    // borderWidth: 1,
    borderColor: colors.appOrange,
    justifyContent: 'center',
    alignItems: 'center'
  },
});

export default CarouselDots;
