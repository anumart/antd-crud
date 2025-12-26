import { ManageMenuActions } from '@Constants/ActionTypes';

const initialState = {
  searchResult: [],
  pagination: {},
  menuModel: {},
  criteria: {},
  constants: {}
};

export default function (state = initialState, action) {
  switch (action.type) {
    case ManageMenuActions.CLEAR_SEARCH_MENU:
      return {
        ...state,
        criteria: {},
        searchResult: [],
        pagination: {}
      };
    case ManageMenuActions.CLEAR_GET_MENU:
      return {
        ...state,
        menuModel: {}
      };
    case ManageMenuActions.SEARCH_MENU:
      return {
        ...state,
        searchResult: action.payload.list,
        pagination: action.payload.pagination,
        criteria: action.payload.criteria
      };
    case ManageMenuActions.GET_MENU:
      return {
        ...state,
        menuModel: action.payload
      };
    case ManageMenuActions.ADD_MENU:
      return {
        ...state,
        menuModel: action.payload
      };
    case ManageMenuActions.EDIT_MENU:
      return {
        ...state,
        menuModel: action.payload
      };
    case ManageMenuActions.CHANGE_EDIT_PAGE:
      return {
        ...state
      };
    case ManageMenuActions.INITIAL:
      return {
        ...initialState,
        constants: action.payload.constants.constants
      };
    default:
      return state;
  }
}
