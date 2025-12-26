import React from 'react';
// import LoginHeader from './containers/header';
import AppLogin from './containers/loginbox.js';
import { Layout } from 'antd';

const { Header, Content, Footer } = Layout;
const Login = () => {
  return (
    <div className="fullpagewrapper wrapper">
      <Layout>
        <Header style={{ padding: 0, height: 'auto' }}>
          {/* <LoginHeader /> */}
        </Header>
        <Content style={{ flex: '1 0 auto' }}>{<AppLogin />}</Content>
        <Footer style={{ padding: 0, flexShrink: 0 }}></Footer>
      </Layout>
    </div>
  );
};

export default Login;
