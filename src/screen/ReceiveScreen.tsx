import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Touchable,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { sendStyles } from '../styles/sendStyles';
import Icon from '../components/global/Icons';
import CustomText from '../components/global/CustomText';
import BreakerText from '../components/ui/BreakerText';
import { Colors } from '../utils/Constants';
import LottieView from 'lottie-react-native';
import { goBack } from '../utils/NavigationUtil';
import QRScannerModal from '../components/modals/QRScannerModal';

const ReceiveScreen: React.FC = () => {
  const [qrValue, setQrValue] = React.useState('Vishal');
  const [isScannerVisible, setIsScannerVisible] = React.useState(false);

  return (
    <LinearGradient
      colors={['#ffff', '#4da0de', '#3387c5']}
      style={sendStyles.container}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
    >
      <View style={sendStyles.mainContainer}>
        <View style={sendStyles.infoContainer}>
          <Icon
            name="blur-on"
            size={40}
            color="#fff"
            iconFamily="MaterialIcons"
          />
          <CustomText
            fontFamily="Okra-Bold"
            fontSize={20}
            color="#fff"
            style={{ marginTop: 10 }}
          >
            Receiving from nearby devices
          </CustomText>
          <CustomText
            fontFamily="Okra-Regular"
            fontSize={16}
            color="#fff"
            style={{ marginTop: 5 }}
          >
            Ensure your device is connected to sender's hotspot
          </CustomText>

          <BreakerText text="or" />

          <TouchableOpacity
            style={sendStyles.qrButton}
            onPress={() => setIsScannerVisible(true)}
          >
            <Icon
              iconFamily="MaterialCommunityIcons"
              name="qrcode"
              size={20}
              color={Colors.primary}
            />
            <CustomText
              fontFamily="Okra-Bold"
              fontSize={14}
              color="#000"
              style={{ marginLeft: 10 }}
            >
              Scan QR Code
            </CustomText>
          </TouchableOpacity>
        </View>
        <View style={sendStyles.animationContainer}>
          <View style={sendStyles.lottieContainer}>
            <LottieView
              source={require('../assets/animations/scan2.json')}
              autoPlay
              loop
              style={sendStyles.lottie}
            />
          </View>
          <Icon
            iconFamily="Ionicons"
            name="person-circle-outline"
            size={36}
            color="#08A"
          />
        </View>
        <TouchableOpacity onPress={goBack} style={sendStyles.backButton}>
          <Icon
            iconFamily="Ionicons"
            name="arrow-back"
            size={16}
            color="#000"
          />
        </TouchableOpacity>
      </View>
      {isScannerVisible && (
        <QRScannerModal
          visible={isScannerVisible}
          onClose={() => setIsScannerVisible(false)}
        />
      )}
    </LinearGradient>
  );
};

export default ReceiveScreen;
