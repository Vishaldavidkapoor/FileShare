import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import CustomText from '../global/CustomText';

const BreakerText: React.FC<{ text: string }> = ({ text }) => {
  return (
    <View style={styles.breakerContainer}> 
        <View style={styles.horizontalLine} />
     <CustomText style={styles.breakerText} fontFamily="Okra-Regular" fontSize={14} color="#fff">{text}</CustomText>
     <View style={styles.horizontalLine} />
    </View>
  );
}   
const styles = StyleSheet.create({
    breakerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
        width: '80%',
    },
    horizontalLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#ccc',
    },
    breakerText: {
        marginHorizontal: 10,
        color: '#fff',
        opacity: 0.6,
        textAlign: 'center',
    },
});
export default BreakerText;