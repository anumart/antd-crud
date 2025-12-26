import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import { Modal, Form, Input, Col, Select, Row, notification } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import LoaderUtils from '@Utils/LoaderUtils';
import ExceptionUtils from '@Utils/ExceptionUtils';
import { addUser, editUser, searchUser } from '@Actions/ManageUserAction';

const { Option } = Select;
const ModalForm = ({ isModalOpen, handleIsModalOpen, data, criteria }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const role = useSelector(
    (state) => state.ManageUserReducer?.constants?.role ?? null
  );

  const renderRole = () => {
    if (role) {
      return role.map((item) => {
        return (
          <Option key={item.value} value={item.value}>
            {item.label}
          </Option>
        );
      });
    }
  };

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        console.log(values);
        values.userId = data.userId;
        let payload = {
          ...values,
          roleType: role.find((el) => el.value === values.roleId)?.obj.roleType
        };
        console.log(payload);

        dispatch(LoaderUtils.start());
        setTimeout(async () => {
          await dispatch(payload.userId ? editUser(payload) : addUser(payload))
            .then(() => {
              notification.success({
                message: 'Completed',
                description: 'User has saved.'
              });

              handleIsModalOpen(false);
              doSearch();
            })
            .catch((err) => {
              dispatch(ExceptionUtils.handleException('Search Data', err));
              dispatch(LoaderUtils.stop());
            });
        }, 2000);
      })
      .catch((errorInfo) => {
        notification.error({
          message: 'Failed',
          description: errorInfo
        });
      });
  };

  const doSearch = async () => {
    try {
      await dispatch(searchUser(criteria))
        .catch((err) => {
          dispatch(ExceptionUtils.handleException('Search', err));
        })
        .finally(() => {
          dispatch(LoaderUtils.stop());
        });
    } catch (e) {
      notification.error({
        message: 'Failed',
        description: e
      });
    }
  };

  const handleCancel = () => {
    handleIsModalOpen(false);
  };

  useEffect(() => {
    if (isModalOpen) {
      form.resetFields();
      form.setFieldsValue(data);
    }
  }, [isModalOpen]);

  return (
    <>
      {/* {contextHolder} */}
      <Modal
        maskClosable={false}
        title="Form"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form
          layout="vertical"
          style={{
            maxWidth: 500,
            padding: '20px 10px 10px 10px'
          }}
          form={form}
          autoComplete="off"
        >
          <Row gutter={[32, 16]}>
            <Col span={12}>
              <Form.Item
                name="username"
                label="Username"
                rules={[
                  {
                    required: true
                  }
                ]}
              >
                <Input
                  placeholder="-- Please enter --"
                  disabled={!!data?.userId}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              {!data?.userId && (
                <Form.Item
                  name="password"
                  label="Password"
                  rules={[
                    {
                      required: true
                    }
                  ]}
                >
                  <Input
                    placeholder="-- Please enter --"
                    // disabled={!!data?.userId}
                  />
                </Form.Item>
              )}
            </Col>
          </Row>
          <Row gutter={[32, 16]}>
            <Col span={12}>
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[
                  {
                    required: true
                  }
                ]}
              >
                <Input placeholder="-- Please enter --" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[
                  {
                    required: true
                  }
                ]}
              >
                <Input placeholder="-- Please enter --" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={[32, 16]}>
            <Col span={12}>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  {
                    required: true
                  }
                ]}
              >
                <Input placeholder="-- Please enter --" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="role"
                label="Role"
                rules={[
                  {
                    required: true
                  }
                ]}
              >
                <Select
                  placeholder="-- Please select --"
                  //   onChange={onGenderChange}
                  allowClear
                >
                  {renderRole()}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}></Col>
          </Row>
        </Form>
      </Modal>
    </>
  );
};

ModalForm.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  handleIsModalOpen: PropTypes.func.isRequired,
  data: PropTypes.object,
  criteria: PropTypes.object
};
export default ModalForm;
