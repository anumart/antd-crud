import React from 'react';
import { useSelector } from 'react-redux';

import { dialogType } from '@Constants/AppConstants';

import ConfirmDialog from './ConfirmDialog';
import InfoDialog from './InfoDialog';
import ErrorDialog from './ErrorDialog';
import AlertDialog from './AlertDialog';
import SuccessDialog from './SuccessDialog';
import WarningDialog from './WarningDialog';

const Dialog = () => {
  const type = useSelector((state) => state.DialogReducer.type);

  const renderDialog = () => {
    switch (type) {
      case dialogType.ERROR:
        return <ErrorDialog />;
      case dialogType.CONFIRM:
        return <ConfirmDialog />;
      case dialogType.INFO:
        return <InfoDialog />;
      case dialogType.ALERT:
        return <AlertDialog />;
      case dialogType.SUCCESS:
        return <SuccessDialog />;
      case dialogType.WARNING:
        return <WarningDialog />;
      default:
        return null;
    }
  };

  return renderDialog();
};

export default Dialog;
