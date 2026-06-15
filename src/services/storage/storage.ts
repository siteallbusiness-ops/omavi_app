import { createMMKV, type MMKV } from 'react-native-mmkv';

export const storage: MMKV = createMMKV({
  id: 'omavi-storage',
  encryptionKey: 'omavi-secure-key',
});

export class StorageService {
  static getString(key: string): string | undefined {
    return storage.getString(key);
  }

  static setString(key: string, value: string): void {
    storage.set(key, value);
  }

  static getBoolean(key: string): boolean | undefined {
    return storage.getBoolean(key);
  }

  static setBoolean(key: string, value: boolean): void {
    storage.set(key, value);
  }

  static getObject<T>(key: string): T | undefined {
    const value = storage.getString(key);
    if (!value) {
      return undefined;
    }
    try {
      return JSON.parse(value) as T;
    } catch {
      return undefined;
    }
  }

  static setObject<T>(key: string, value: T): void {
    storage.set(key, JSON.stringify(value));
  }

  static delete(key: string): void {
    storage.remove(key);
  }

  static clearAll(): void {
    storage.clearAll();
  }

  static contains(key: string): boolean {
    return storage.contains(key);
  }
}
