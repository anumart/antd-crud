export const reduxActions = {
  RESET_STORE: 'RESET_STORE',
  PAGE_CHANGE: 'RESET_PAGE_CHANGE'
};

export const AuthActions = {
  LOGIN_REQUEST: 'AUTH_REQUEST',
  LOGIN_SUCCESS: 'AUTH_SUCCESS',
  LOGIN_FAIL: 'AUTH_FAIL',
  LOGOUT_REQUEST: 'AUTH_LOGOUT_REQUEST',
  LOGOUT_SUCCESS: 'AUTH_LOGOUT_SUCCESS',
  LOGOUT_FAIL: 'AUTH_LOGOUT_FAIL'
};

export const LoaderActions = {
  START: 'common/LOADER_START',
  STOP: 'common/LOADER_STOP'
};

export const DialogActions = {
  OPEN: 'common/DIALOG_OPEN',
  CLOSE: 'common/DIALOG_CLOSE',
  OK: 'common/DIALOG_OK',
  CANCEL: 'common/DIALOG_CANCEL',
  CONFIRM: 'common/DIALOG_CONFIRM',
  ON_OPEN: 'common/DIALOG_ON_OPEN',
  ON_CLOSE: 'common/DIALOG_ON_CLOSE'
};

export const ManageUserActions = {
  INITIAL: 'mangeUser/INITIAL',
  INITIAL_NONE_CONSTANTS: 'mangeUser/INITIAL_NONE_CONSTANTS',
  SEARCH_USER: 'mangeUser/SEARCH_USER',
  CLEAR_SEARCH_USER: 'mangeUser/CLEAR_SEARCH_USER',
  CLEAR_GET_USER: 'mangeUser/CLEAR_GET_USER',
  GET_USER: 'mangeUser/GET_USER',
  ADD_USER: 'mangeUser/ADD_USER',
  EDIT_USER: 'mangeUser/EDIT_USER'
};

export const ManageMainMenuActions = {
  INITIAL: 'mangeMainMenu/INITIAL',
  SEARCH: 'mangeMainMenu/SEARCH',
  CLEAR_SEARCH: 'mangeMainMenu/CLEAR_SEARCH',
  CLEAR_GET: 'mangeMainMenu/CLEAR_GET',
  GET: 'mangeMainMenu/GET',
  ADD: 'mangeMainMenu/ADD',
  EDIT: 'mangeMainMenu/EDIT',
  SORT: 'mangeMainMenu/SORT',
  DELETE: 'mangeMainMenu/DELETE'
};

export const ManageMenuActions = {
  INITIAL: 'mangeMenu/INITIAL',
  SEARCH_MENU: 'mangeMenu/SEARCH_MENU',
  CLEAR_SEARCH_MENU: 'mangeMenu/CLEAR_SEARCH_MENU',
  CLEAR_GET_MENU: 'mangeMenu/CLEAR_GET_MENU',
  GET_MENU: 'mangeMenu/GET_MENU',
  ADD_MENU: 'mangeMenu/ADD_MENU',
  EDIT_MENU: 'mangeMenu/EDIT_MENU'
};

export const DashBoardActions = {
  SEARCH_DASH_BOARD: 'DashBoard/SEARCH_DASH_BOARD'
};

export const CommonActions = {
  KEY_SIDEBAR: 'common/KEY_SIDEBAR'
};
