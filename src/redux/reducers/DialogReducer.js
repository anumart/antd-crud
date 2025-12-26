import { DialogActions } from '@Constants/ActionTypes';

const initialState = {
  isOpen: false,
  type: undefined,
  option: {
    title: '',
    content: '',
    onOk: undefined,
    onCancel: undefined,
    closedCallback: undefined
  }
};

const DialogReducer = (state = initialState, action) => {
  const payload = action.payload;

  switch (action.type) {
    case DialogActions.OPEN:
      return {
        ...state,
        isOpen: true,
        type: payload.type,
        option: payload.option
      };
    case DialogActions.CLOSE:
      return {
        ...initialState
      };

    default:
      return state;
  }
};

export default DialogReducer;
