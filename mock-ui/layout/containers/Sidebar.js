import React from 'react';
import { Menu, Layout, Drawer } from 'antd';
import { Link } from 'react-router-dom';
import {
  AppstoreOutlined,
  ShopOutlined,
  TeamOutlined,
  BarChartOutlined,
  CloudOutlined
} from '@ant-design/icons';
import PropTypes from 'prop-types';

const { Sider } = Layout;

const Sidebar = ({ collapsed, isMobile, onCollapse }) => {
  //mockup_ui/dashboard
  const menuItems = [
    {
      key: '1',
      icon: <AppstoreOutlined />,
      label: <Link to={`dashboard`}>{' Dashboard'}</Link>
    },
    {
      key: '2',
      icon: <ShopOutlined />,
      label: 'Products',
      children: [
        {
          key: '2-1',
          icon: <AppstoreOutlined />,
          label: 'Products List'
        },
        {
          key: '2-2',
          icon: <AppstoreOutlined />,
          label: 'Add Product'
        }
      ]
    },
    {
      key: '3',
      icon: <TeamOutlined />,
      label: <Link to={`customer`}>{' Customers'}</Link>
    },
    {
      key: '4',
      icon: <BarChartOutlined />,
      label: 'Analytics'
    },
    {
      key: '5',
      icon: <CloudOutlined />,
      label: 'Cloud Sync'
    }
  ];

  const brandContent = (
    <div
      style={{
        padding: '24px',
        textAlign: 'center',
        overflow: 'hidden',
        whiteSpace: 'nowrap'
      }}
    >
      <div
        style={{
          width: '40px',
          height: '40px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '10px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '20px',
          fontWeight: 'bold',
          transition: 'all 0.3s'
        }}
      >
        A
      </div>
      {!collapsed && (
        <span
          style={{
            marginLeft: '12px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#333',
            verticalAlign: 'middle',
            transition: 'opacity 0.3s'
          }}
        >
          Antd V5
        </span>
      )}
    </div>
  );

  const menuContent = (
    <Menu
      mode="inline"
      defaultSelectedKeys={['1']}
      style={{
        borderRight: 0,
        background: 'transparent',
        padding: '0 8px'
      }}
      items={menuItems}
    />
  );

  if (isMobile) {
    return (
      <Drawer
        placement="left"
        onClose={() => onCollapse(true)}
        open={!collapsed}
        styles={{ body: { padding: 0 } }}
        width={250}
        closable={false}
      >
        <div style={{ height: '100%', background: 'rgba(255, 255, 255, 0.9)' }}>
          {/* For mobile drawer, we usually show full brand */}
          {React.cloneElement(brandContent, {
            children: [
              brandContent.props.children[0],
              <span
                key="brand-text"
                style={{
                  marginLeft: '12px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#333',
                  verticalAlign: 'middle'
                }}
              >
                Antd V5
              </span>
            ]
          })}
          {menuContent}
        </div>
      </Drawer>
    );
  }

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={250}
      className="glass-sidebar"
      theme="light"
      style={{
        borderRight: '1px solid rgba(0,0,0,0.05)',
        position: 'fixed',
        left: 0,
        height: '100vh',
        zIndex: 100,
        background: '#fff'
      }}
    >
      <div className="sidebar-brand-wrapper">
        <div className="sidebar-logo">
          A
        </div>
        {!collapsed && (
          <div className="sidebar-brand-text">
            <h1>Antd V5</h1>
            <p>Dashboard Kit</p>
          </div>
        )}
      </div>

      <div className="sidebar-menu-label">MENU</div>

      <Menu
        mode="inline"
        inlineCollapsed={collapsed}
        defaultSelectedKeys={['1']}
        className="modern-sidebar-menu"
        items={menuItems}
      />
    </Sider>
  );
};

Sidebar.propTypes = {
  collapsed: PropTypes.bool,
  isMobile: PropTypes.bool,
  onCollapse: PropTypes.func
};

export default Sidebar;
