import React from 'react';
import { Button, Form, Input, Row, Col } from 'antd';
import { useDispatch } from 'react-redux';
import { login } from '@Actions/AuthAction';
import { useHistory } from 'react-router-dom';
import { LoginOutlined, UserOutlined, LockOutlined } from '@ant-design/icons';
import ExceptionUtils from '@Utils/ExceptionUtils';
import LoaderUtils from '@Utils/LoaderUtils';
import bg01 from '@Assets/images/bg01.jpg';
import logo from '@Assets/images/logo.svg';

const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 24 }
};
const tailLayout = {
  wrapperCol: { span: 24 }
};

const AppLogin = () => {
  let history = useHistory();
  const dispatch = useDispatch();
  const doLogin = (values) => {
    dispatch(LoaderUtils.start());

    dispatch(login(values.username, values.password))
      .then(() => {
        // console.log('Login success.');

        history.push('dashboard');
        //window.location.reload();
      })
      .catch((err) => {
        // console.log(err);
        //setLoading(false);
        dispatch(ExceptionUtils.handleException('Login Failed', err));
      })
      .finally(() => {
        dispatch(LoaderUtils.stop());
      });
  };
  const doLoginFailed = (errorInfo) => {
    // ปิดชั่วคราว มัน error
    console.log('Failed:', errorInfo);
    // dispatch(ExceptionUtils.handleException('Login', errorInfo));
  };

  return (
    <div
      className="container-login100"
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignContent: 'center',
        backgroundImage: `url(${bg01})`
      }}
    >
      <div className="wrap-login100">
        {/* <div className="site-card-border-less-wrappers"> */}
        {/* <Card
          style={{ minWidth: 400, borderRadius: '10px' }}
          className="doublepad"
        > */}
        <div className="site-pro-form-login-top">
          <div className="site-pro-form-login-header ">
            <span className="site-pro-form-login-logo">
              <img src={logo} style={{ width: '90px' }} />
            </span>
          </div>
          <div className="site-pro-form-login-desc ">Ant design CRUD</div>
        </div>
        <div style={{ marginTop: 10 }}>
          <Form
            {...layout}
            name="normal_login"
            // initialValues={{ remember: true }}
            onFinish={doLogin}
            onFinishFailed={doLoginFailed}
            layout="vertical"
            className="site-form"
          >
            <Form.Item
              label="Username"
              name="username"
              rules={[
                { required: true, message: 'Please input your username!' }
              ]}
            >
              <Input
                // className="site-input-lg"
                prefix={<UserOutlined className="site-form-item-icon" />}
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: 'Please input your password!' }
              ]}
            >
              <Input.Password
                // className="site-input-lg"
                prefix={<LockOutlined className="site-form-item-icon" />}
              />
            </Form.Item>

            <Form.Item {...tailLayout} className="mt-50">
              <Row gutter={[8, 48]}>
                <Col span={24}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    block
                    icon={<LoginOutlined />}
                  >
                    Login
                  </Button>
                </Col>
              </Row>
              <Row gutter={[8, 48]}>
                <Col span={24} style={{ marginTop: '20px' }}>
                  <span
                    style={{
                      display: 'block',
                      lineHeight: 1.5,
                      color: 'rgba(0, 0, 0, 0.45)'
                    }}
                  >
                    In case forgot password or error, please contact
                    administrator.
                  </span>
                </Col>
              </Row>
            </Form.Item>
          </Form>
        </div>
        {/* </Card> */}
        {/* </div> */}
      </div>
    </div>
  );
};

export default AppLogin;
