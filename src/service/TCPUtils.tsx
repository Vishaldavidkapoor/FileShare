import { Buffer } from 'buffer';
import { useChunkStore } from '../db/chunkStorage';
import { Alert } from 'react-native';
import { produce } from 'immer';

export const receiveFilesAck = async (
  socket: any,
  data: any,
  setReceivedFiles: any,
) => {
  const { setChunkStore, chunkStore } = useChunkStore.getState();
  if (chunkStore) {
    Alert.alert('There are files need to be received');
    return;
  }
  setReceivedFiles((prevData: any) =>
    produce(prevData, (draft: any) => {
      draft.push(data);
    }),
  );

  setChunkStore({
    id: data?.id,
    totalChunks: data?.totalChunks,
    name: data?.name,
    size: data?.size,
    mimeType: data?.mimeType,
    chunkArray: [],
  });

  if (!socket) {
    console.log('No socket available');
    return;
  }

  try {
    await new Promise(res => setTimeout(() => res(true), 10));
    console.log('file received');
    socket.write(JSON.stringify({ event: 'send_chunk_ack', chunkNo: 0 }));
    console.log('Requested for fist chunk');
  } catch (err) {
    console.error('error occured', err);
  }
};

export const sendChunkAck = async (
  socket: any,
  setTotalSentBytes: any,
  setSendFiles: any,
  chunkIndex: any,
) => {
  const { currentChunkSet, resetCurrentChunkSet } = useChunkStore.getState();
  if (!currentChunkSet) {
    Alert.alert('There are no files  to be sent');
    return;
  }

  if (!socket) {
    console.log('No socket available');
    return;
  }

  const totalChunks = currentChunkSet?.totalChunks;

  try {
    await new Promise(res => setTimeout(() => res(true), 10));
    socket.write(
      JSON.stringify({
        event: 'receive_chunk_ack',
        chunk: currentChunkSet?.chunkArray[chunkIndex].toString('base64'),
        chunkNo: chunkIndex,
      }),
    );
    setTotalSentBytes(
      (prev: number) => prev + currentChunkSet?.chunkArray[chunkIndex]?.length,
    );

    if (chunkIndex + 2 > totalChunks) {
      console.log('all chunks sent successfully');
      setSendFiles((prevFile: any) =>
        produce(prevFile, (draft: any) => {
          const fileIndex = draft.findIndex(
            (it: any) => it.id === currentChunkSet.id,
          );
          if (fileIndex !== -1) {
            draft[fileIndex].available = true;
          }
        }),
      );
    }
    resetCurrentChunkSet();
  } catch (error) {
    console.error('eror occured', error);
  }
};

export const receiveChunkAck = async (
  socket: any,
  chunk: any,
  chunkNo: any,
  setTotalReceivedBytes: any,
  generateFile: any,
) => {
  const { chunkStore, resetChunkStore, setChunkStore } =
    useChunkStore.getState();

  if (!chunkStore) {
    console.log('Chunk store is null');
    return;
  }

  try {
    const bufferChunk = Buffer.from(chunk, 'base64');
    const updatedChunkArray = [...(chunkStore.chunkArr || [])];
    updatedChunkArray[chunkNo] = bufferChunk;
    setChunkStore({
      ...chunkStore,
      chunkArray: updatedChunkArray,
    });
    setTotalReceivedBytes((prev: any) => prev + bufferChunk.length);
  } catch (error) {
    console.log('error updating chunk', error);
  }

  if (!socket) {
    console.log('Socket not available');
  }

  if (chunkNo + 1 === chunkStore?.totalChunks) {
    console.log('All chunks received');
    generateFile();
    resetChunkStore();
    return;
  }

  try {
    await new Promise(res => setTimeout(() => res(true), 10));
    console.log('requested for nect chunk', chunkNo + 1);
    socket.write(
      JSON.stringify({ event: 'send_chunk_ack', chunkNo: chunkNo + 1 }),
    );
  } catch (error) {
    console.log('error sending chunk', error);
  }
};
