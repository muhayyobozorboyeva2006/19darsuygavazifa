import React, { useState } from 'react';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    UploadOutlined,
    UserOutlined,
    VideoCameraOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme } from 'antd';
import { Link, Outlet } from 'react-router-dom';
import { MdOutlineTravelExplore } from 'react-icons/md';
import { BiBuildings } from 'react-icons/bi';
import { LuMapPinHouse } from 'react-icons/lu';
const { Header, Sider, Content } = Layout;
const Sobedar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();
    return (
        <Layout>
            <Sider style={{height:"100vh"}} trigger={null} collapsible collapsed={collapsed}>
                <div className="demo-logo-vertical" />
                <Menu
                    theme="dark"
                    mode="inline"
                    defaultSelectedKeys={['1']}
                    items={[
                        {
                            key: '1',
                            icon: <MdOutlineTravelExplore />,
                            label: <Link to={"/admin/actor"}>Aktyorlar</Link>
                        },
                        {
                            key: '2',
                            icon: <BiBuildings />,
                            label: <Link to={"/admin/category"}>Kategorylar</Link>,
                        },
                        {
                            key: '3',
                            icon: <LuMapPinHouse />,
                            label: <Link to={"/admin/tracel"}>Tracel</Link>, 
                        },
                    ]}
                />
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer }}>
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{
                            fontSize: '16px',
                            width: 64,
                            height: 64,
                        }}
                    />
                </Header>
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                       height:"80vh",
                       overflowY:"scroll" , 
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                    }}
                >
                 <Outlet/>
                </Content>
            </Layout>
        </Layout>
    );
};
export default Sobedar;