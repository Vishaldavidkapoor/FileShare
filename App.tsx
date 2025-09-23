import React, { useEffect } from 'react';
import { Platform, SafeAreaView } from 'react-native';
import Navigation from './src/navigation/Navigation';
import { requestPhotoPermission } from './src/utils/Constants';
import { checkFilePermissions } from './src/utils/libraryHelpers';

const App: React.FC = () => {
  useEffect(() => {
    requestPhotoPermission(); //ios only
    checkFilePermissions(Platform.OS);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#121212' }}>
      <Navigation />
    </SafeAreaView>
  );
};

export default App;
