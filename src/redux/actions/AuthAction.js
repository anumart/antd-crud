import { AuthActions, reduxActions } from '@Constants/ActionTypes';
import { responseStatusCode } from '@Constants/AppConstants';
import { httpStatusCode } from '@Constants/HttpStatusCode';
// import { jwtStorageKey } from '@Constants/SessionStorageKey';
import authService from '@Services/AuthService';
// import DialogUtils from '@Utils/DialogUtils';
import LocalStorageUtils from '@Utils/LocalStorageUtils';
// import DateTimeUtils from '@Utils/DateTimeUtils';
// import { formatDateTime } from '@Constants/DateTimeFormat';

export const login = (username, password) => async (dispatch) => {
  // console.log('AuthenAction->start');
  return await authService.login(username, password).then((data) => {
    // console.log('AuthenAction->then', data);

    if (data.responseCode === responseStatusCode.SUCCESS) {
      if (data.jwtToken) {
        const timeoutToken = Date.parse(data.jwtTokenExpires);

        if (data.menus) {
          // console.log('login true => ');
          dispatch({
            type: AuthActions.LOGIN_SUCCESS,
            // payload: {
            //   user: data.userDetail,
            //   menus: data.menus
            // }
            payload: { ...data }
          });
          LocalStorageUtils.setToken(data.jwtToken);
          LocalStorageUtils.setRefreshToken(data.refreshToken);
          LocalStorageUtils.setTokenTimeout(timeoutToken);

          return Promise.resolve(data);
        } else {
          const errObj = {
            // eslint-disable-next-line no-undef
            status: httpStatusCode.UNAUTHORIZED,
            data: 'None privilege for your user account , please contact administrator.'
          };

          authService.logout();

          return Promise.reject(errObj);
        }
      } else {
        dispatch({
          type: AuthActions.LOGIN_FAIL
        });
        return Promise.reject(data);
      }
    } else {
      dispatch({
        type: AuthActions.LOGIN_FAIL
      });
      return Promise.reject(data);
    }
  });
};

export const logout = () => async (dispatch) => {
  authService.logout();

  LocalStorageUtils.setToken(null);
  LocalStorageUtils.setRefreshToken(null);
  LocalStorageUtils.setTokenTimeout(null);
  // sessionStorage.removeItem(jwtStorageKey.OPEN_KEYS);
  // sessionStorage.removeItem(jwtStorageKey.SELECTED_KEYS);

  dispatch({ type: reduxActions.RESET_STORE });
  dispatch({
    type: AuthActions.LOGOUT_SUCCESS
  });
};

export function logoutTokenExpired() {
  return (dispatch) => {
    LocalStorageUtils.setToken(null);
    LocalStorageUtils.setRefreshToken(null);
    LocalStorageUtils.setTokenTimeout(null);
    // sessionStorage.removeItem(jwtStorageKey.OPEN_KEYS);
    // sessionStorage.removeItem(jwtStorageKey.SELECTED_KEYS);

    dispatch({ type: reduxActions.RESET_STORE });
    // dispatch(DialogUtils.errorDialog('Unauthorized', err));
  };
}

export const refreshToken = () => async () => {
  // authService.logout();
  const refreshToken = LocalStorageUtils.getRefreshToken();
  return await authService
    .refreshToken(refreshToken)
    .then((res) => {
      if (res.status === httpStatusCode.SUCCESS) {
        if (res.data.jwtToken) {
          console.log('token after:', res.data);

          LocalStorageUtils.setToken(res.data.jwtToken);
          LocalStorageUtils.setRefreshToken(res.data.refreshToken);
          const timeoutToken = Date.parse(res.data.jwtTokenExpires);

          LocalStorageUtils.setTokenTimeout(timeoutToken);
        }
        return Promise.resolve();
      }
    })
    .catch((error) => {
      return Promise.reject(error);
    });
};
