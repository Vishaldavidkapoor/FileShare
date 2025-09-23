import { modalStyles } from '../../styles/modalStyles';
import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  Modal,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  withRepeat,
  withTiming,
  useSharedValue,
  useAnimatedStyle,
  Easing,
} from 'react-native-reanimated';
import CustomText from '../global/CustomText';
import Icon from '../global/Icons';
import {
  Camera,
  CodeScanner,
  useCameraDevice,
} from 'react-native-vision-camera';

interface QRScannerModalProps {
  visible: boolean;
  onClose: () => void;
}

const QRScannerModal: React.FC<QRScannerModalProps> = ({
  visible,
  onClose,
}) => {
  const [loading, setLoading] = React.useState(false);
  const [codeFound, setCodeFound] = React.useState(false);
  const [hasPermission, setHasPermission] = React.useState(false);
  const device = useCameraDevice('back') as any;
  const shimmerTranslate = useSharedValue(-300);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerTranslate.value }],
  }));

  useEffect(() => {
    const checkPermission = async () => {
      const status = await Camera.requestCameraPermission();
      setHasPermission(status === 'granted');
    };
    checkPermission();

    if (visible) {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  useEffect(() => {
    shimmerTranslate.value = withRepeat(
      withTiming(300, { duration: 1000, easing: Easing.linear }),
      -1,
      false,
    );
  }, [shimmerTranslate]);


  const handleScan = (data: string) => {
    const [coneectionData, deviceName] = data.replace('tcp://', '').split('|');
    const [host, port] = coneectionData.split(':');



  }

  const codeScanner = React.useMemo(
    () => ({
      codeTypes: ['qr', 'codabar'],
      onCodeScanned: (codes: any) => {
        if (codeFound) return;
        console.log('Code scanned: ', codes);
        if (codes?.length > 0) {
          const scannedData = codes[0].value;
          setCodeFound(true);
          handleScan(scannedData);
        }
      },
    }),
    [codeFound],
  );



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
          {loading ? (
            <Animated.View style={[modalStyles.shimmerOverlay, shimmerStyle]}>
              <LinearGradient
                colors={['#f3f3f3', '#fff', '#f3f3f3']}
                style={modalStyles.shimmerGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
              />
            </Animated.View>
          ) : (
            <>
              {!device || !hasPermission ? (
                <View style={modalStyles.skeleton}>
                  <Image
                    source={require('../../assets/images/no_camera.png')}
                    style={modalStyles.noCameraImage}
                  />
                </View>
              ) : (
                <View style={modalStyles.skeleton}>
                  <Camera
                    style={modalStyles.camera}
                    isActive={visible}
                    device={device}
                    codeScanner={codeScanner}
                  />
                </View>
              )}
            </>
          )}
        </View>
        <View style={modalStyles.info}>
          <CustomText style={modalStyles.infoText1}>
            Ensure you're on the same Wifi network
          </CustomText>
          <CustomText style={modalStyles.infoText1}>
            Ask the receiver to scan this QR code to connect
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

export default QRScannerModal;
