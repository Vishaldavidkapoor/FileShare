import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import CustomText from '../global/CustomText';
import { commonStyles } from '../../styles/commonStyles';

const Misc = () => {
  return (
    <View style={styles.container}>
      <CustomText fontSize={13} fontFamily="Okra-Bold">
        Explore
      </CustomText>
      <Image
        source={require('../../assets/icons/adbanner.png')}
        style={styles.adBanner}
      />

      <View style={commonStyles.flexRowBetween}>
        <CustomText fontSize={22} style={styles.text} fontFamily="Okra-Bold">
          #1 File Sharing App
        </CustomText>
        <Image
          source={require('../../assets/icons/share_logo.jpg')}
          style={styles.image}
        />
      </View>
      <CustomText style={styles.text2} fontSize={20} fontFamily="Okra-Bold">
        Made with ❤️- Vishal Kapoor
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: 20, paddingHorizontal: 15 },
  adBanner: {
    width: '100%',
    height: 120,
    backgroundColor: 'lightgray',
    resizeMode: 'cover',
    borderRadius: 10,
    marginVertical: 25,
  },
  text: {
    opacity: 0.5,
    width: '60%',
  },
  text2: {
    opacity: 0.6,
    marginTop: 10,
  },
  image: {
    resizeMode: 'contain',
    height: 120,
    width: '35%',
  },
});

export default Misc;
