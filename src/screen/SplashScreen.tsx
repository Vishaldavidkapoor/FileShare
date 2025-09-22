import React, { use, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { navigate } from '../utils/NavigationUtil';
import { commonStyles } from '../styles/commonStyles';

const SplashScreen: React.FC = () => {

    const navigateToHome = () => {
      navigate('ConnectionScreen');
    }


  useEffect(() => {
    const timer = setTimeout(() => {
      navigateToHome();
    }, 1200);

    return () => clearTimeout(timer);
  }, []);


    return (
        <View style={commonStyles.container}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.text}>Loading...</Text>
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

export default SplashScreen;