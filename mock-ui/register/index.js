import React from 'react';
import {
  Form,
  Input,
  Button,
  Checkbox,
  Typography,
  ConfigProvider,
  Layout,
  Row,
  Col
} from 'antd';
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  IdcardOutlined
} from '@ant-design/icons';
// import '../dash-board/styles.css';

const { Title, Text, Link } = Typography;

const RegisterPage = () => {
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
          {/* Left Side - Animated Background (Swapped side for variety) */}
          <div
            style={{
              flex: 1,
              background: '#f0f2f5',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column'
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
                  marginBottom: '16px',
                  textShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}
              >
                Join Our Community
              </Title>
              <Text
                style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px' }}
              >
                Start your journey with us today. <br /> It only takes a minute.
              </Text>
            </div>
          </div>

          {/* Right Side - Form */}
          <div
            style={{
              flex: '0 0 550px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.95)',
              zIndex: 10,
              boxShadow: '-20px 0 60px rgba(0,0,0,0.05)',
              overflowY: 'auto' // Handle smaller screens
            }}
          >
            <div style={{ width: '100%', maxWidth: '420px', padding: '40px' }}>
              <div style={{ marginBottom: '32px' }}>
                <Title level={2} style={{ color: '#333', marginBottom: '8px' }}>
                  Create Account
                </Title>
                <Text type="secondary">
                  Enter your personal details to create account
                </Text>
              </div>

              <Form
                name="register"
                layout="vertical"
                size="large"
                scrollToFirstError
              >
                <div style={{ display: 'flex', gap: '16px' }}>
                  <Form.Item
                    name="firstname"
                    style={{ flex: 1 }}
                    rules={[{ required: true, message: 'Required' }]}
                  >
                    <Input
                      prefix={<IdcardOutlined style={{ color: '#bfbfbf' }} />}
                      placeholder="First Name"
                      style={{ borderRadius: '8px' }}
                    />
                  </Form.Item>
                  <Form.Item
                    name="lastname"
                    style={{ flex: 1 }}
                    rules={[{ required: true, message: 'Required' }]}
                  >
                    <Input
                      prefix={<IdcardOutlined style={{ color: '#bfbfbf' }} />}
                      placeholder="Last Name"
                      style={{ borderRadius: '8px' }}
                    />
                  </Form.Item>
                </div>

                <Form.Item
                  name="email"
                  rules={[
                    { required: true, message: 'Please input your Email!' },
                    { type: 'email', message: 'The input is not valid E-mail!' }
                  ]}
                >
                  <Input
                    prefix={<MailOutlined style={{ color: '#bfbfbf' }} />}
                    placeholder="Email Address"
                    style={{ borderRadius: '8px' }}
                  />
                </Form.Item>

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
                  hasFeedback
                >
                  <Input.Password
                    prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                    placeholder="Password"
                    style={{ borderRadius: '8px' }}
                  />
                </Form.Item>

                <Form.Item
                  name="confirm"
                  dependencies={['password']}
                  hasFeedback
                  rules={[
                    {
                      required: true,
                      message: 'Please confirm your password!'
                    },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue('password') === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(
                          new Error(
                            'The two passwords that you entered do not match!'
                          )
                        );
                      }
                    })
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                    placeholder="Confirm Password"
                    style={{ borderRadius: '8px' }}
                  />
                </Form.Item>

                <Form.Item
                  name="agreement"
                  valuePropName="checked"
                  rules={[
                    {
                      validator: (_, value) =>
                        value
                          ? Promise.resolve()
                          : Promise.reject(new Error('Should accept agreement'))
                    }
                  ]}
                >
                  <Checkbox>
                    I agree to the{' '}
                    <Link href="#" style={{ color: '#764ba2' }}>
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="#" style={{ color: '#764ba2' }}>
                      Privacy Policy
                    </Link>
                  </Checkbox>
                </Form.Item>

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
                    Create Account
                  </Button>
                </Form.Item>

                <div style={{ textAlign: 'center' }}>
                  <Text type="secondary">Already have an account? </Text>
                  <Link
                    href="/login"
                    style={{ color: '#764ba2', fontWeight: 600 }}
                  >
                    Sign in
                  </Link>
                </div>
              </Form>
            </div>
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
      </Layout>
    </ConfigProvider>
  );
};

export default RegisterPage;
