import {MMKV} from 'react-native-mmkv';
export const storage = new MMKV({
    id: 'fileShareStorage',
    encryptionKey: 'file-share-encryption-key-123', // Use a secure key in production
});

export const mmkvStorage = {
    setItem: (key: string, value: string) => {
        storage.set(key, value);
    },
    getItem: (key: string) => {
        return storage.getString(key) || null;
    },
    removeItem: (key: string) => {
        storage.delete(key);
    },
    clear: () => {
        storage.clearAll();
    },
}