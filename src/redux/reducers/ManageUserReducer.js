import { ManageUserActions } from '@Constants/ActionTypes';

const initialState = {
  searchResult: [],
  criteria: {},
  pagination: {},
  userModel: {},
  constants: {}
};

export default function (state = initialState, action) {
  switch (action.type) {
    case ManageUserActions.CLEAR_SEARCH_USER:
      return {
        ...state,
        criteria: {},
        searchResult: [],
        pagination: {}
      };
    case ManageUserActions.CLEAR_GET_USER:
      return {
        ...state,
        userModel: {}
      };
    case ManageUserActions.SEARCH_USER:
      return {
        ...state,
        criteria: action.payload.criteria,
        searchResult: action.payload.list,
        pagination: action.payload.pagination
      };
    case ManageUserActions.GET_USER:
      return {
        ...state,
        userModel: action.payload
      };
    case ManageUserActions.ADD_USER:
      return {
        ...state,
        userModel: action.payload
      };
    case ManageUserActions.EDIT_USER:
      return {
        ...state,
        userModel: action.payload
      };
    case ManageUserActions.CHANGE_EDIT_PAGE:
      return {
        ...state
      };
    case ManageUserActions.INITIAL:
      return {
        ...initialState,
        constants: action.payload.constants.constants
      };
    default:
      return state;
  }
}
