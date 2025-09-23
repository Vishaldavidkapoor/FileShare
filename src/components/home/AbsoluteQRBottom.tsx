import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { bottomTabStyles } from '../../styles/bottomTabStyle';
import Icon from '../global/Icons';
import { optionStyles } from '../../styles/optionsStyles';
import { navigate } from '../../utils/NavigationUtil';
import QRScannerModal from '../modals/QRScannerModal';

const AbsoluteQRBottom = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <>
      <View style={bottomTabStyles.container}>
        <TouchableOpacity onPress={() => navigate('ReceivedFileScreen')}>
          <Icon
            name="apps-sharp"
            size={24}
            color="#333"
            iconFamily="Ionicons"
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={bottomTabStyles.qrCode}
          onPress={() => setIsVisible(!isVisible)}
        >
          <Icon
            name="qrcode-scan"
            size={26}
            color="#fff"
            iconFamily="MaterialCommunityIcons"
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={optionStyles.subContainer}
          onPress={() => navigate('ReceiveScreen')}
        >
          <Icon
            name="beer-sharp"
            size={24}
            color="#333"
            iconFamily="Ionicons"
          />
        </TouchableOpacity>
      </View>
      {isVisible && (
        <QRScannerModal
          visible={isVisible}
          onClose={() => setIsVisible(!isVisible)}
        />
      )}
    </>
  );
};

export default AbsoluteQRBottom;
