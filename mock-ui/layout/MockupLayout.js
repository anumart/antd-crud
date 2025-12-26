import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Layout, ConfigProvider, Grid } from 'antd';
import Topbar from './containers/Topbar';
import Sidebar from './containers/Sidebar';

const { Content, Footer } = Layout;
const { useBreakpoint } = Grid;

const MockupLayout = ({ children }) => {
  const screens = useBreakpoint();
  const [collapsed, setCollapsed] = useState(false);

  // If screens.md is false (mobile), pass isMobile true.
  // When mobile, sidebar is a drawer, so 'collapsed' means 'hidden/closed'.
  // When desktop, 'collapsed' means 'minified sider'.
  const isMobile = !screens.md;

  const toggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#764ba2',
          borderRadius: 12,
          fontFamily: "'Outfit', sans-serif",
          colorBgContainer: '#ffffff'
        },
        components: {
          Button: {
            colorPrimary: '#764ba2',
            algorithm: true
          },
          Menu: {
            itemSelectedBg: 'rgba(118, 75, 162, 0.1)',
            itemSelectedColor: '#764ba2'
          }
        }
      }}
    >
      <Layout className="layout-dashboard" style={{ minHeight: '100vh' }}>
        <Sidebar
          collapsed={collapsed}
          isMobile={isMobile}
          onCollapse={setCollapsed}
        />
        <Layout
          style={{
            minHeight: '100vh',
            marginLeft: isMobile ? 0 : collapsed ? 80 : 250,
            transition: 'all 0.2s'
          }}
        >
          <Topbar toggle={toggle} collapsed={collapsed} />
          <Content
            style={{
              padding: 24,
              minHeight: 280
              // paddingTop: 20
            }}
          >
            {children}
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            Ant Design ©{new Date().getFullYear()} Created by Ant UED
          </Footer>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

MockupLayout.propTypes = {
  children: PropTypes.node.isRequired
};

export default MockupLayout;
