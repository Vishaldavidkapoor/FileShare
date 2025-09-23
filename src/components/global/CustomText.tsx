import React from 'react';
import { Text, TextProps, StyleSheet, TextStyle, Platform } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { Colors } from '../../utils/Constants';

type Variant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h7';
type PlatformType = 'ios' | 'android';

interface CustomTextProps extends TextProps {
  variant?: Variant;
  fontFamily?:
    | 'Okra-Regular'
    | 'Okra-Bold'
    | 'Okra-SemiBold'
    | 'Okra-Medium'
    | 'Okra-Light'
    | 'Okra-Black';
  platform?: PlatformType;
  color?: string;
  children: React.ReactNode;
  style?: TextStyle | TextStyle[];
  numberOfLines?: number;
  onLayout?: (event: any) => void;
  fontSize?: number;
}

const fontSizeMap: Record<Variant, Record<PlatformType, number>> = {
  h1: { android: 24, ios: 22 },
  h2: { android: 22, ios: 20 },
  h3: { android: 20, ios: 18 },
  h4: { android: 18, ios: 16 },
  h5: { android: 16, ios: 14 },
  h6: { android: 14, ios: 12 },
  h7: { android: 12, ios: 10 },
};

const CustomText: React.FC<CustomTextProps> = ({
  variant,
  platform,
  color,
  children,
  style,
  fontFamily,
  fontSize,
  numberOfLines,
  onLayout,
  ...props
}) => {
  let computedFontSize: number =
    Platform.OS === 'android'
      ? RFValue(fontSize || 12)
      : RFValue(fontSize || 10);

  if (variant) {
    const defaultSize = fontSizeMap[variant][Platform.OS as PlatformType];
    computedFontSize = RFValue(fontSize || defaultSize);
  }
  const fontFamilyValue = { fontFamily };

  return (
    <Text
      onLayout={onLayout}
      style={[
        styles.text,
        { color: color || Colors.text, ...fontFamilyValue },
        style,
      ]}
      numberOfLines={numberOfLines !== undefined ? numberOfLines : undefined}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    color: '#222',
  },
});

export default CustomText;
