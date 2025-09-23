import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Platform,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import RNFS from 'react-native-fs';
import Icon from '../components/global/Icons';
import LinearGradient from 'react-native-linear-gradient';
import { sendStyles } from '../styles/sendStyles';
import CustomText from '../components/global/CustomText';
import { connectionStyles } from '../styles/connectionStyles';
import { formatFileSize } from '../utils/libraryHelpers';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { goBack } from '../utils/NavigationUtil';

const formatSize = (size: number) => {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

const ReceivedFileScreen: React.FC = () => {
  const [receivedFiles, setReceivedFiles] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);

  useEffect(() => {
    getFilesFromDirectory();
  }, []);

  const getFilesFromDirectory = async () => {
    setIsLoading(true);
    const platform =
      Platform.OS === 'android'
        ? `${RNFS.DownloadDirectoryPath}/`
        : `${RNFS.DocumentDirectoryPath}/`;

    try {
      const exists = await RNFS.exists(platform);
      if (!exists) {
        setReceivedFiles([]);
        setIsLoading(false);
        return;
      }
      const files = await RNFS.readDir(platform);
      const formattedFiles = files.map(file => ({
        id: file.name,
        name: file.name,
        size: file.size,
        uri: file.path,
        mimeType: file.name.split('.').pop() || 'unknown',
      }));
      setReceivedFiles(formattedFiles);
    } catch (error) {
      console.error('Error reading files:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderThumbnail = (mimeType: string) => {
    switch (mimeType) {
      case 'jpg':
        return (
          <Icon
            name="image"
            size={16}
            color="#007AFF"
            iconFamily="MaterialIcons"
          />
        );
      case 'mp3':
        return (
          <Icon
            name="musical-notes"
            size={16}
            color="#007AFF"
            iconFamily="MaterialIcons"
          />
        );
      case 'mp4':
        return (
          <Icon
            name="videocam"
            size={16}
            color="#007AFF"
            iconFamily="MaterialIcons"
          />
        );
      case 'pdf':
        return (
          <Icon
            name="document"
            size={16}
            color="#007AFF"
            iconFamily="MaterialIcons"
          />
        );
      default:
        return (
          <Icon
            name="insert-drive-file"
            size={16}
            color="#007AFF"
            iconFamily="MaterialIcons"
          />
        );
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={connectionStyles.fileItem}>
      <View style={connectionStyles.fileInfoContainer}>
        {renderThumbnail(item.mimeType)}
        <View style={connectionStyles.fileDetails}>
          <CustomText numberOfLines={1} fontFamily="Okra-Bold" fontSize={10}>
            {item.name}
          </CustomText>
          <CustomText numberOfLines={1} fontFamily="Okra-Bold" fontSize={10}>
            {item.mimeType} .{formatFileSize(item.size)}
          </CustomText>
        </View>
      </View>
      <TouchableOpacity
        onPress={() => {
          const normalizedPath =
            Platform.OS === 'android' ? item.uri : 'file://' + item.uri;
          if (Platform.OS === 'ios') {
            ReactNativeBlobUtil.ios
              .openDocument(normalizedPath)
              .then(() => console.log('open'))
              .catch(error => {
                console.log(error);
              });
          } else
            ReactNativeBlobUtil.android
              .actionViewIntent(normalizedPath, '*/*')
              .then(() => console.log('open'))
              .catch(error => {
                console.log(error);
              });
        }}
        style={connectionStyles.openButton}
      >
        <CustomText
          numberOfLines={1}
          fontFamily="Okra-Bold"
          color="#fff"
          fontSize={9}
        >
          Open
        </CustomText>
      </TouchableOpacity>
    </View>
  );

  return (
    <LinearGradient
      colors={['#ffffff', '#cddaee', '#8dbaff']}
      style={sendStyles.container}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
    >
      <View style={sendStyles.mainContainer}>
        <CustomText
          fontFamily="Okra-Bold"
          fontSize={15}
          color="#fff"
          style={{ textAlign: 'center', margin: 10 }}
        >
          All Received Files
        </CustomText>
        {isLoading ? (
          <ActivityIndicator
            size="small"
            color="#007AFF"
            style={{ marginTop: 20 }}
          />
        ) : receivedFiles.length === 0 ? (
          <View style={{ alignItems: 'center', marginTop: 20 }}>
            <CustomText fontSize={14} color="#333">
              No files received
            </CustomText>
          </View>
        ) : (
          <View>
            <FlatList
              data={receivedFiles}
              keyExtractor={item => item.id}
              renderItem={renderItem}
              contentContainerStyle={connectionStyles.fileList}
            />
          </View>
        )}
        <TouchableOpacity
          style={sendStyles.backButton}
          onPress={goBack}
        >
          <Icon iconFamily='Ionicons' name="arrow-back" size={16} color="#000" />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default ReceivedFileScreen;
