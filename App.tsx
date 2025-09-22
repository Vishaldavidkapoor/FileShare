import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import Navigation from './src/navigation/Navigation';
import { requestPhotoPermission } from './src/utils/Constants';
import { checkFilePermissions } from './src/utils/libraryHelpers';

const App: React.FC = () => {
  useEffect(() => {
    requestPhotoPermission(); //ios only
    checkFilePermissions(Platform.OS);
  }, []);

  return <Navigation />;
};

export default App;
