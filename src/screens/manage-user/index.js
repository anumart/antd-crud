import React, { useEffect, useState } from 'react';
import { Row, Col } from 'antd';
import { useDispatch } from 'react-redux';
import LoaderUtils from '@Utils/LoaderUtils';
import { initial, searchUser } from '@Actions/ManageUserAction';
import ExceptionUtils from '@Utils/ExceptionUtils';
import SearchTable from './containers/search-table';
import SearchCriteria from './containers/search-criteria';
import ModalForm from './containers/modal-form';

const initialCriteria = {
  role: null,
  wordSearch: null,
  active: null
};

const ManageUser = () => {
  const [criteria, setCriteria] = useState(initialCriteria);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(null);

  useEffect(async () => {
    await dispatch(LoaderUtils.start());
    await dispatch(initial())
      .then(async () => {
        await dispatch(searchUser(criteria))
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

  console.log('criteria:', criteria);

  return (
    <>
      <Row gutter={[8, 48]} style={{ marginBottom: '30px' }}>
        <Col span={24}>
          <span className="ant-page-header-heading-title">Manage User</span>
        </Col>
        {/* <Col span={24}>
          <Flex vertical={false}>
            <div
              style={{
                width: '50%',
                height: 54,
                alignItems: 'center',
                display: 'flex'
              }}
            >
              <span className="ant-page-header-heading-title">Manage User</span>
            </div>
            <div
              style={{
                width: '50%',
                height: 54,
                display: 'flex',
                flexDirection: 'row-reverse',
                alignItems: 'center'
              }}
            >
              <Button color="pink" variant="solid">
                Add
              </Button>
            </div>
          </Flex>
        </Col> */}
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
            ></SearchTable>
          </div>
        </Col>
      </Row>
      <ModalForm
        isModalOpen={isModalOpen}
        handleIsModalOpen={(value) => {
          setIsModalOpen(value);
        }}
        data={formData}
        criteria={criteria}
      ></ModalForm>
    </>
  );
};

export default ManageUser;
