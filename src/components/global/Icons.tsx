import React from 'react';
import Ionicons  from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {RFValue} from 'react-native-responsive-fontsize';


interface IconsProps {
    name: string;
    size?: number;
    color?: string;
    iconFamily?: 'MaterialCommunityIcons' | 'MaterialIcons' | 'Ionicons';
}   

const Icon: React.FC<IconsProps> = ({ name, size = 24, color = '#000', iconFamily = 'MaterialCommunityIcons' }) => {
return (
    <>
    {iconFamily === 'MaterialCommunityIcons' && <MaterialCommunityIcons name={name} size={RFValue(size)} color={color} />}
    {iconFamily === 'MaterialIcons' && <MaterialIcons name={name} size={RFValue(size)} color={color} />}
    {iconFamily === 'Ionicons' && <Ionicons name={name} size={RFValue(size)} color={color} />}
    </>
)


}

export default Icon;