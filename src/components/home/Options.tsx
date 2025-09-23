import React from 'react';
import { View, Text, Touchable, TouchableOpacity } from 'react-native';
import { optionStyles } from '../../styles/optionsStyles';
import Icon from '../global/Icons';
import { Colors } from '../../utils/Constants';
import CustomText from '../global/CustomText';

const Options: React.FC<{
  isHome?: boolean;
  onMediaPickup?: (media: any) => void;
  onFilePickedUp?: (files: any[]) => void;
}> = ({ isHome, onMediaPickup, onFilePickedUp }) => {
  return (
    <View style={optionStyles.container}>
      <TouchableOpacity style={optionStyles.subContainer} onPress={() => {}}>
        <Icon
          name="images"
          size={20}
          color={Colors.primary}
          iconFamily="Ionicons"
        />
        <CustomText
          fontFamily="Okra-Medium"
          style={{ marginTop: 5, textAlign: 'center' }}
        >
          Photo
        </CustomText>
      </TouchableOpacity>
      <TouchableOpacity style={optionStyles.subContainer} onPress={() => {}}>
        <Icon
          name="musical-notes"
          size={20}
          color={Colors.primary}
          iconFamily="Ionicons"
        />
        <CustomText
          fontFamily="Okra-Medium"
          style={{ marginTop: 5, textAlign: 'center' }}
        >
          Audio
        </CustomText>
      </TouchableOpacity>
      <TouchableOpacity style={optionStyles.subContainer} onPress={() => {}}>
        <Icon
          name="folder-open"
          size={20}
          color={Colors.primary}
          iconFamily="Ionicons"
        />
        <CustomText
          fontFamily="Okra-Medium"
          style={{ marginTop: 5, textAlign: 'center' }}
        >
          Files
        </CustomText>
      </TouchableOpacity>
      <TouchableOpacity style={optionStyles.subContainer} onPress={() => {}}>
        <Icon
          name="contacts"
          size={20}
          color={Colors.primary}
          iconFamily="MaterialCommunityIcons"
        />
        <CustomText
          fontFamily="Okra-Medium"
          style={{ marginTop: 5, textAlign: 'center' }}
        >
          Contacts
        </CustomText>
      </TouchableOpacity>
    </View>
  );
};

export default Options;
