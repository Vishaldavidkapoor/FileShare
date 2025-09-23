import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import HomeHeader from '../components/home/HomeHeader';
import Misc from '../components/home/Misc';
import Options from '../components/home/Options';
import SendReceiveButton from '../components/home/SendReceiveButton';
import AbsoluteQRBottom from '../components/home/AbsoluteQRBottom';

const HomeScreen: React.FC = () => {
    return (
        <View style={commonStyles.baseContainer}>
           <HomeHeader />
           <ScrollView
           contentContainerStyle={{paddingBottom: 10}}>
            <SendReceiveButton />
            <Options isHome/>
            <Misc/>
           </ScrollView>
           
           <AbsoluteQRBottom />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        marginTop: 20,
        fontSize: 18,
        color: '#333',
    },
});

export default HomeScreen;