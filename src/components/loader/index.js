import React from 'react';
import { useSelector } from 'react-redux';
import { Spin, Modal } from 'antd';

const LoaderModal = () => {
  const isLoading = useSelector((state) => state.LoaderReducer.isLoading);
  const contentStyle = {
    padding: 50,
    background: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 4
  };
  const content = <div style={contentStyle} />;
  return isLoading ? (
    <Modal
      className="loader-modal"
      centered
      open={isLoading}
      footer={null}
      closable={false}
    >
      <div className="loading d-flex justify-content-center align-items-center">
        <Spin size="large">{content}</Spin>
      </div>
    </Modal>
  ) : null;
};

export default LoaderModal;
