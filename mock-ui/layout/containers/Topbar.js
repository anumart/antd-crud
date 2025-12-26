import React from 'react';
import {
  Layout,
  Button,
  Popover,
  Badge,
  Dropdown,
  Space,
  Avatar,
  Typography,
  List,
  Breadcrumb,
  Input
} from 'antd';
import {
  SearchOutlined,
  BellFilled,
  UserOutlined,
  NotificationOutlined,
  LogoutOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  SettingFilled
} from '@ant-design/icons';
import PropTypes from 'prop-types';

const { Header } = Layout;
const { Title, Text } = Typography;

const Topbar = ({ toggle, collapsed }) => {
  const notifications = [
    {
      title: 'New Order',
      description: 'You received a new order from James.',
      icon: <NotificationOutlined />
    },
    {
      title: 'Server Update',
      description: 'Server will be updated at 10:00 PM.',
      icon: <NotificationOutlined />
    },
    {
      title: 'New User',
      description: 'Welcome new user "Sarah".',
      icon: <NotificationOutlined />
    }
  ];

  const notificationContent = (
    <List
      itemLayout="horizontal"
      dataSource={notifications}
      renderItem={(item) => (
        <List.Item>
          <List.Item.Meta
            avatar={
              <Avatar icon={item.icon} style={{ backgroundColor: '#f0f0f0' }} />
            }
            title={item.title}
            description={item.description}
          />
        </List.Item>
      )}
      style={{ width: 300 }}
    />
  );

  const userMenuItems = [
    {
      key: '1',
      label: 'My Profile',
      icon: <UserOutlined />
    },
    {
      key: 'divider',
      type: 'divider'
    },
    {
      key: '2',
      label: 'Logout',
      icon: <LogoutOutlined />,
      danger: true
    }
  ];

  return (
    <Header
      className="modern-header"
      style={{
        background: 'transparent',
        padding: '0 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 'auto',
        minHeight: '80px',
        marginTop: '16px' // Added margin to simulate floating effect if needed
      }}
    >
      {/* Left Section: Toggle + Breadcrumbs/Title */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
          {/* Toggle Button */}
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={toggle}
            style={{
              fontSize: '16px',
              marginRight: 8,
              padding: 0,
              height: 24,
              width: 24
            }}
          />
          <Breadcrumb
            items={[
              { title: <span style={{ color: '#8c8c8c' }}>Pages</span> },
              { title: 'Dashboard' }
            ]}
          />
        </div>
        {/* <Title level={4} style={{ margin: 0, color: '#333', fontWeight: 700 }}>
          Dashboard
        </Title> */}
      </div>

      {/* Right Section: Search + Actions */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          background: '#fff',
          padding: '8px 16px',
          borderRadius: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
        }}
      >
        <Input
          prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
          placeholder="Type here..."
          // bordered={false}
          variant="borderless"
          style={{
            borderRadius: '20px',
            backgroundColor: '#f5f5f5',
            marginRight: '24px',
            width: '200px',
            height: '40px'
          }}
        />

        <Space size="middle">
          <Dropdown
            menu={{ items: userMenuItems }}
            placement="bottomRight"
            arrow
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer'
              }}
            >
              <UserOutlined style={{ color: '#555', marginRight: 4 }} />
              <span style={{ color: '#555', fontWeight: 600 }}>Sign in</span>
            </div>
          </Dropdown>

          <Button
            type="text"
            icon={<SettingFilled style={{ color: '#555' }} />}
            style={{ color: '#555' }}
          />

          <Popover
            content={notificationContent}
            title="Notifications"
            trigger="click"
            placement="bottomRight"
            arrow={false}
          >
            <Badge count={3} offset={[-2, 2]} size="small" color="#ff4d4f">
              <Button
                type="text"
                icon={<BellFilled style={{ color: '#555' }} />}
              />
            </Badge>
          </Popover>
        </Space>
      </div>
    </Header>
  );
};

Topbar.propTypes = {
  toggle: PropTypes.func,
  collapsed: PropTypes.bool
};

export default Topbar;
