import React, { useEffect, useState } from 'react';
import { Row, Col, notification, message } from 'antd';
import { useDispatch } from 'react-redux';
import LoaderUtils from '@Utils/LoaderUtils';
import {
  initial,
  editMainMenu,
  addMainMenu,
  getAll
} from '@Actions/ManageMainMenuAction';
import ExceptionUtils from '@Utils/ExceptionUtils';
import ModalForm from './containers/modal-form';
import SearchTable from './containers/search-table';

const ManageMainMenu = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [data, setData] = useState({});

  const onSave = (bean) => {
    console.log('Received values of form: ', bean);
    try {
      dispatch(LoaderUtils.start());
      dispatch(bean.mainMenuId ? editMainMenu(bean, null) : addMainMenu(bean))
        .then(() => {
          notification.success({
            message: 'Success',
            description: 'The data has been saved.'
          });

          setIsModalOpen(false);
          // dispatch(initial());
        })
        .catch((err) => {
          dispatch(ExceptionUtils.handleException('Save Data', err));
        })
        .finally(() => {
          dispatch(LoaderUtils.stop());
        });
    } catch (e) {
      message.error(e);
    }
  };

  const onCancel = async () => {
    setIsModalOpen(false);
  };

  useEffect(async () => {
    await dispatch(LoaderUtils.start());
    await dispatch(initial())
      .then(async () => {
        await dispatch(getAll())
          .then(() => {
            dispatch(LoaderUtils.stop());
          })
          .catch((err) => {
            dispatch(ExceptionUtils.handleException('Get Data', err));
            dispatch(LoaderUtils.stop());
          });
      })
      .catch((err) => {
        dispatch(ExceptionUtils.handleException('Load Constant', err));
        dispatch(LoaderUtils.stop());
      });
  }, []);

  return (
    <>
      <Row gutter={[8, 48]} style={{ marginBottom: '30px' }}>
        <Col span={24}>
          <span className="ant-page-header-heading-title">
            Manage Main Menu
          </span>
        </Col>
      </Row>
      <Row gutter={[8, 48]}>
        <Col span={24}>
          <div className="container">
            <SearchTable
              handleOpenModalForm={(rowData) => {
                setIsModalOpen(true);
                setData(rowData);
              }}
            ></SearchTable>
          </div>
        </Col>
      </Row>
      <ModalForm
        data={data}
        visible={isModalOpen}
        onSave={onSave}
        onCancel={onCancel}
      ></ModalForm>
    </>
  );
};

export default ManageMainMenu;
