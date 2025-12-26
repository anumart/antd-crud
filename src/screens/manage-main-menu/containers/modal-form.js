import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Modal, Form, Input, Switch, Select, Flex } from 'antd';
import { IconTypes } from '@Constants/IconTypes';

const ModalForm = ({ visible, onSave, onCancel, data }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue(data);
      setIsOpen(data.active);
      console.log('data', data);
    }
  }, [visible]);

  const [isOpen, setIsOpen] = useState(data.active);
  const toggler = () => setIsOpen(!isOpen);

  const onChangeActive = async (value) => {
    console.log('  onChangeActive -> ', value);
    form.setFieldsValue({
      active: value
    });
  };

  const getOptionIcon = () => {
    return Object.keys(IconTypes).map((key, i) => {
      return (
        <Select.Option key={'icon-' + i} label={key} value={key}>
          <Flex align="center" justify="space-between">
            {key}
            <span>{IconTypes[key]}</span>
          </Flex>
        </Select.Option>
      );
    });
  };

  return (
    <Modal
      forceRender
      keyboard={false}
      maskClosable={false}
      open={visible}
      title="Add/Edit Main Menu"
      okText="Save"
      cancelText="Cancel"
      onCancel={onCancel}
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            form.resetFields();
            onSave(values);
          })
          .catch((info) => {
            console.log('Validate Failed:', info);
          });
      }}
      width={400}
    >
      <Form
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 8 }}
        form={form}
        layout="horizontal"
        name="main-menu-form-modal"
        style={{ marginTop: 30 }}
      >
        <Form.Item name="mainMenuId" noStyle>
          <Input type="hidden" />
        </Form.Item>
        <Form.Item name="orderNo" noStyle>
          <Input type="hidden" />
        </Form.Item>
        {/* <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
          <Col xs={8} sm={8} md={8} lg={8} xl={8} xxl={8} key="col-1"> */}
        <Form.Item
          label="Menu Name"
          name="label"
          rules={[
            {
              required: true,
              message: 'This field is required!'
            }
          ]}
        >
          <Input
            placeholder="Enter menu name"
            autoComplete="off"
            maxLength={50}
          />
        </Form.Item>
        {/* </Col>
          <Col xs={8} sm={8} md={8} lg={8} xl={8} xxl={8} key="col-2"> */}
        <Form.Item
          label="Url"
          name="url"
          rules={[
            {
              required: false,
              message: 'This field is required!'
            }
          ]}
        >
          <Input
            placeholder="Enter menu name"
            autoComplete="off"
            maxLength={50}
          />
        </Form.Item>
        {/* </Col>
          <Col xs={8} sm={8} md={8} lg={8} xl={8} xxl={8} key="col-3"> */}
        <Form.Item
          label="Icon"
          name="icon"
          rules={[
            {
              required: true,
              message: 'This field is required!'
            }
          ]}
        >
          <Select
            showSearch
            style={{ width: '100%' }}
            placeholder="Search to Select"
            optionFilterProp="label"
            filterSort={(optionA, optionB) =>
              (optionA?.label ?? '')
                .toLowerCase()
                .localeCompare((optionB?.label ?? '').toLowerCase())
            }
          >
            {getOptionIcon()}
          </Select>
          {/* <Input
            placeholder="Enter icon name"
            autoComplete="off"
            maxLength={50}
          /> */}
        </Form.Item>
        {/* </Col>
          <Col xs={4} sm={4} md={4} lg={4} xl={4} xxl={4} key="col-4"> */}
        <Form.Item
          name="active"
          label="Status :"
          valuePropName="checked"
          labelAlign="right"
        >
          <Switch
            size="small"
            onClick={toggler}
            onChange={onChangeActive}
            checked={isOpen}
            style={{ marginRight: 10 }}
          />
          {/* <span>
                {isOpen ? (
                  <span className="green">Active</span>
                ) : (
                  <span className="grey">Inactive</span>
                )}
              </span> */}
        </Form.Item>
        {/* </Col>
        </Row> */}
      </Form>
    </Modal>
  );
};

ModalForm.propTypes = {
  visible: PropTypes.bool.isRequired,
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  data: PropTypes.object.isRequired
};

export default ModalForm;
