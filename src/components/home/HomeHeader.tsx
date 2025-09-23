import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { homeHeaderStyles } from '../../styles/homeHeaderStyles';
import { commonStyles } from '../../styles/commonStyles';
import Icon from '../global/Icons';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { screenHeight, screenWidth, svgPath } from '../../utils/Constants';
import QRGeneratorModal from '../modals/QRGeneratorModal';

const HomeHeader: React.FC = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <View style={homeHeaderStyles.mainContainer}>
      <View style={[commonStyles.flexRowBetween, homeHeaderStyles.container]}>
        <TouchableOpacity>
          <Icon iconFamily="Ionicons" name="menu" size={22} color="#FFF" />
        </TouchableOpacity>
      </View>
      <Svg
        height={screenHeight * 0.18}
        width={screenWidth}
        viewBox=" 0 0 1440 220"
        style={homeHeaderStyles.curve}
      >
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#007aff" stopOpacity="1" />
            <Stop offset="1" stopColor="#80bfff" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Path fill={'#08BFFF'} d={svgPath} />
        <Path fill={'url(#grad)'} d={svgPath} />
      </Svg>
      {isVisible && (
        <QRGeneratorModal
          visible={isVisible}
          onClose={() => setIsVisible(!isVisible)}
        />
      )}
    </View>
  );
};

export default HomeHeader;
