import { ManageMainMenuActions } from '@Constants/ActionTypes';

const initialState = {
  searchResult: [],
  mainMenuModel: {},
  constants: {}
};
export default function (state = initialState, action) {
  switch (action.type) {
    case ManageMainMenuActions.CLEAR_SEARCH:
      return {
        ...state
      };
    case ManageMainMenuActions.CLEAR_GET:
      return {
        ...state,
        mainMenuModel: {}
      };
    case ManageMainMenuActions.SEARCH:
      return {
        ...state,
        searchResult: action.payload.list
      };
    case ManageMainMenuActions.SORT:
      return {
        ...state,
        searchResult: action.payload.list
      };
    case ManageMainMenuActions.GET:
      return {
        ...state,
        mainMenuModel: action.payload
      };
    case ManageMainMenuActions.ADD:
      return {
        ...state,
        searchResult: action.payload.list
      };
    case ManageMainMenuActions.EDIT:
      return {
        ...state,
        searchResult: action.payload.list
      };
    case ManageMainMenuActions.INITIAL:
      return {
        ...initialState
      };
    default:
      return state;
  }
}
