import { reduxActions } from '@Constants/ActionTypes';
import { CommonActions } from '@Constants/ActionTypes';

export const onChangePage = (locationPath) => async (dispatch) => {
  dispatch({
    type: reduxActions.PAGE_CHANGE,
    payload: {
      locationPath: locationPath
    }
  });

  return Promise.resolve();
};

export const setKeySidebar = (key) => async (dispatch) => {
  if (key) {
    dispatch({
      type: CommonActions.KEY_SIDEBAR,
      payload: {
        key: key,
        open: true
      }
    });
  } else {
    dispatch({
      type: CommonActions.KEY_SIDEBAR,
      payload: {
        key: key,
        open: false
      }
    });
  }
};
