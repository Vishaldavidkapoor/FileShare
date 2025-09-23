import { modalStyles } from '../../styles/modalStyles';
import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Modal,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import QRCode from 'react-native-qrcode-svg';
import { multiColor } from '../../utils/Constants';
import {
  withRepeat,
  withTiming,
  useSharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import CustomText from '../global/CustomText';
import Icon from '../global/Icons';

interface QRGeneratorModalProps {
  visible: boolean;
  onClose: () => void;
}

const QRGeneratorModal: React.FC<QRGeneratorModalProps> = ({
  visible,
  onClose,
}) => {
  const [loading, setLoading] = React.useState(true);
  const [qrValue, setQrValue] = React.useState('Vishal');
  const shimmerTranslate = useSharedValue(-300);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerTranslate.value }],
  }));

  useEffect(() => {
    shimmerTranslate.value = withRepeat(
      withTiming(300, { duration: 1000, easing: Easing.linear }),
      -1,
      false,
    );
  }, [shimmerTranslate]);

  return (
    <Modal
      animationType="slide"
      visible={visible}
      presentationStyle="formSheet"
      onRequestClose={onClose}
      onDismiss={onClose}
    >
      <View style={modalStyles.modalContainer}>
        <View style={modalStyles.qrContainer}>
          {loading || qrValue === null || qrValue === '' ? (
            <Animated.View style={[modalStyles.shimmerOverlay, shimmerStyle]}>
              <LinearGradient
                colors={['#f3f3f3', '#fff', '#f3f3f3']}
                style={modalStyles.shimmerGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
              />
            </Animated.View>
          ) : (
            <QRCode
              value={qrValue}
              size={200}
              logoSize={50}
              logoBackgroundColor="transparent"
              logoMargin={2}
              logoBorderRadius={10}
              logo={require('../../assets/images/profile2.jpg')}
              linearGradient={multiColor}
              enableLinearGradient
            />
          )}
        </View>
        <View style={modalStyles.info}>
          <CustomText style={modalStyles.infoText1}>
            Ensure you're on the same Wifi network
          </CustomText>
          <CustomText style={modalStyles.infoText1}>
            Ask the sender to scan this QR code to connect
          </CustomText>
        </View>
        <ActivityIndicator
          size="small"
          color="#000"
          style={{ alignSelf: 'center' }}
        />
        <TouchableOpacity onPress={onClose} style={modalStyles.closeButton}>
          <Icon iconFamily="Ionicons" name="close" size={24} color="#000" />
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default QRGeneratorModal;
