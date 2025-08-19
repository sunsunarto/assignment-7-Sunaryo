"use client";
import React from 'react';
import { Typography, Divider, Space, Button, Card, Avatar, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, SaveOutlined, EyeOutlined, GithubOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const Dashboard = () => {
  return (
    <div style={{ padding: '40px' }}>
      <Typography>
        <Title level={2}>Dashboard</Title>
        <Paragraph>
          Welcome to Sunaryo Dashboard. all you ask are here!!
        </Paragraph>
      </Typography>

      <Divider orientation="left">Profile</Divider>

      <Space direction="horizontal" size="large">
        <Avatar size={64}>SS</Avatar> 
        <Space direction="vertical">
          <Text strong>Sunaryo</Text>
          <Text type="secondary">Software Engineer & student </Text>
          <Space>
            <Tag color="green">Active</Tag>
            <Tag color="orange">Pending</Tag>
            <Tag color="blue">Completed</Tag>
          </Space>
        </Space>
      </Space>

      <Divider orientation="left">Actions</Divider>

      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Space wrap>
          <Button icon={<EditOutlined />}>Edit</Button>
          <Button icon={<DeleteOutlined />} danger>
            Delete
          </Button>
          <Button icon={<SaveOutlined />} type="primary" loading>
            Save
          </Button>
          <Button ghost>Cancel</Button>
          <Button icon={<EyeOutlined />} shape="round">
            View Profile
          </Button>
          <Button icon={<GithubOutlined />} type="link" href="https://github.com/sunsunarto" target="_blank">
            GitHub
          </Button>
        </Space>
      </Space>

      <Divider orientation="left">Status</Divider>
      <Space direction="horizontal" size="large" wrap>
        <Card title="Posts" bordered={false} style={{ width: 200 }}>
          <Text strong>10</Text>
        </Card>
        <Card title="Followers" bordered={false} style={{ width: 200 }}>
          <Text strong>10</Text>
        </Card>
        <Card title="Engagement" bordered={false} style={{ width: 200 }}>
          <Text strong>87%</Text>
        </Card>
      </Space>

      <Divider orientation="left">Highlights</Divider>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>

        <Card
          title="Hobies"
          extra={<Button type="link">Edit Plan</Button>}>
          <Paragraph>
            <ul>
              <li>play games simulator (Plane)</li>
              <li>coding</li>
            </ul>
          </Paragraph>
        </Card>
      </Space>
    </div>
  );
};

export default Dashboard;
