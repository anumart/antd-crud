import React, { useState } from 'react';
import { Layout } from 'antd';
import PropTypes from 'prop-types';
import Sidebar from './containers/Sidebar';
import AuthenticatedHeader from './containers/Topbar';

const { Content, Footer } = Layout;

const AuthenticatedLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  const toggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout className="layout-dashboard">
      <Sidebar toggle={toggle} collapsed={collapsed} />
      <Layout
        style={{
          minHeight: '100vh'
        }}
      >
        <AuthenticatedHeader toggle={toggle} collapsed={collapsed} />
        <Content
          style={{
            padding: 24,
            minHeight: 280,
            paddingTop: 0
          }}
        >
          {children}
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  );
};

AuthenticatedLayout.propTypes = {
  children: PropTypes.element.isRequired
};

export default AuthenticatedLayout;
