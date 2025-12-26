import axios from 'axios';
import LocalStorageUtils from './LocalStorageUtils';
import DateTimeUtils from './DateTimeUtils';
// import NumberUtils from './NumberUtils';
import { apiAuthEndpoint } from '@Configs/AppConfig';
import { httpStatusCode } from '@Constants/HttpStatusCode';
import { formatDateTime } from '@Constants/DateTimeFormat';

const authHeader = () => {
  const token = LocalStorageUtils.getToken();
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    'Access-Control-Allow-Origin': '*'
  };
  if (token) {
    headers.Authorization = 'Bearer ' + token;
  }
  return headers;
};

const simpleAuthHeader = () => {
  const token = LocalStorageUtils.getToken();
  const headers = {
    Authorization: 'Bearer ' + token
  };
  return headers;
};

const post = async (url, data, ignoreRefreshToken = false) => {
  if (!ignoreRefreshToken) {
    await checkTimeout();
  }
  const response = await axios
    .post(url, data ? JSON.stringify(data) : {}, {
      headers: authHeader()
    })
    .catch((err) => {
      // return err.response
      //   ? Promise.reject({
      //       status: err.response.status,
      //       data: !err.response.data
      //         ? err.response.statusText
      //         : err.response.data
      //     })
      //   : Promise.reject({
      //       status: httpStatusCode.UNABLE_CONNECT,
      //       data: 'Unable to connect to the server.'
      //     }); //Case: Error: Network Error

      return catchInterceptor(err);
    });
  return Promise.resolve(response);
};

const catchInterceptor = (err) => {
  console.log('catchInterceptor->err', err);
  if (err.status === httpStatusCode.BAD_REQUEST)
    return Promise.reject({
      status: err.status,
      data: err.response?.data ?? err.message
    });

  if (err.status === httpStatusCode.NOT_FOUND)
    return Promise.reject({
      status: err.status,
      data: err.message
    });

  // if (err.status === httpStatusCode.UNAUTHORIZED)
  //   return Promise.reject({
  //     status: httpStatusCode.UNAUTHORIZED,
  //     errorCode: 'UNAUTHORIZED',
  //     data: err.message ?? 'Your authentication has expired'
  //   });

  /*{
    "error": "Unauthorized",
    "message": "Invalid username or password",
    "status": 401
} */

  return err.response
    ? Promise.reject({
        status: err.response.status,
        data: err.response.data?.message
          ? err.response.data.message
          : err.response.statusText
      })
    : // ? Promise.reject({
      //     status: err.response.status,
      //     data: !err.message
      //       ? !err.response.data
      //         ? err.response.statusText
      //         : err.response.data
      //       : err.message
      //   })
      Promise.reject({
        status: httpStatusCode.UNABLE_CONNECT,
        data: 'Unable to connect to the server.'
      }); //Case: Error: Network Error
};

const checkTimeout = async () => {
  const refreshToken = LocalStorageUtils.getRefreshToken();
  const timeout = LocalStorageUtils.getTokenTimeout();
  if (!timeout || !refreshToken) {
    return Promise.reject({
      status: httpStatusCode.UNAUTHORIZED,
      errorCode: 'UNAUTHORIZED',
      data: 'Your authentication has expired'
    });
  }

  const currentTime = Date.now();
  // const expireTime = NumberUtils.parseStringToNumber(timeout);
  const expired = currentTime > timeout;

  // console.log(
  //   `expired flag : ${expired} currentTime : ${currentTime} expireTime : ${expireTime} `
  // );

  if (expired) {
    const response = await axios.post(
      `${apiAuthEndpoint}/auth/refresh-token`,
      { refreshToken: refreshToken },
      {
        headers: authHeader()
      }
    );

    if (response.data.jwtToken) {
      LocalStorageUtils.setToken(response.data.jwtToken);
      const timeoutToken = DateTimeUtils.parseStringToDate(
        response.data.jwtTokenExpires,
        formatDateTime.FULLDATETIME
      );
      LocalStorageUtils.setTokenTimeout(timeoutToken.getTime());

      return Promise.resolve(response.data);
    } else {
      console.log('err.refresh-token:', response);
      return Promise.reject({
        status: httpStatusCode.UNAUTHORIZED,
        errorCode: 'UNAUTHORIZED',
        data: 'Your authentication has expired'
      });
    }
  }

  return Promise.resolve();
};

//NOT in normal case
const get = async (url, data, ignoreRefreshToken = false) => {
  if (!ignoreRefreshToken) {
    await checkTimeout();
  }

  const config = {
    method: 'get',
    url: url,
    headers: authHeader(),
    data: data ? JSON.stringify(data) : {}
  };
  return await axios(config)
    .then((res) => res.data)
    .catch((err) => err);
};
const put = async (url, data, ignoreRefreshToken = false) => {
  if (!ignoreRefreshToken) {
    await checkTimeout();
  }

  const config = {
    method: 'put',
    url: url,
    headers: authHeader(),
    data: data ? JSON.stringify(data) : {}
  };
  return await axios(config)
    .then((res) => res.data)
    .catch((err) => err);
};
const del = async (url, data, ignoreRefreshToken = false) => {
  if (!ignoreRefreshToken) {
    await checkTimeout();
  }

  const config = {
    method: 'delete',
    url: url,
    headers: authHeader(),
    data: data ? JSON.stringify(data) : {}
  };
  return await axios(config)
    .then((res) => res.data)
    .catch((err) => err);
};

const download = async (url, data, ignoreRefreshToken = false) => {
  if (!ignoreRefreshToken) {
    await checkTimeout();
  }

  const response = await axios.post(url, data ? JSON.stringify(data) : {}, {
    responseType: 'arraybuffer',
    headers: authHeader()
  });
  return response;
};

// const refreshToken = async () => {
//   const refreshToken = LocalStorageUtils.getRefreshToken();
//   if (!refreshToken) {
//     return Promise.reject({
//       status: httpStatusCode.UNAUTHORIZED,
//       errorCode: 'UNAUTHORIZED',
//       data: 'Your authentication has expired'
//     });
//   }
//   const response = await axios.post(
//     `${apiAuthEndpoint}/auth/refresh-token`,
//     { refreshToken: refreshToken },
//     {
//       headers: authHeader()
//     },
//     false
//   );

//   if (response.data.jwtToken) {
//     LocalStorageUtils.setToken(response.data.jwtToken);
//     const timeoutToken = Date.parse(response.data.jwtTokenExpires);
//     LocalStorageUtils.setTokenTimeout(timeoutToken);

//     Promise.resolve();
//   } else {
//     Promise.reject({
//       status: httpStatusCode.UNAUTHORIZED,
//       errorCode: 'UNAUTHORIZED',
//       data: 'Unauthorized'
//     });
//   }
// };

export default {
  get,
  post,
  put,
  del,
  simpleAuthHeader,
  download
  // refreshToken
};
