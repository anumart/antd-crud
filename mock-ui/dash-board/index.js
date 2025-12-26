import React from 'react';
import {
  Row,
  Col,
  Typography,
  Table,
  Avatar,
  Space,
  Card,
  Progress,
  Timeline
} from 'antd';
import {
  CheckCircleOutlined,
  DollarCircleOutlined,
  RocketOutlined,
  ShoppingCartOutlined,
  ArrowUpOutlined,
  GlobalOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import { Line, Bar } from 'react-chartjs-2';
import 'chart.js/auto';

const { Title, Text } = Typography;

// --- Mock Data: Projects Table ---
const projectData = [
  {
    key: '1',
    company: 'Soft UI Shopify Version',
    members: [1, 2, 3, 4],
    budget: '$14,000',
    completion: 60,
    logo: <RocketOutlined style={{ color: '#82d616', fontSize: '20px' }} />
  },
  {
    key: '2',
    company: 'Progress Track',
    members: [2, 5],
    budget: '$3,000',
    completion: 10,
    logo: (
      <DollarCircleOutlined style={{ color: '#ea0606', fontSize: '20px' }} />
    )
  },
  {
    key: '3',
    company: 'Fix Platform Errors',
    members: [1, 3],
    budget: 'Not Set',
    completion: 100,
    logo: <CheckCircleOutlined style={{ color: '#17c1e8', fontSize: '20px' }} />
  },
  {
    key: '4',
    company: 'Launch new Mobile App',
    members: [4, 6],
    budget: '$20,600',
    completion: 100,
    logo: (
      <ShoppingCartOutlined style={{ color: '#cb0c9f', fontSize: '20px' }} />
    )
  },
  {
    key: '5',
    company: 'Add the New Landing Page',
    members: [1, 2, 3, 5],
    budget: '$4,000',
    completion: 80,
    logo: <RocketOutlined style={{ color: '#82d616', fontSize: '20px' }} />
  },
  {
    key: '6',
    company: 'Redesign Online Store',
    members: [6, 7],
    budget: '$2,000',
    completion: 0,
    logo: (
      <ShoppingCartOutlined style={{ color: '#cb0c9f', fontSize: '20px' }} />
    )
  }
];

const projectColumns = [
  {
    title: 'COMPANIES',
    dataIndex: 'company',
    key: 'company',
    render: (text, record) => (
      <Space>
        {record.logo}
        <Text strong>{text}</Text>
      </Space>
    )
  },
  {
    title: 'MEMBERS',
    dataIndex: 'members',
    key: 'members',
    render: (members) => (
      <Avatar.Group max={{ count: 4 }} size="small">
        {members.map((m) => (
          <Avatar key={m} src={`https://i.pravatar.cc/150?u=${m}`} />
        ))}
      </Avatar.Group>
    )
  },
  {
    title: 'BUDGET',
    dataIndex: 'budget',
    key: 'budget',
    render: (text) => (
      <Text type="secondary" strong>
        {text}
      </Text>
    )
  },
  {
    title: 'COMPLETION',
    dataIndex: 'completion',
    key: 'completion',
    width: '30%',
    render: (percent) => (
      <div style={{ width: '100%' }}>
        <Text type="secondary" style={{ fontSize: '12px' }}>
          {percent}%
        </Text>
        <Progress
          percent={percent}
          showInfo={false}
          size="small"
          strokeColor={percent === 100 ? '#82d616' : '#cb0c9f'}
        />
      </div>
    )
  }
];

// --- Chart Options & Data ---
// Bar Chart (Active Users)
const barData = {
  labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
  datasets: [
    {
      label: 'Sales',
      data: [450, 200, 100, 220, 500, 100, 400, 230, 500],
      backgroundColor: '#fff',
      borderRadius: 4,
      barThickness: 10
    }
  ]
};
const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.2)' } },
    x: { ticks: { color: '#fff' }, grid: { display: false } }
  }
};

// Line Chart (Sales Overview)
const lineData = {
  labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
  datasets: [
    {
      label: 'Traffic',
      data: [350, 40, 300, 220, 500, 250, 400, 230, 500],
      borderColor: '#cb0c9f',
      backgroundColor: 'rgba(203, 12, 159, 0)',
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 3
    },
    {
      label: 'Sales',
      data: [30, 90, 40, 140, 290, 290, 340, 230, 400],
      borderColor: '#17c1e8',
      backgroundColor: 'rgba(23, 193, 232, 0)',
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 3
    }
  ]
};

const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      align: 'end',
      labels: { usePointStyle: true, boxWidth: 8 }
    }
  },
  scales: {
    y: { grid: { borderDash: [5, 5] } },
    x: { grid: { display: false } }
  }
};

const DashBoard = () => {
  const statCards = [
    {
      title: "Today's Money",
      value: '$53,000',
      percentage: '+55%',
      color: '#52c41a', // green
      icon: <DollarCircleOutlined />,
      iconBg: '#1890ff' // blue
    },
    {
      title: "Today's Users",
      value: '2,300',
      percentage: '+3%',
      color: '#52c41a',
      icon: <GlobalOutlined />,
      iconBg: '#eb2f96' // pink
    },
    {
      title: 'New Clients',
      value: '+3,462',
      percentage: '-2%',
      color: '#ff4d4f', // red
      icon: <FileTextOutlined />,
      iconBg: '#52c41a' // green
    },
    {
      title: 'Sales',
      value: '$103,430',
      percentage: '+5%',
      color: '#52c41a',
      icon: <ShoppingCartOutlined />,
      iconBg: '#fa8c16' // orange
    }
  ];

  return (
    <div style={{ marginTop: '0px' }}>
      <Title level={2} style={{ color: '#333', marginBottom: '24px' }}>
        Dashboard
      </Title>
      {/* Row 1: Stat Cards */}
      <Row gutter={[24, 24]} className="stat-card-row">
        {statCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card
              variant="borderless"
              className="dashboard-card"
              style={{ minHeight: 'auto' }}
            >
              <div className="flex-between flex-align-center">
                <div>
                  <Text className="stat-card-title">{card.title}</Text>
                  <div className="flex-align-center mt-4">
                    <Title level={4} className="mb-0">
                      {card.value}
                    </Title>
                    <Text
                      strong
                      style={{ color: card.color }}
                      className="ml-8 font-13"
                    >
                      {card.percentage}
                    </Text>
                  </div>
                </div>
                <div
                  className="stat-icon-box"
                  style={{ background: card.iconBg }}
                >
                  {card.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Row 2: Charts (Active Users & Sales Overview) */}
      <Row gutter={[24, 24]} className="chart-row">
        {/* Active Users Chart */}
        <Col xs={24} md={12} lg={14}>
          <Card variant="borderless" className="dashboard-card-purple">
            <div className="dashboard-chart-container">
              <Bar data={barData} options={barOptions} />
            </div>
            <Title level={5} className="text-white-active mb-0">
              Active Users
            </Title>
            <Text className="text-white-opaque">(+23%) than last week</Text>
            <div className="flex-between mt-24">
              <div>
                <Title level={4} className="text-white-active mb-0">
                  3,6K
                </Title>
                <Text className="text-white-opaque">Users</Text>
              </div>
              <div>
                <Title level={4} className="text-white-active mb-0">
                  2m
                </Title>
                <Text className="text-white-opaque">Clicks</Text>
              </div>
              <div>
                <Title level={4} className="text-white-active mb-0">
                  $772
                </Title>
                <Text className="text-white-opaque">Sales</Text>
              </div>
              <div>
                <Title level={4} className="text-white-active mb-0">
                  82
                </Title>
                <Text className="text-white-opaque">Items</Text>
              </div>
            </div>
          </Card>
        </Col>

        {/* Sales Overview Chart */}
        <Col xs={24} md={12} lg={10}>
          <Card variant="borderless" className="dashboard-card">
            <Title level={5}>Sales Overview</Title>
            <Text type="success" strong>
              <ArrowUpOutlined /> 4% more
            </Text>{' '}
            <Text type="secondary">in 2023</Text>
            <div className="sales-overview-container">
              <Line data={lineData} options={lineOptions} />
            </div>
          </Card>
        </Col>
      </Row>

      {/* Row 3: Projects & Timeline */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card
            title={
              <Title level={5} className="mb-0">
                Projects
              </Title>
            }
            variant="borderless"
            className="dashboard-card"
            extra={
              <Text type="secondary" className="font-12">
                <CheckCircleOutlined style={{ color: '#82d616' }} /> 30 done
                this month
              </Text>
            }
          >
            <Table
              columns={projectColumns}
              dataSource={projectData}
              pagination={false}
              className="modern-table"
              scroll={{ x: true }}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card
            title={
              <Title level={5} className="mb-0">
                Orders History
              </Title>
            }
            variant="borderless"
            className="dashboard-card"
            extra={
              <Text type="success" className="font-12">
                24% this month
              </Text>
            }
          >
            <Timeline
              items={[
                {
                  color: '#82d616',
                  children: (
                    <div>
                      <Text strong>$2,400 - Redesign store</Text>
                      <br />
                      <Text type="secondary" className="font-11">
                        09 JUN 7:20 PM
                      </Text>
                    </div>
                  )
                },
                {
                  color: '#2dce89',
                  children: (
                    <div>
                      <Text strong>New order #1832412</Text>
                      <br />
                      <Text type="secondary" className="font-11">
                        21 DEC 11 PM
                      </Text>
                    </div>
                  )
                },
                {
                  color: '#11cdef',
                  children: (
                    <div>
                      <Text strong>Server payments for April</Text>
                      <br />
                      <Text type="secondary" className="font-11">
                        21 DEC 9:34 PM
                      </Text>
                    </div>
                  )
                },
                {
                  color: 'orange',
                  children: (
                    <div>
                      <Text strong>New card added for order #4395133</Text>
                      <br />
                      <Text type="secondary" className="font-11">
                        20 DEC 2:20 AM
                      </Text>
                    </div>
                  )
                },
                {
                  color: '#f5365c',
                  children: (
                    <div>
                      <Text strong>Unlock packages for development</Text>
                      <br />
                      <Text type="secondary" className="font-11">
                        18 DEC 4:54 AM
                      </Text>
                    </div>
                  )
                }
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashBoard;
