import AsyncStorage from '@react-native-async-storage/async-storage';

// React/JavaScript equivalent of Flutter's HiveStorageManager
class StorageManager {
  // Storage keys (equivalent to your Flutter constants)
  static APP_URL = 'APP_URL';
  static APP_AUTHORITY = 'APP_AUTHORITY';
  static COMMUNICATION_PROTOCOL = 'COMMUNICATION_PROTOCOL';
  static APP_INFO = 'APP_INFO';
  static FILTER_DATA_INFORMATION = 'FILTER_DATA_INFORMATION';
  static RECENT_SEARCHES = 'RECENT_SEARCHES';
  static SELECTED_CITY_INFORMATION = 'SELECTED_CITY_INFORMATION';
  static USER_LOGIN_INFO_DATA = 'USER_LOGIN_INFO_DATA';
  static USER_CREDENTIALS = 'USER_CREDENTIALS';
  static CURRENCY_SWITCHER_ENABLED_STATUS = 'CURRENCY_SWITCHER_ENABLED_STATUS';
  static SELECTED_LANGUAGE = 'SELECTED_LANGUAGE';
  static PROPERTY_META_DATA = 'PROPERTY_META_DATA';

  // Basic storage operations (equivalent to Hive's put/get/delete)
  static async saveData(key, data) {
    try {
      const jsonData = typeof data === 'string' ? data : JSON.stringify(data);
      await AsyncStorage.setItem(key, jsonData);
      return true;
    } catch (error) {
      console.error('Error saving data:', error);
      return false;
    }
  }

  static async readData(key) {
    try {
      const data = await AsyncStorage.getItem(key);
      if (data !== null) {
        try {
          return JSON.parse(data);
        } catch {
          return data; // Return as string if JSON parsing fails
        }
      }
      return null;
    } catch (error) {
      console.error('Error reading data:', error);
      return null;
    }
  }

  static async deleteData(key) {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error deleting data:', error);
      return false;
    }
  }

  // URL storage methods
  static async storeUrl(url) {
    return await this.saveData(this.APP_URL, url);
  }

  static async readUrl() {
    return await this.readData(this.APP_URL);
  }

  static async deleteUrl() {
    return await this.deleteData(this.APP_URL);
  }

  // Recent searches methods
  static async storeRecentSearchesInfo(searchList) {
    return await this.saveData(this.RECENT_SEARCHES, searchList);
  }

  static async readRecentSearchesInfo() {
    return await this.readData(this.RECENT_SEARCHES) || [];
  }

  static async deleteRecentSearchesInfo() {
    return await this.deleteData(this.RECENT_SEARCHES);
  }

  // User authentication methods
  static async storeUserCredentials(userDataMap) {
    return await this.saveData(this.USER_CREDENTIALS, userDataMap);
  }

  static async readUserCredentials() {
    const result = await this.readData(this.USER_CREDENTIALS);
    if (result && typeof result === 'object') {
      const credentials = {};
      Object.keys(result).forEach(key => {
        credentials[key.toString()] = result[key].toString();
      });
      return credentials;
    }
    return {};
  }

  // User status methods
  static async isUserLoggedIn() {
    const loginData = await this.readData(this.USER_LOGIN_INFO_DATA);
    return !!(loginData && 
             loginData.token && 
             typeof loginData.token === 'string' && 
             loginData.token.length > 0);
  }

  static async getUserToken() {
    const loginData = await this.readData(this.USER_LOGIN_INFO_DATA);
    if (loginData && loginData.token && typeof loginData.token === 'string') {
      return loginData.token;
    }
    return '';
  }

  // Utility method to clear all data
  static async clearData() {
    try {
      const keys = [
        this.FILTER_DATA_INFORMATION,
        this.PROPERTY_META_DATA,
        this.RECENT_SEARCHES,
      ];
      
      await Promise.all(keys.map(key => this.deleteData(key)));
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  }

  // Get all stored keys (useful for debugging)
  static async getAllKeys() {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }
}

export default StorageManager;