import React, { useState, useEffect } from 'react';
import { Menu, Layout } from 'antd';
import PropTypes from 'prop-types';
import logo from '@Assets/images/logo.svg';
import { appContextPath } from '@Configs/AppConfig';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import LocalStorageUtils from '@Utils/LocalStorageUtils';
import { refreshToken } from '@Actions/AuthAction';
import ExceptionUtils from '@Utils/ExceptionUtils';
import { IconTypes } from '@Constants/IconTypes';

const { Sider } = Layout;
const siderStyle = {
  overflow: 'auto',
  height: '100vh',
  position: 'sticky',
  insetInlineStart: 0,
  top: 0,
  bottom: 0,
  scrollbarWidth: 'thin',
  scrollbarGutter: 'stable'
};

const Sidebar = ({ toggle, collapsed }) => {
  const menus = useSelector((state) => state.AuthReducer?.menus);
  const isLoggedIn = useSelector((state) => state.AuthReducer?.isLoggedIn);
  const dispatch = useDispatch();
  const location = useLocation();
  const [openKeys, setOpenKeys] = useState([]);
  const [selectKeys, setSelectKeys] = useState([]);

  const getMenus = (menulist) => {
    let result = null;

    if (menulist && menulist.length > 0) {
      result = [];
      menulist.map((item) => {
        let label = item.url ? (
          <Link
            to={`${appContextPath}${item.url}`}
            style={{ fontSize: 'small', color: '#ffffff' }}
          >
            {' ' + item.label}
          </Link>
        ) : (
          item.label
        );

        let children = null;
        if (item.menus && item.menus.length > 0) {
          children = [];
          item.menus.map((subItem) => {
            let subLabel = subItem.url ? (
              <Link
                to={`${appContextPath}${subItem.url}`}
                style={{ fontSize: 'small', color: '#ffffff' }}
              >
                {' ' + subItem.label}
              </Link>
            ) : (
              subItem.label
            );
            children.push({
              key: 'subnav' + subItem.id,
              icon: IconTypes[subItem.icon],
              // icon: getIcon(subItem.icon),
              label: subLabel
            });
          });
        }

        result.push({
          key: 'nav' + item.id,
          icon: IconTypes[item.icon],
          // icon: getIcon(item.icon),
          label: label,
          children: children
        });
      });
    }

    return result;
  };

  const findOpenKeys = (menulist, pathname) => {
    const contentPath = pathname.replace(appContextPath, '');
    if (menulist && menulist.length > 0) {
      let menuItem = menulist
        .filter((item) => item.url)
        .find((item) => item.url === contentPath);
      if (menuItem) {
        return ['nav' + menuItem.id];
      } else {
        menuItem = menulist.find(
          (item) =>
            !item.url && item.menus.find((item2) => item2.url === contentPath)
        );

        if (menuItem) return ['nav' + menuItem.id];
      }
    }
    return [];
  };

  const findSelectKeys = (menulist, pathname) => {
    const contentPath = pathname.replace(appContextPath, '');
    if (menulist && menulist.length > 0) {
      let menuItem = menulist
        .filter((item) => item.url)
        .find((item) => item.url === contentPath);

      if (menuItem) {
        return ['nav' + menuItem.id];
      } else {
        const subMenuItem = menulist
          .find(
            (item) =>
              !item.url && item.menus.find((item2) => item2.url === contentPath)
          )
          ?.menus.find((item3) => item3.url === contentPath);
        if (subMenuItem) return ['subnav' + subMenuItem.id];
      }
    }
    return [];
  };

  const onOpenChange = (keys) => {
    const latestOpenKey = keys.find((key) => openKeys.indexOf(key) === -1);
    setOpenKeys([latestOpenKey]);
  };
  const onSelectMenuItem = ({ key }) => {
    setSelectKeys([key]);
  };

  const processRefreshToken = () => {
    const expireTime = LocalStorageUtils.getTokenTimeout();
    const refToken = LocalStorageUtils.getRefreshToken();
    if (isLoggedIn && expireTime && refToken) {
      const currentTime = Date.now();
      const expired = currentTime > expireTime;
      // console.log('currentTime:', currentTime);
      // console.log('expireTime:', expireTime);
      // console.log('token expired:', expired);
      if (expired) {
        dispatch(refreshToken()).catch((err) => {
          dispatch(ExceptionUtils.handleException('Unauthorized', err));
        });
      }
    }
  };

  processRefreshToken();

  useEffect(() => {
    if (menus && menus.length > 0) {
      setOpenKeys(findOpenKeys(menus, location.pathname));
      setSelectKeys(findSelectKeys(menus, location.pathname));
    }
  }, []);

  return (
    <>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => toggle(value)}
        style={siderStyle}
        mode="inline"
      >
        <div className="brand">
          <a href="/">
            <img src={logo} draggable="false" alt="logo"></img>
            {!collapsed && <span>Ant Design</span>}
          </a>
        </div>
        <div className="ant-collapsed"></div>
        <Menu
          mode="inline"
          defaultSelectedKeys={selectKeys}
          defaultOpenKeys={openKeys}
          theme="dark"
          style={{
            flex: 1,
            minWidth: 0,
            marginTop: '20px'
          }}
          items={getMenus(menus)}
          onOpenChange={onOpenChange}
          selectedKeys={selectKeys}
          openKeys={openKeys}
          onClick={onSelectMenuItem}
        ></Menu>
      </Sider>
    </>
  );
};

Sidebar.propTypes = {
  toggle: PropTypes.func.isRequired,
  collapsed: PropTypes.bool.isRequired
};

export default Sidebar;
