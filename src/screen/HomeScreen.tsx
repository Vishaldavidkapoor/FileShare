import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { commonStyles } from '../styles/commonStyles';

const HomeScreen: React.FC = () => {
    return (
        <View style={commonStyles.baseContainer}>
           <HomeHeader />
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