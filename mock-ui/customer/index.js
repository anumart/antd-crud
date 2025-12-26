import React, { useState } from 'react';
import {
  Table,
  Button,
  Input,
  Space,
  Typography,
  Card,
  Row,
  Col,
  Tag,
  Tooltip
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined
} from '@ant-design/icons';
import CustomerModal from './CustomerModal';

const { Title } = Typography;

const mockData = [
  {
    key: '1',
    name: 'Alex Johnson',
    email: 'alex.j@example.com',
    mobile: '+1 555 123 4567',
    type: 'National ID',
    idNo: 'A123456789'
  },
  {
    key: '2',
    name: 'Maria Rodriguez',
    email: 'm.rodriguez@email.co',
    mobile: '+44 7911 123456',
    type: 'Passport',
    idNo: 'P987654321'
  },
  {
    key: '3',
    name: 'David Chen',
    email: 'david.chen@techmail.io',
    mobile: '+86 138 0000 0000',
    type: "Driver's License",
    idNo: 'DL11223344'
  },
  {
    key: '4',
    name: 'Sarah Kim',
    email: 'sarah.kim@web.net',
    mobile: '+82 10 1234 5678',
    type: 'National ID',
    idNo: 'K-9988776655'
  },
  {
    key: '5',
    name: 'James Wilson',
    email: 'jwilson@biz.com',
    mobile: '+61 400 123 456',
    type: 'Passport',
    idNo: 'A00112233'
  }
];

const CustomerPage = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <Typography.Text strong>{text}</Typography.Text>
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: 'Mobile No',
      dataIndex: 'mobile',
      key: 'mobile'
    },
    {
      title: 'Identity Type',
      dataIndex: 'type',
      key: 'type',
      render: (type) => (
        <Tag color={type === 'Passport' ? 'purple' : 'cyan'}>{type}</Tag>
      )
    },
    {
      title: 'Identity No',
      dataIndex: 'idNo',
      key: 'idNo'
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined style={{ color: '#764ba2' }} />}
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          <Tooltip title="View">
            <Button
              type="text"
              icon={<EyeOutlined style={{ color: '#764ba2' }} />}
            />
          </Tooltip>
          <Tooltip title="Delete">
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Tooltip>
        </Space>
      )
    }
  ];

  const handleAdd = () => {
    setEditingCustomer(null);
    setIsModalVisible(true);
  };

  const handleEdit = (record) => {
    // Map table record to form fields (simplified mapping for demo)
    setEditingCustomer({
      firstName: record.name.split(' ')[0],
      lastName: record.name.split(' ')[1],
      email: record.email,
      mobile: record.mobile,
      identityType: record.type === 'National ID' ? 'id_card' : 'passport', // simple mapping
      identityNo: record.idNo
    });
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingCustomer(null);
  };

  const handleSuccess = (values) => {
    console.log('Saved:', values);
    setIsModalVisible(false);
    setEditingCustomer(null);
  };

  return (
    <>
      <Title level={2} style={{ color: '#333', marginBottom: '24px' }}>
        Customer Management
      </Title>

      <Row
        justify="space-between"
        align="middle"
        style={{ marginBottom: '24px' }}
      >
        <Col xs={24} md={12}>
          <Input
            size="large"
            placeholder="Search by Name, Email, or Identity No"
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
            className="custom-field"
            style={{ width: '100%', maxWidth: '400px' }}
          />
        </Col>
        <Col xs={24} md={12} style={{ textAlign: 'right', marginTop: '16px' }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={handleAdd}
            style={{
              height: '48px',
              padding: '0 32px',
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              boxShadow: '0 4px 14px 0 rgba(118, 75, 162, 0.39)',
              borderRadius: '8px',
              fontWeight: 600
            }}
          >
            Add Customer
          </Button>
        </Col>
      </Row>

      <Card
        variant="borderless"
        style={{
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          overflow: 'hidden'
        }}
        styles={{ body: { padding: 0 } }}
      >
        <Table
          columns={columns}
          dataSource={mockData}
          pagination={{ pageSize: 5 }}
          className="modern-table"
        />
      </Card>

      <CustomerModal
        visible={isModalVisible}
        onCancel={handleCancel}
        onSuccess={handleSuccess}
        customerData={editingCustomer}
      />
    </>
  );
};

export default CustomerPage;
