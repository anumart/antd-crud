import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Row, Col, notification, message } from 'antd';
import {
  initial,
  searchMenu,
  editMenu,
  addMenu
} from '@Actions/ManageMenuAction';
import SearchCriteria from './containers/search-criteria';
import SearchTable from './containers/search-table';
import ModalForm from './containers/modal-form';
import LoaderUtils from '@Utils/LoaderUtils';
import ExceptionUtils from '@Utils/ExceptionUtils';

const initialCriteria = {
  mainMenuId: null,
  wordSearch: null,
  active: null
};
const initData = {
  menuId: null,
  mainMenuId: null,
  mainMenuLabel: null,
  label: null,
  icon: null,
  url: null,
  active: true,
  orderNo: null
};

const ManageMenu = () => {
  const [criteria, setCriteria] = useState(initialCriteria);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(initData);
  const dispatch = useDispatch();

  const onCancel = async () => {
    setIsModalOpen(false);
  };
  const onSave = async (values) => {
    console.log('Received values of form: ', values);
    try {
      dispatch(LoaderUtils.start());
      dispatch(values.id ? editMenu(values) : addMenu(values))
        .then(() => {
          notification.success({
            message: 'Success',
            description: 'The data has been saved.'
          });
          dispatch(searchMenu(criteria)).catch((err) => {
            dispatch(ExceptionUtils.handleException('Search Data', err));
          });

          setIsModalOpen(false);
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

  useEffect(async () => {
    await dispatch(LoaderUtils.start());
    await dispatch(initial())
      .then(async () => {
        await dispatch(searchMenu(initialCriteria))
          .catch((err) => {
            dispatch(ExceptionUtils.handleException('Search Data', err));
          })
          .finally(() => {
            dispatch(LoaderUtils.stop());
          });
      })
      .catch((err) => {
        dispatch(ExceptionUtils.handleException('Load Constant', err));
        dispatch(LoaderUtils.stop());
      });
  }, []);

  console.log('criteria', criteria);

  return (
    <>
      <Row gutter={[8, 48]} style={{ marginBottom: '30px' }}>
        <Col span={24}>
          <span className="ant-page-header-heading-title">Manage Menu</span>
        </Col>
      </Row>
      <Row gutter={[8, 48]} style={{ marginBottom: '30px' }}>
        <Col span={24}>
          <div className="container">
            <SearchCriteria
              criteria={criteria}
              handleCriteria={(condition) => {
                setCriteria(condition);
              }}
              initialCriteria={initialCriteria}
            ></SearchCriteria>
          </div>
        </Col>
      </Row>
      <Row gutter={[8, 48]}>
        <Col span={24}>
          <div className="container">
            <SearchTable
              handleOpenModalForm={(rowData) => {
                setIsModalOpen(true);
                setFormData(rowData);
              }}
              initData={initData}
            ></SearchTable>
          </div>
        </Col>
      </Row>
      <ModalForm
        visible={isModalOpen}
        onCancel={onCancel}
        onSave={onSave}
        data={formData}
      ></ModalForm>
    </>
  );
};
export default ManageMenu;
