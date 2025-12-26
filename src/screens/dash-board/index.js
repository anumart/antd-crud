import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Typography,
  Steps,
  Table,
  Avatar
} from 'antd';
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  DollarOutlined,
  UserOutlined,
  AntDesignOutlined
} from '@ant-design/icons';

const { Title } = Typography;

const columns = [
  {
    title: 'Name',
    dataIndex: 'name'
  },
  {
    title: 'Age',
    dataIndex: 'age'
  },
  {
    title: 'Address',
    dataIndex: 'address'
  }
];
const dataSource = Array.from({
  length: 46
}).map((_, i) => ({
  key: i,
  name: `Edward King ${i}`,
  age: 32,
  address: `London, Park Lane no. ${i}`
}));
function DashBoard() {
  const description = 'This is a description.';

  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const onSelectChange = (newSelectedRowKeys) => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    selections: [
      Table.SELECTION_ALL,
      Table.SELECTION_INVERT,
      Table.SELECTION_NONE,
      {
        key: 'odd',
        text: 'Select Odd Row',
        onSelect: (changeableRowKeys) => {
          let newSelectedRowKeys = [];
          newSelectedRowKeys = changeableRowKeys.filter((_, index) => {
            if (index % 2 !== 0) {
              return false;
            }
            return true;
          });
          setSelectedRowKeys(newSelectedRowKeys);
        }
      },
      {
        key: 'even',
        text: 'Select Even Row',
        onSelect: (changeableRowKeys) => {
          let newSelectedRowKeys = [];
          newSelectedRowKeys = changeableRowKeys.filter((_, index) => {
            if (index % 2 !== 0) {
              return true;
            }
            return false;
          });
          setSelectedRowKeys(newSelectedRowKeys);
        }
      }
    ]
  };
  return (
    <>
      <div
        className="ant-row rowgap-vbox"
        style={{ marginLeft: '-12px', marginRight: '-12px', rowGap: 0 }}
      >
        <div
          className="ant-col mb-24 ant-col-xs-24 ant-col-sm-24 ant-col-md-12 ant-col-lg-6 ant-col-xl-6"
          style={{ paddingLeft: 12, paddingRight: 12 }}
        >
          <div className="ant-card criclebox">
            <div className="ant-card-body">
              <div className="number">
                <div
                  className="ant-row ant-row-middle"
                  style={{
                    marginLeft: '-12px',
                    marginRight: '-12px',
                    rowGap: 0
                  }}
                >
                  <div
                    className="ant-col ant-col-xs-18"
                    style={{ paddingLeft: 12, paddingRight: 12 }}
                  >
                    <span>Today’s Sales</span>
                    <h3 className="ant-typography">
                      $53,000 <small className="bnb2">+30%</small>
                    </h3>
                  </div>
                  <div
                    className="ant-col ant-col-xs-6"
                    style={{ paddingLeft: 12, paddingRight: 12 }}
                  >
                    <div className="icon-box">
                      <Avatar
                        shape="square"
                        size={48}
                        icon={<DollarOutlined />}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="ant-col mb-24 ant-col-xs-24 ant-col-sm-24 ant-col-md-12 ant-col-lg-6 ant-col-xl-6"
          style={{ paddingLeft: 12, paddingRight: 12 }}
        >
          <div className="ant-card criclebox ">
            <div className="ant-card-body">
              <div className="number">
                <div
                  className="ant-row ant-row-middle"
                  style={{
                    marginLeft: '-12px',
                    marginRight: '-12px',
                    rowGap: 0
                  }}
                >
                  <div
                    className="ant-col ant-col-xs-18"
                    style={{ paddingLeft: 12, paddingRight: 12 }}
                  >
                    <span>Today’s Users</span>
                    <h3 className="ant-typography">
                      3,200 <small className="bnb2">+20%</small>
                    </h3>
                  </div>
                  <div
                    className="ant-col ant-col-xs-6"
                    style={{ paddingLeft: 12, paddingRight: 12 }}
                  >
                    <div className="icon-box">
                      <Avatar
                        shape="square"
                        size={48}
                        icon={<UserOutlined />}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="ant-col mb-24 ant-col-xs-24 ant-col-sm-24 ant-col-md-12 ant-col-lg-6 ant-col-xl-6"
          style={{ paddingLeft: 12, paddingRight: 12 }}
        >
          <div className="ant-card criclebox ">
            <div className="ant-card-body">
              <div className="number">
                <div
                  className="ant-row ant-row-middle"
                  style={{
                    marginLeft: '-12px',
                    marginRight: '-12px',
                    rowGap: 0
                  }}
                >
                  <div
                    className="ant-col ant-col-xs-18"
                    style={{ paddingLeft: 12, paddingRight: 12 }}
                  >
                    <span>New Clients</span>
                    <h3 className="ant-typography">
                      +1,200 <small className="redtext">-20%</small>
                    </h3>
                  </div>
                  <div
                    className="ant-col ant-col-xs-6"
                    style={{ paddingLeft: 12, paddingRight: 12 }}
                  >
                    <div className="icon-box">
                      <Avatar
                        shape="square"
                        size={48}
                        icon={<AntDesignOutlined />}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="ant-col mb-24 ant-col-xs-24 ant-col-sm-24 ant-col-md-12 ant-col-lg-6 ant-col-xl-6"
          style={{ paddingLeft: 12, paddingRight: 12 }}
        >
          <div className="ant-card criclebox ">
            <div className="ant-card-body">
              <div className="number">
                <div
                  className="ant-row ant-row-middle"
                  style={{
                    marginLeft: '-12px',
                    marginRight: '-12px',
                    rowGap: 0
                  }}
                >
                  <div
                    className="ant-col ant-col-xs-18"
                    style={{ paddingLeft: 12, paddingRight: 12 }}
                  >
                    <span>New Orders</span>
                    <h3 className="ant-typography">
                      $13,200 <small className="bnb2">10%</small>
                    </h3>
                  </div>
                  <div
                    className="ant-col ant-col-xs-6"
                    style={{ paddingLeft: 12, paddingRight: 12 }}
                  >
                    <div className="icon-box">
                      <Avatar
                        shape="square"
                        size={48}
                        icon={<DollarOutlined />}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Row gutter={[16, 16]}>
        <Col
          span={6}
          xs={{ flex: '100%' }}
          sm={{ flex: '50%' }}
          md={{ flex: '40%' }}
          lg={{ flex: '25%' }}
          xl={{ flex: '25%' }}
        >
          <Card variant="borderless">
            <Statistic
              title="Active"
              value={11.28}
              precision={2}
              valueStyle={{
                color: '#3f8600'
              }}
              prefix={<ArrowUpOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
        <Col
          span={6}
          xs={{ flex: '100%' }}
          sm={{ flex: '50%' }}
          md={{ flex: '40%' }}
          lg={{ flex: '25%' }}
          xl={{ flex: '25%' }}
        >
          <Card variant="borderless">
            <Statistic
              title="Idle"
              value={9.3}
              precision={2}
              valueStyle={{
                color: '#cf1322'
              }}
              prefix={<ArrowDownOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
        <Col
          span={6}
          xs={{ flex: '100%' }}
          sm={{ flex: '50%' }}
          md={{ flex: '40%' }}
          lg={{ flex: '25%' }}
          xl={{ flex: '25%' }}
        >
          <Card variant="borderless">
            <Statistic
              title="Active"
              value={11.28}
              precision={2}
              valueStyle={{
                color: '#3f8600'
              }}
              prefix={<ArrowUpOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
        <Col
          span={6}
          xs={{ flex: '100%' }}
          sm={{ flex: '50%' }}
          md={{ flex: '40%' }}
          lg={{ flex: '25%' }}
          xl={{ flex: '25%' }}
        >
          <Card variant="borderless">
            <Statistic
              title="Idle"
              value={9.3}
              precision={2}
              valueStyle={{
                color: '#cf1322'
              }}
              prefix={<ArrowDownOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>
      <Row gutter={[16, 16]} style={{ marginTop: '20px' }}>
        <Col span={18}>
          <Card
            variant="borderless"
            style={{ padding: '0' }}
            title="Default size card"
            extra={<a href="#">More</a>}
          >
            <Table
              rowSelection={rowSelection}
              columns={columns}
              dataSource={dataSource}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card variant="borderless" className="criclebox cardbody h-full">
            <Title level={3}>h3. Ant Design</Title>
            <Steps
              direction="vertical"
              size="small"
              current={1}
              items={[
                { title: 'Finished', description },
                {
                  title: 'In Progress',
                  description
                },
                {
                  title: 'Waiting',
                  description
                }
              ]}
            />
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default DashBoard;
