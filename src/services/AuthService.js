import { apiAuthEndpoint } from '@Configs/AppConfig';
import HttpUtils from '@Utils/HttpUtils';
// import FetchUtils from '@Utils/FetchUtils';

const login = async (username, password) => {
  console.log(`${apiAuthEndpoint}/auth/login`);
  return await HttpUtils.post(
    `${apiAuthEndpoint}/auth/login`,
    {
      username: username,
      password: password
    },
    true
  ).then((response) => {
    return response.data;
  });
};

const logout = async () => {
  return await HttpUtils.post(`${apiAuthEndpoint}/auth/logout`, {}, true);
};
const refreshToken = async (token) => {
  return await HttpUtils.post(
    `${apiAuthEndpoint}/auth/refresh-token`,
    { refreshToken: token },
    true
  );
};

export default {
  login,
  logout,
  refreshToken
};
