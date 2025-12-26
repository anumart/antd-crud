import { LoaderActions } from '@Constants/ActionTypes';

class LoaderUtils {
  static start() {
    return (dispatch) => {
      dispatch({
        type: LoaderActions.START
      });
    };
  }

  static stop() {
    return (dispatch) => {
      dispatch({ type: LoaderActions.STOP });
    };
  }
}

export default LoaderUtils;
