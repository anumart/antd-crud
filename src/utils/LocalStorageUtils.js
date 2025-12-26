import base64 from 'base-64';
import { jwtStorageKey } from '@Constants/SessionStorageKey';
// import DateTimeUtils from './DateTimeUtils';
import NumberUtils from './NumberUtils';

const PUBLIC_DATA_PREFIX = 'public-data';

class LocalStorageUtils {
  static getToken() {
    try {
      let accesstoken = sessionStorage.getItem(jwtStorageKey.ACCESS_TOKEN);
      if (!accesstoken) {
        accesstoken = null;
      } else {
        accesstoken = base64.decode(accesstoken);
      }

      return accesstoken;
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static setToken(accesstoken) {
    try {
      if (accesstoken) {
        accesstoken = base64.encode(accesstoken);
        sessionStorage.setItem(jwtStorageKey.ACCESS_TOKEN, accesstoken);
      } else {
        sessionStorage.removeItem(jwtStorageKey.ACCESS_TOKEN);
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static removeToken() {
    try {
      let accesstoken = sessionStorage.getItem(jwtStorageKey.ACCESS_TOKEN);
      if (accesstoken) {
        sessionStorage.removeItem(jwtStorageKey.ACCESS_TOKEN);
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static getRefreshToken() {
    try {
      let refreshToken = sessionStorage.getItem(jwtStorageKey.REFRESH_TOKEN);
      if (!refreshToken) {
        refreshToken = null;
      } else {
        refreshToken = base64.decode(refreshToken);
      }

      return refreshToken;
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static setRefreshToken(refreshToken) {
    try {
      if (refreshToken) {
        refreshToken = base64.encode(refreshToken);
        sessionStorage.setItem(jwtStorageKey.REFRESH_TOKEN, refreshToken);
      } else {
        sessionStorage.removeItem(jwtStorageKey.REFRESH_TOKEN);
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static removeRefreshToken() {
    try {
      let refreshToken = sessionStorage.getItem(jwtStorageKey.REFRESH_TOKEN);
      if (refreshToken) {
        sessionStorage.removeItem(jwtStorageKey.REFRESH_TOKEN);
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static getTokenTimeout() {
    try {
      let accessTokenTimeout = sessionStorage.getItem(
        jwtStorageKey.ACCESS_TOKEN_TIMEOUT
      );
      if (!accessTokenTimeout) {
        accessTokenTimeout = null;
      } else {
        accessTokenTimeout = base64.decode(accessTokenTimeout);
      }

      return NumberUtils.parseStringToNumber(accessTokenTimeout);
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static setTokenTimeout(accessTokenTimeout) {
    try {
      if (accessTokenTimeout) {
        // const newDateTime = NumberUtils.add(
        //   DateTimeUtils.getCurrentDateTime().getTime(),
        //   accessTokenTimeout
        // );
        accessTokenTimeout = base64.encode(accessTokenTimeout);
        sessionStorage.setItem(
          jwtStorageKey.ACCESS_TOKEN_TIMEOUT,
          accessTokenTimeout
        );
      } else {
        sessionStorage.removeItem(jwtStorageKey.ACCESS_TOKEN_TIMEOUT);
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static removeTokenTimeout() {
    try {
      let accessTokenTimeout = sessionStorage.getItem(
        jwtStorageKey.ACCESS_TOKEN_TIMEOUT
      );
      if (accessTokenTimeout) {
        sessionStorage.removeItem(jwtStorageKey.ACCESS_TOKEN_TIMEOUT);
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static getData(dataKey) {
    try {
      let dataVal = sessionStorage.getItem(PUBLIC_DATA_PREFIX + '/' + dataKey);

      if (dataVal) {
        return JSON.parse(dataVal);
      }
      return null;
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  static setData(dataKey, dataVal) {
    try {
      const k = PUBLIC_DATA_PREFIX + '/' + dataKey;
      if (!dataVal) {
        sessionStorage.removeItem(k);
      } else {
        const serialized = JSON.stringify(dataVal);

        sessionStorage.setItem(k, serialized);
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  }
}

export default LocalStorageUtils;
