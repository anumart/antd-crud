import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Modal, Button, Space } from 'antd';
import DialogUtils from '@Utils/DialogUtils';
import { dialogType } from '@Constants/AppConstants';
import { CheckCircleTwoTone } from '@ant-design/icons';

const SuccessDialog = () => {
  const isOpen = useSelector((state) => state.DialogReducer.isOpen);
  const type = useSelector((state) => state.DialogReducer.type);
  const option = useSelector((state) => state.DialogReducer.option);
  const dispatch = useDispatch();

  const onClose = () => {
    dispatch(DialogUtils.closeDialog());
    if (option.closedCallback) {
      option.closedCallback();
    }
  };

  const onOk = (e) => {
    onClose();

    if (option.onOk) {
      option.onOk(e);
    }
  };

  return (
    <Modal
      centered
      open={isOpen && dialogType.SUCCESS === type}
      closeIcon={null}
      maskClosable={false}
      closable={false}
      onCancel={onClose}
      className={'ant-modal-confirm ant-modal-confirm-success'}
      width={415}
      footer={[
        <Button
          key="submit"
          type="primary"
          style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
          onClick={onOk}
        >
          OK
        </Button>
      ]}
    >
      <div className="ant-modal-confirm-body-wrapper">
        {/* <div className="ant-modal-confirm-body"> */}
        <div className="ant-modal-confirm-body ant-modal-confirm-body-has-title">
          <CheckCircleTwoTone
            twoToneColor="#52c41a"
            style={{ fontSize: '20px' }}
          />
          <div className="ant-modal-confirm-paragraph">
            <span className="ant-modal-confirm-title">{option.title}</span>
            <div className="ant-modal-confirm-content">
              <Space direction="vertical" size={16} style={{ display: 'flex' }}>
                <div>
                  <span
                    dangerouslySetInnerHTML={{ __html: option.content }}
                  ></span>{' '}
                  <span
                    className="extrabold-text"
                    dangerouslySetInnerHTML={{
                      __html: option.contentForBoldText
                    }}
                  ></span>
                </div>
              </Space>
            </div>
          </div>
          {/* <span className="ant-success-title">{option.title}</span>
          <div className="ant-modal-confirm-content">
            <Space direction="vertical" size={16} style={{ display: 'flex' }}>
              <div>
                <span
                  dangerouslySetInnerHTML={{ __html: option.content }}
                ></span>{' '}
                <span
                  className="extrabold-text"
                  dangerouslySetInnerHTML={{
                    __html: option.contentForBoldText
                  }}
                ></span>
              </div>
            </Space>
          </div> */}
        </div>
      </div>
    </Modal>
  );
};

export default SuccessDialog;
