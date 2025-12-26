import React, { useEffect } from 'react';
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  Row,
  Col,
  Typography,
  Space
} from 'antd';
import {
  SaveOutlined,
  ReloadOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  IdcardOutlined,
  EnvironmentOutlined
} from '@ant-design/icons';

const { Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const CustomerModal = ({ visible, onCancel, onSuccess, customerData }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (customerData) {
        form.setFieldsValue(customerData);
      } else {
        form.resetFields();
      }
    }
  }, [visible, customerData, form]);

  const onFinish = (values) => {
    console.log('Received values of form: ', values);
    onSuccess(values);
  };

  return (
    <Modal
      title={
        <Title level={3} style={{ margin: 0, color: '#333' }}>
          {customerData ? 'Edit Customer' : 'Add New Customer'}
        </Title>
      }
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={800}
      centered
      maskClosable={false}
    >
      <Form
        form={form}
        name="customer_form"
        onFinish={onFinish}
        layout="vertical"
        size="large"
        style={{ marginTop: '24px' }}
      >
        {/* Personal Information */}
        <Title level={5} style={{ marginBottom: '16px', color: '#764ba2' }}>
          Personal Information
        </Title>
        <Row gutter={24}>
          <Col xs={24} sm={4}>
            <Form.Item
              name="title"
              label="Title"
              rules={[{ required: true, message: 'Please select title!' }]}
            >
              <Select placeholder="Select" className="custom-field">
                <Option value="mr">Mr.</Option>
                <Option value="mrs">Mrs.</Option>
                <Option value="ms">Ms.</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={10}>
            <Form.Item
              name="firstName"
              label="First Name"
              rules={[{ required: true, message: 'Please input first name!' }]}
            >
              <Input
                prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
                placeholder="First Name"
                className="custom-field"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={10}>
            <Form.Item
              name="lastName"
              label="Last Name"
              rules={[{ required: true, message: 'Please input last name!' }]}
            >
              <Input
                prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
                placeholder="Last Name"
                className="custom-field"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { type: 'email', message: 'The input is not valid E-mail!' },
                { required: true, message: 'Please input email!' }
              ]}
            >
              <Input
                prefix={<MailOutlined style={{ color: '#bfbfbf' }} />}
                placeholder="example@email.com"
                className="custom-field"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name="mobile"
              label="Mobile"
              rules={[
                { required: true, message: 'Please input mobile number!' }
              ]}
            >
              <Input
                prefix={<PhoneOutlined style={{ color: '#bfbfbf' }} />}
                placeholder="08x-xxx-xxxx"
                className="custom-field"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24} sm={8}>
            <Form.Item
              name="identityType"
              label="Identity Type"
              rules={[{ required: true, message: 'Please select type!' }]}
            >
              <Select placeholder="Select Type" className="custom-field">
                <Option value="id_card">National ID</Option>
                <Option value="passport">Passport</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={16}>
            <Form.Item
              name="identityNo"
              label="Identity No"
              rules={[
                { required: true, message: 'Please input identity number!' }
              ]}
            >
              <Input
                prefix={<IdcardOutlined style={{ color: '#bfbfbf' }} />}
                placeholder="Identity Number"
                className="custom-field"
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Address Information */}
        <Title level={5} style={{ margin: '24px 0 16px', color: '#764ba2' }}>
          Address Information
        </Title>

        <Form.Item
          name="address"
          label="Address"
          rules={[{ required: true, message: 'Please input address!' }]}
        >
          <TextArea
            rows={4}
            placeholder="House No, Building, Street..."
            className="custom-field"
          />
        </Form.Item>

        <Row gutter={24}>
          <Col xs={24} sm={12} lg={6}>
            <Form.Item
              name="province"
              label="Province"
              rules={[{ required: true, message: 'Select Province' }]}
            >
              <Select placeholder="Province" className="custom-field">
                <Option value="bkk">Bangkok</Option>
                <Option value="chiangmai">Chiang Mai</Option>
                <Option value="phuket">Phuket</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Form.Item
              name="district"
              label="District"
              rules={[{ required: true, message: 'Select District' }]}
            >
              <Select placeholder="District" className="custom-field">
                <Option value="district1">District 1</Option>
                <Option value="district2">District 2</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Form.Item
              name="subDistrict"
              label="Sub District"
              rules={[{ required: true, message: 'Select Sub District' }]}
            >
              <Select placeholder="Sub District" className="custom-field">
                <Option value="sub1">Sub District 1</Option>
                <Option value="sub2">Sub District 2</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Form.Item
              name="postCode"
              label="Post Code"
              rules={[{ required: true, message: 'Post Code required' }]}
            >
              <Input
                prefix={<EnvironmentOutlined style={{ color: '#bfbfbf' }} />}
                placeholder="10xxx"
                className="custom-field"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row justify="end" style={{ marginTop: '24px' }}>
          <Space size="middle">
            <Button
              icon={<ReloadOutlined />}
              onClick={() => form.resetFields()}
              style={{ height: '48px', borderRadius: '8px' }}
            >
              Reset
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              icon={<SaveOutlined />}
              style={{
                height: '48px',
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                fontSize: '16px',
                fontWeight: 600,
                boxShadow: '0 4px 14px 0 rgba(118, 75, 162, 0.39)'
              }}
            >
              Save Customer
            </Button>
          </Space>
        </Row>
      </Form>
    </Modal>
  );
};

export default CustomerModal;
