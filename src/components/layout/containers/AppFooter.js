import React from 'react';
import { PhoneOutlined } from '@ant-design/icons';
// import { Layout } from 'antd';

// const { Footer } = Layout;

const AppFooter = () => {
  return (
    // <Footer>
    <div className="fullpage-footer">
      <div>
        <p className="bold">
          <PhoneOutlined rotate={90} />
          <a href="#" style={{ marginLeft: 5 }}>
            02-111-1111
          </a>
          <span className="ml-1 mr-1">|</span> Krungthai Call Center
        </p>
        <span>
          เว็บไซต์นี้แสดงผลได้ดีบนเบราว์เซอร์ Chrome Firefox และ Safari
          <br />
          สงวนสิทธิ์ พ.ศ. 2563 บมจ. ธนาคารกรุงไทย
        </span>
      </div>
    </div>
    // </Footer>
  );
};

export default AppFooter;
