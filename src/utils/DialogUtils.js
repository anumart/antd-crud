import { DialogActions } from '@Constants/ActionTypes';
import { dialogType } from '@Constants/AppConstants';

class DialogUtils {
  static infoDialog(title, message, onOkHandler, closedCallback) {
    return (dispatch) => {
      dispatch({
        type: DialogActions.OPEN,
        payload: {
          type: dialogType.INFO,
          option: {
            title: title,
            content: message,
            onOk: onOkHandler,
            closedCallback: closedCallback
          }
        }
      });
    };
  }

  static warningDialog(title, message, onOkHandler, closedCallback) {
    return (dispatch) => {
      dispatch({
        type: DialogActions.OPEN,
        payload: {
          type: dialogType.WARNING,
          option: {
            title: title,
            content: message,
            onOk: onOkHandler,
            closedCallback: closedCallback
          }
        }
      });
    };
  }

  static errorDialog(title, message, onOkHandler, closedCallback) {
    return (dispatch) => {
      dispatch({
        type: DialogActions.OPEN,
        payload: {
          type: dialogType.ERROR,
          option: {
            title: title,
            content: message,
            onOk: onOkHandler,
            closedCallback: closedCallback
          }
        }
      });
    };
  }

  static successDialog(title, message, onOkHandler, closedCallback) {
    let dialogTitle = title;
    if (!dialogTitle) {
      dialogTitle = 'Success';
    }

    let dialogMsg = message;

    if (!dialogMsg || 'OK' === dialogMsg) {
      dialogMsg = 'Your transaction has been saved successfully!';
    }

    return (dispatch) => {
      dispatch({
        type: DialogActions.OPEN,
        payload: {
          type: dialogType.SUCCESS,
          option: {
            title: dialogTitle,
            content: dialogMsg,
            onOk: onOkHandler,
            closedCallback: closedCallback
          }
        }
      });
    };
  }

  static alertDialog(title, message, onOkHandler, closedCallback) {
    return (dispatch) => {
      dispatch({
        type: DialogActions.OPEN,
        payload: {
          type: dialogType.ALERT,
          option: {
            title: title,
            content: message,
            onOk: onOkHandler,
            closedCallback: closedCallback
          }
        }
      });
    };
  }

  static confirmDialog(
    title,
    message,
    onOkHandler,
    onCancelHandler,
    closedCallback
  ) {
    return (dispatch) => {
      dispatch({
        type: DialogActions.OPEN,
        payload: {
          type: dialogType.CONFIRM,
          option: {
            title: title,
            content: message,
            onOk: onOkHandler,
            onCancel: onCancelHandler,
            closedCallback: closedCallback
          }
        }
      });
    };
  }

  static closeDialog() {
    return (dispatch) => {
      dispatch({ type: DialogActions.CLOSE });
    };
  }
}

export default DialogUtils;
