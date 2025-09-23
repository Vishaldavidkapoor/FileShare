import 'react-native-get-random-values';
import React, { createContext, FC, useCallback, useContext } from 'react';
import { useChunkStore } from '../db/chunkStorage';
import TcpSocket from 'react-native-tcp-socket';
import DeviceInfo from 'react-native-device-info';
import { Buffer } from 'buffer';
import { Alert, Platform } from 'react-native';
import RNFS from 'react-native-fs';
import { v4 as uuidv4 } from 'uuid';
import { produce } from 'immer';
import { receiveChunkAck, receiveFilesAck, sendChunkAck } from './TCPUtils';

interface TCPContextType {
  server: any;
  client: any;
  isConnected: boolean;
  connectedDevice: string | null;
  sendFiles: any;
  receivedFiles: any;
  totalSentBytes: number;
  totalReceivedBytes: number;
  startServer: (port: number) => void;
  connectToServer: (host: string, port: number, deviceName: string) => void;
  sendFilesAck: (file: any, type: 'file' | 'image') => void;
  sendMessage: (mesaage: string | Buffer) => void;
  disconnect: () => void;
}

const TCPContext = createContext<TCPContextType | undefined>(undefined);

export const useTCP = (): TCPContextType => {
  const context = useContext(TCPContext);
  if (!context) {
    throw new Error('useTCP must be used within a TCPProvider');
  }
  return context;
};

const options = {
  keystore: require('../../tls_certs/server-keystore.p12'),
};

export const TCPProvider: FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [server, setServer] = React.useState<any>(null);
  const [client, setClient] = React.useState<any>(null);
  const [isConnected, setIsConnected] = React.useState<boolean>(false);
  const [connectedDevice, setConnectedDevice] = React.useState<string | null>(
    null,
  );
  const [serverSocket, setServerSocket] = React.useState<any>(null);
  const [sendFiles, setSendFiles] = React.useState<any>(null);
  const [receivedFiles, setReceivedFiles] = React.useState<any>(null);
  const [totalSentBytes, setTotalSentBytes] = React.useState<number>(0);
  const [totalReceivedBytes, setTotalReceivedBytes] = React.useState<number>(0);

  const { currentChunkSet, setCurrentChunkSet, setChunkStore } =
    useChunkStore();

  const disconnect = useCallback(() => {
    if (client) {
      client.destroy();
    }
    if (server) {
      server.close();
    }
    setReceivedFiles([]);
    setTotalReceivedBytes(0);
    setSendFiles([]);
    setCurrentChunkSet(null);
    setChunkStore(null);
    setIsConnected(false);
  }, [client, server]);

  //START SERVER
  const startServer = useCallback(
    (port: number) => {
      if (server) {
        console.log('Server already running');
        return;
      }
      const newServer = TcpSocket.createTLSServer(options, (socket: any) => {
        console.log('Connected', socket.address());
        setServerSocket(socket);
        socket.setNoDelay(true);
        socket.readableHighWaterMark = 1024 * 1024;
        socket.writableHighWaterMark = 1024 * 1024;

        socket.on('data', async (data: any) => {
          const parsedData = JSON.parse(data.toString());
          if (parsedData?.event === 'connect') {
            setIsConnected(true);
            setConnectedDevice(parsedData.deviceName);
          }

          if (parsedData?.event === 'file-ack') {
            receiveFilesAck(parsedData, socket, setReceivedFiles);
          }
          if (parsedData?.event === 'send-chunk-ack') {
            sendChunkAck(
              parsedData?.chunkNo,
              socket,
              setTotalSentBytes,
              setSendFiles,
            );
          }

          if (parsedData?.event === 'receive-chunk-ack') {
            receiveChunkAck(
              parsedData?.chunk,
              parsedData?.chunkNo,
              socket,
              setTotalReceivedBytes,
              generateFile,
            );
          }
        });

        socket.on('close', () => {
          console.log('Connection closed');
          setReceivedFiles([]);
          setTotalReceivedBytes(0);
          setTotalSentBytes(0);
          setIsConnected(false);
          setCurrentChunkSet(null);
          setChunkStore(null);
          disconnect();
        });

        socket.on('error', (error: any) => {
          console.error('Socket error', error);
        });
      });

      newServer.listen({ port, host: '0.0.0.0' }, () => {
        const address = newServer.address();
        console.log(`Server started on ${address?.address}:${address?.port}`);
      });

      newServer.on('error', (error: any) => {
        console.error('Server error:', error);
      });
      setServer(newServer);
    },
    [server],
  );

  //START CLIENT
  const connectToServer = useCallback(
    (host: string, port: number, deviceName: string) => {
      const newClient = TcpSocket.connectTLS(
        {
          port,
          host,
          cert: true,
          ca: require('../../tls_certs/server-cert.pem'),
        },
        () => {
          setIsConnected(true);
          setConnectedDevice(deviceName);
          const myDeviceName =
            DeviceInfo.getDeviceNameSync() || 'Unknown Device';
          newClient.write(
            JSON.stringify({ event: 'connect', deviceName: myDeviceName }),
          );
          newClient.setNoDelay(true);
          newClient.readableHighWaterMark = 1024 * 1024;
          newClient.writableHighWaterMark = 1024 * 1024;
        },
      );

      newClient.on('data', async (data: any) => {
        const parsedData = JSON.parse(data.toString());
        if (parsedData?.event === 'connect') {
          setIsConnected(true);
          setConnectedDevice(parsedData.deviceName);
        }

        if (parsedData?.event === 'file-ack') {
          receiveFilesAck(parsedData, newClient, setReceivedFiles);
        }
        if (parsedData?.event === 'send-chunk-ack') {
          sendChunkAck(
            parsedData?.chunkNo,
            newClient,
            setTotalSentBytes,
            setSendFiles,
          );
        }

        if (parsedData?.event === 'receive-chunk-ack') {
          receiveChunkAck(
            parsedData?.chunk,
            parsedData?.chunkNo,
            newClient,
            setTotalReceivedBytes,
            generateFile,
          );
        }
      });
      newClient.on('close', () => {
        console.log('Connection closed');
        setReceivedFiles([]);
        setTotalReceivedBytes(0);
        setTotalSentBytes(0);
        setIsConnected(false);
        setCurrentChunkSet(null);
        setChunkStore(null);
        disconnect();
      });

      newClient.on('error', (error: any) => {
        console.error('Socket error', error);
      });
    },
    [],
  );
  //GENERATE FILE
  const generateFile = async () => {
    const { chunkStore, resetChunkStore } = useChunkStore.getState();
    if (!chunkStore) {
      console.log('No chunk store available');
      return;
    }

    if (chunkStore?.totalChunks !== chunkStore?.chunkArr.length) {
      console.log('Chunks missing');
      return;
    }

    try {
      const combinedChunks = Buffer.concat(chunkStore.chunkArr);
      const platformPath =
        Platform.OS === 'android'
          ? RNFS.DownloadDirectoryPath
          : RNFS.DocumentDirectoryPath;
      const filePath = `${platformPath}/${chunkStore.name}`;
      await RNFS.writeFile(
        filePath,
        combinedChunks.toString('base64'),
        'base64',
      );
      setReceivedFiles((prev: any) =>
        produce(prev, (draftFile: any) => {
          const fileIndex = draftFile.findIndex(
            (f: any) => f.id === chunkStore.id,
          );
          if (fileIndex !== -1) {
            draftFile[fileIndex] = {
              ...draftFile[fileIndex],
              uri: filePath,
              available: true,
            };
          }
        }),
      );
      console.log('File saved to', filePath);
      resetChunkStore();
    } catch (err) {
      console.error('Error generating file from chunks', err);
    }
  };

  //SEND MESSAGE
  const sendMessage = useCallback(
    (message: string | Buffer) => {
      if (client) {
        client.write(JSON.stringify(message));
      } else if (server) {
        serverSocket.write(JSON.stringify(message));
      } else {
        console.error('No client or server socket available');
      }
    },
    [client, server],
  );

  const sendFilesAck = async (file: any, type: 'image' | 'file') => {
    if (currentChunkSet !== null) {
      Alert.alert('Wait for current file to be sent');
      return;
    }
    const normalizedPath =
      Platform.OS === 'ios' ? file?.uri?.replace('file://', '') : file?.uri;
    const fileData = await RNFS.readFile(normalizedPath, 'base64');
    const buffer = Buffer.from(fileData, 'base64');
    const CHUNK_SIZE = 1024 * 8;
    let totalChunks = 0;
    let offset = 0;
    let chunkArray = [];

    while (offset < buffer.length) {
      const chunk = buffer.slice(offset, offset + CHUNK_SIZE);
      totalChunks += 1;
      chunkArray.push(chunk);
      offset + -chunk.length;
    }

    const rawData = {
      id: uuidv4(),
      name: type === 'file' ? file?.name : file?.fileName,
      size: type === 'file' ? file?.size : file?.fileSize,
      mimeType: type === 'file' ? 'file' : '.jpg',
      totalChunks,
    };

    setCurrentChunkSet({
      id: rawData?.id,
      chunkArray,
      totalChunks,
    });

    setSendFiles((prev: any) =>
      produce(prev, (draft: any) => {
        draft.push({
          ...rawData,
          uri: file?.uri,
        });
      }),
    );

    const socket = client || serverSocket;
    if (!socket) return;

    try {
      console.log('File acknowledged');
      socket.write(JSON.stringify({ event: 'file_ack', file: rawData }));
    } catch (err) {
      console.log('Error while sending', err);
    }
  };

  return (
    <TCPContext.Provider
      value={{
        server,
        client,
        isConnected,
        connectedDevice,
        sendFiles,
        receivedFiles,
        totalSentBytes,
        totalReceivedBytes,
        startServer,
        sendMessage,
        connectToServer,
        sendFilesAck,
        disconnect,
      }}
    >
      {children}
    </TCPContext.Provider>
  );
};
