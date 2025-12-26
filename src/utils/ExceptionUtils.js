import DialogUtils from './DialogUtils';

import { httpStatusCode } from '@Constants/HttpStatusCode';
import { responseStatusCode } from '@Constants/AppConstants';
import { logoutTokenExpired } from '@Actions/AuthAction';

class ExceptionUtils {
  static handleException(title, error, onOkHandler = null) {
    return (dispatch) => {
      console.log(error);

      //Error request with axios.
      if (error.status) {
        switch (error.status) {
          case httpStatusCode.UNAUTHORIZED:
          case httpStatusCode.ACCESS_DENIED:
            dispatch(logoutTokenExpired());
            dispatch(DialogUtils.errorDialog(title, error.data));
            break;
          case httpStatusCode.BAD_REQUEST:
            dispatch(
              DialogUtils.errorDialog(
                error.data?.title ?? title,
                error.data?.message ?? null
              )
            );
            break;
          default:
            dispatch(
              DialogUtils.errorDialog(
                title ?? 'Error',
                // 'Error',
                error.data ?? error.message,
                onOkHandler
              )
            );
            break;
        }
      } else {
        // Client exception occurred.
        let message = error.message ? error.message : error;
        if (error.message === 'Failed to fetch') {
          message = 'Unable to connect to the server.';
        }

        dispatch(DialogUtils.errorDialog(`Error: ${title}`, message));
      }

      // //authen error
      // if (
      //   error.status === httpStatusCode.UNAUTHORIZED ||
      //   error.status === httpStatusCode.ACCESS_DENIED
      // ) {
      //   dispatch(logoutTokenExpired(error.message));
      //   return;
      // }

      // console.log(error.status);
      // //business error
      // if (error.status) {
      //   const responseCode = error.responseCode
      //     ? error.responseCode
      //     : error.data.responseCode;

      //   console.log(responseCode);
      //   console.log(responseStatusCode.SECURITY_MTM_INCOMPLETE);
      //   console.log(
      //     responseCode !== responseStatusCode.SECURITY_MTM_INCOMPLETE
      //   );
      //   if (responseCode === responseStatusCode.UNSUCCESS) {
      //     let message = error.responseMessage
      //       ? error.responseMessage
      //       : error.data.responseMessage;

      //     if ('Unsuccess' === message) {
      //       message = message + ', please contact system administrator.';
      //     }

      //     dispatch(
      //       DialogUtils.errorDialog(`Error: ${title}`, message, onOkHandler)
      //     );
      //   } else if (
      //     responseCode !== responseStatusCode.SUCCESS &&
      //     responseCode !== responseStatusCode.DATA_NOT_FOUND &&
      //     responseCode !== responseStatusCode.SECURITY_MTM_INCOMPLETE
      //   ) {
      //     let message = error.responseMessage
      //       ? error.responseMessage
      //       : error.data.responseMessage;

      //     dispatch(
      //       DialogUtils.errorDialog(`Error: ${title}`, message, onOkHandler)
      //     );
      //   } else if (
      //     responseCode === responseStatusCode.DATA_NOT_FOUND ||
      //     responseCode === responseStatusCode.SECURITY_MTM_INCOMPLETE
      //   ) {
      //     let message = error.responseMessage
      //       ? error.responseMessage
      //       : error.data.responseMessage;

      //     dispatch(
      //       DialogUtils.alertDialog(`Alert: ${title}`, message, onOkHandler)
      //     );
      //   }

      //   return;
      // }

      //communication error
      // {
      //   let message = error.message ? error.message : error;
      //   if (error.message === 'Failed to fetch') {
      //     message = 'Unable to connect to the server.';
      //   }

      //   dispatch(DialogUtils.errorDialog(`Error: ${title}`, message));
      //   return;
      // }
    };
  }

  static handleExceptionForUpload(error) {
    return (dispatch) => {
      console.log(error);

      //business error
      if (error.status) {
        const responseCode = error.responseCode
          ? error.responseCode
          : error.data.responseCode;

        if (
          responseCode !== responseStatusCode.SUCCESS &&
          responseCode !== responseStatusCode.DATA_NOT_FOUND &&
          responseCode !== responseStatusCode.SECURITY_MTM_INCOMPLETE
        ) {
          dispatch(
            DialogUtils.errorDialog(
              'Warning!!',
              'Can not delete file, due to BO have approved some transaction.Please reject transaction first and delete this file again.'
            )
          );
        }

        return;
      }
    };
  }
}

export default ExceptionUtils;
