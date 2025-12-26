import React from 'react';
import {
  Form,
  Input,
  Button,
  Checkbox,
  Typography,
  ConfigProvider,
  Layout,
  Space
} from 'antd';
import {
  UserOutlined,
  LockOutlined,
  GoogleOutlined,
  FacebookOutlined
} from '@ant-design/icons';
// import '../dash-board/styles.css';

const { Title, Text, Link } = Typography;

const LoginPage = () => {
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
            algorithm: true
          }
        }
      }}
    >
      <Layout style={{ minHeight: '100vh', overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            width: '100%',
            height: '100vh'
          }}
        >
          {/* Left Side - Form */}
          <div
            style={{
              flex: '0 0 450px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.95)',
              zIndex: 10,
              boxShadow: '20px 0 60px rgba(0,0,0,0.05)',
              position: 'relative'
            }}
          >
            <div style={{ width: '100%', maxWidth: '360px', padding: '24px' }}>
              <div style={{ marginBottom: '40px', textAlign: 'center' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    background:
                      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '12px',
                    margin: '0 auto 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '24px'
                  }}
                >
                  A
                </div>
                <Title level={2} style={{ color: '#333', marginBottom: '8px' }}>
                  Welcome Back
                </Title>
                <Text type="secondary">
                  Please enter your details to sign in.
                </Text>
              </div>

              <Form
                name="login"
                initialValues={{ remember: true }}
                layout="vertical"
                size="large"
              >
                <Form.Item
                  name="username"
                  rules={[
                    { required: true, message: 'Please input your Username!' }
                  ]}
                >
                  <Input
                    prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
                    placeholder="Username"
                    style={{ borderRadius: '8px' }}
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  rules={[
                    { required: true, message: 'Please input your Password!' }
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                    placeholder="Password"
                    style={{ borderRadius: '8px' }}
                  />
                </Form.Item>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '24px'
                  }}
                >
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>Remember me</Checkbox>
                  </Form.Item>
                  <Link href="#" style={{ color: '#764ba2' }}>
                    Forgot password?
                  </Link>
                </div>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    block
                    style={{
                      height: '48px',
                      background:
                        'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                      border: 'none',
                      fontSize: '16px',
                      fontWeight: 600,
                      boxShadow: '0 4px 14px 0 rgba(118, 75, 162, 0.39)'
                    }}
                  >
                    Sign in
                  </Button>
                </Form.Item>

                <div
                  style={{
                    textAlign: 'center',
                    margin: '24px 0',
                    position: 'relative'
                  }}
                >
                  <Text
                    type="secondary"
                    style={{
                      background: '#fff',
                      padding: '0 10px',
                      position: 'relative',
                      zIndex: 1
                    }}
                  >
                    Or continue with
                  </Text>
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      top: '50%',
                      borderTop: '1px solid #f0f0f0'
                    }}
                  ></div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '16px',
                    justifyContent: 'center',
                    marginBottom: '24px'
                  }}
                >
                  <Button
                    icon={<GoogleOutlined />}
                    shape="circle"
                    size="large"
                  />
                  <Button
                    icon={<FacebookOutlined />}
                    shape="circle"
                    size="large"
                  />
                </div>

                <div style={{ textAlign: 'center' }}>
                  <Text type="secondary">Don't have an account? </Text>
                  <Link href="#" style={{ color: '#764ba2', fontWeight: 600 }}>
                    Sign up
                  </Link>
                </div>
              </Form>
            </div>
          </div>

          {/* Right Side - Animated Background */}
          <div
            style={{
              flex: 1,
              background: '#f0f2f5',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {/* Rich Animated Mesh Gradient */}
            <div
              className="animated-mesh-gradient"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(45deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%)',
                backgroundSize: '400% 400%',
                animation: 'gradientBG 15s ease infinite',
                zIndex: 0
              }}
            />

            {/* Overlay Pattern */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
                zIndex: 1,
                opacity: 0.3
              }}
            />

            {/* Glowing Orbs */}
            <div
              style={{
                position: 'absolute',
                top: '10%',
                left: '10%',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
                borderRadius: '50%',
                animation: 'float 20s infinite ease-in-out',
                zIndex: 1
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '10%',
                right: '10%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(118, 75, 162, 0.2) 0%, rgba(118, 75, 162, 0) 70%)',
                borderRadius: '50%',
                animation: 'float 25s infinite ease-in-out reverse',
                zIndex: 1
              }}
            />

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                textAlign: 'center',
                color: '#fff',
                padding: '40px'
              }}
            >
              <Title
                level={1}
                style={{
                  color: '#fff',
                  fontSize: '48px',
                  marginBottom: '24px',
                  textShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}
              >
                Discover the Future <br /> of Dashboarding
              </Title>
              <Text
                style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px' }}
              >
                Manage your projects, teams, and clients <br /> with our
                powerful new tools.
              </Text>
            </div>

            <style>
              {`
                @keyframes gradientBG {
                    0% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                    100% {
                        background-position: 0% 50%;
                    }
                }
                @keyframes float {
                    0% { transform: translate(0px, 0px) rotate(0deg); }
                    33% { transform: translate(30px, -50px) rotate(10deg); }
                    66% { transform: translate(-20px, 20px) rotate(-5deg); }
                    100% { transform: translate(0px, 0px) rotate(0deg); }
                }
                `}
            </style>
          </div>
        </div>
      </Layout>
    </ConfigProvider>
  );
};

export default LoginPage;
