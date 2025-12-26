import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';
import { reduxActions } from '@Constants/ActionTypes';
import AuthReducer from './AuthReducer';
import DialogReducer from './DialogReducer';
import LoaderReducer from './LoaderReducer';
import ManageUserReducer from './ManageUserReducer';
import ManageMainMenuReducer from './ManageMainMenuReducer';
import ManageMenuReducer from './ManageMenuReducer';

export default (state, action, history) => {
  if (action.type === reduxActions.RESET_STORE) {
    state = undefined;
  }
  return allReducer(history)(state, action);
};

const allReducer = (history) =>
  combineReducers({
    router: connectRouter(history),
    AuthReducer,
    ManageUserReducer,
    ManageMainMenuReducer,
    DialogReducer,
    LoaderReducer,
    ManageMenuReducer
  });
