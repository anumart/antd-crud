import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Layout, Avatar, Dropdown, Row, Col, notification, Badge } from 'antd';
import { UserOutlined, LogoutOutlined, BellOutlined } from '@ant-design/icons';
import { logout } from '@Actions/AuthAction';

const { Header } = Layout;

const AuthenticatedHeader = () => {
  const userDetail = useSelector((state) => state.AuthReducer?.userDetail);
  const dispatch = useDispatch();

  const doLogout = () => {
    dispatch(logout())
      .then(() => {
        notification.success({
          message: 'Completed',
          description: 'Logout success'
        });
      })
      .catch((err) => {
        console.log(err);
        notification.success({
          message: 'Failed',
          description: err.data
        });
      });
  };

  const notificationData = [
    {
      id: 1,
      title: 'New User Registered',
      description: 'A new user has signed up.',
      time: '2 mins ago'
    },
    {
      id: 2,
      title: 'System Alert',
      description: 'High CPU usage detected.',
      time: '10 mins ago'
    },
    {
      id: 3,
      title: 'Meeting Reminder',
      description: 'Team meeting in 30 minutes.',
      time: '1 hour ago'
    }
  ];

  const notificationItems = [
    {
      key: 'header',
      label: (
        <div
          style={{
            padding: '8px 16px',
            fontWeight: 'bold',
            borderBottom: '1px solid #f0f0f0'
          }}
        >
          Notifications ({notificationData.length})
        </div>
      ),
      disabled: true
    },
    ...notificationData.map((item) => ({
      key: item.id,
      label: (
        <div style={{ padding: '8px 16px', maxWidth: '300px' }}>
          <div style={{ fontWeight: 'bold' }}>{item.title}</div>
          <div style={{ fontSize: '12px', color: '#888' }}>
            {item.description}
          </div>
          <div style={{ fontSize: '10px', color: '#aaa', textAlign: 'right' }}>
            {item.time}
          </div>
        </div>
      )
    })),
    {
      type: 'divider'
    },
    {
      key: 'view-all',
      label: (
        <div style={{ textAlign: 'center', color: '#1890ff' }}>
          View all notifications
        </div>
      )
    }
  ];

  const items = [
    {
      key: 'sub-top-menu-1',
      label: (
        <Row justify="space-around" align="top">
          <Col span={24}>
            <Avatar
              className="primary"
              style={{ backgroundColor: '#f56a00', marginRight: 14 }}
              icon={<UserOutlined />}
              size="large"
              gap={4}
            />
          </Col>
          <Col span={24}>
            <div style={{ marginTop: '20px' }}>
              <span
                className="small-text"
                style={{ color: '#333', fontWeight: '600' }}
              >{`${userDetail.firstName} ${userDetail.lastName}`}</span>
            </div>
            <div>
              <span className="bold-text">{`${userDetail.email}`}</span>
            </div>
          </Col>
        </Row>
      ),
      disabled: true
    },
    {
      type: 'divider'
    },
    {
      key: 'sub-top-menu-2',
      label: 'Sign Out',
      icon: <LogoutOutlined />,
      extra: '⌘S',
      onClick() {
        doLogout();
      }
      // danger: true
    }
  ];

  return (
    <>
      <Header
        style={{
          background: 'inherit'
        }}
      >
        <div
          className="ant-row"
          style={{
            display: 'flex',
            flexFlow: 'row wrap'
          }}
        >
          <div
            className="ant-col ant-col-24 ant-col-md-6"
            style={{ paddingLeft: 12, paddingRight: 12 }}
          >
            <div className="ant-breadcrumb">
              <span>
                <span className="ant-breadcrumb-link">
                  <a aria-current="page" className="active" href="#/">
                    Pages
                  </a>
                </span>
                <span className="ant-breadcrumb-separator">/</span>
              </span>
              <span>
                <span
                  className="ant-breadcrumb-link"
                  style={{ textTransform: 'capitalize' }}
                >
                  dashboard
                </span>
              </span>
            </div>
            {/* <div className="ant-page-header-heading">
              <span
                className="ant-page-header-heading-title"
                style={{ textTransform: 'capitalize' }}
              >
                dashboard
              </span>
            </div> */}
          </div>
          <div
            className="ant-col ant-col-24 header-control ant-col-md-18"
            style={{ paddingLeft: 12, paddingRight: 12 }}
          >
            <div>
              <Dropdown menu={{ items: notificationItems }} trigger={['click']}>
                <a
                  onClick={(e) => e.preventDefault()}
                  style={{ marginLeft: '10px' }}
                >
                  <Badge count={notificationData.length}>
                    <Avatar
                      icon={<BellOutlined />}
                      style={{
                        backgroundColor: '#fff',
                        color: '#1890ff',
                        border: '1px solid #e8e8e8'
                      }}
                    />
                  </Badge>
                </a>
              </Dropdown>
            </div>
            <div>
              <Dropdown menu={{ items }} trigger={['click']}>
                <a
                  onClick={(e) => e.preventDefault()}
                  style={{ marginLeft: '10px' }}
                >
                  <Avatar
                    icon={<UserOutlined />}
                    // style={{ marginLeft: '10px', cursor: 'pointer' }}
                  />
                </a>
              </Dropdown>
            </div>
          </div>
        </div>
      </Header>
      {/* {contextHolder} */}
    </>
  );
};

AuthenticatedHeader.propTypes = {};

export default AuthenticatedHeader;
