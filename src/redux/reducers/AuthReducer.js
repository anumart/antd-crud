import { AuthActions } from '@Constants/ActionTypes';

const initialState = {
  userDetail: null,
  isLoggedIn: false,
  menus: []
  // refreshToken: null,
  // jwtTokenTimeout: null,
  // jwtToken: null
};

export default function (state = initialState, action) {
  const { type, payload } = action;
  switch (type) {
    case AuthActions.LOGIN_SUCCESS:
      return {
        ...state,
        isLoggedIn: true,
        userDetail: payload.userDetail,
        menus: payload.menus
        // refreshToken: payload.refreshToken,
        // jwtTokenTimeout: payload.jwtTokenTimeout,
        // jwtToken: payload.jwtToken
      };
    case AuthActions.LOGIN_REQUEST:
      return initialState;
    case AuthActions.LOGIN_FAIL:
      return initialState;
    case AuthActions.LOGOUT_SUCCESS:
      return initialState;
    default:
      return state;
  }
}
