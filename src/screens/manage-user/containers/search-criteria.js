import PropTypes from 'prop-types';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Form, Row, Col, Input, Select, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { searchUser, clearSearchResult } from '@Actions/ManageUserAction';
import LoaderUtils from '@Utils/LoaderUtils';
import ExceptionUtils from '@Utils/ExceptionUtils';
const { Option } = Select;

const SearchCriteria = ({ criteria, handleCriteria, initialCriteria }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();

  const { role, status } = useSelector(
    (state) => state.ManageUserReducer?.constants ?? {}
  );

  const renderRole = () => {
    if (role) {
      return role.map((item) => {
        return (
          <Option key={item.value} value={item.value}>
            {item.label}
          </Option>
        );
      });
    }
  };

  const renderStatus = () => {
    if (status) {
      return status.map((item, i) => {
        return (
          <Option key={'status-' + i} value={item.value}>
            {item.label}
          </Option>
        );
      });
    }
  };

  const doSearch = async () => {
    try {
      await dispatch(LoaderUtils.start());
      await dispatch(searchUser(criteria))
        .catch((err) => {
          dispatch(ExceptionUtils.handleException('Search', err));
        })
        .finally(() => {
          dispatch(LoaderUtils.stop());
        });
    } catch (e) {
      message.error(e);
    }
  };

  const doCancel = async () => {
    try {
      await form.resetFields();
      await dispatch(LoaderUtils.start());
      await dispatch(clearSearchResult())
        .then(() => {
          handleCriteria({ ...initialCriteria });
        })
        .catch((err) => {
          dispatch(ExceptionUtils.handleException('Cancel', err));
        })
        .finally(() => {
          dispatch(LoaderUtils.stop());
        });
    } catch (e) {
      message.error(e);
    }
  };

  return (
    <>
      <Row>
        <Col span={24}>
          <Form
            form={form}
            layout={'vertical'}
            name="advanced_search"
            className="ant-advanced-search-form"
          >
            <Row gutter={[16, 16]}>
              <Col span={6}>
                <Form.Item
                  label="Keyword"
                  labelCol={{ span: 24 }}
                  wrapperCol={{ span: 24 }}
                  name="wordSearch"
                >
                  <Input
                    autoComplete="off"
                    placeholder="Main Menu, Menu Name, URL"
                    maxLength={50}
                    onChange={(e) => {
                      handleCriteria({
                        ...criteria,
                        wordSearch: e.target.value
                      });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={4}>
                <Form.Item
                  label="RoleId"
                  name="role"
                  labelCol={{ span: 24 }}
                  wrapperCol={{ span: 24 }}
                >
                  <Select
                    getPopupContainer={(trigger) => trigger.parentNode}
                    showSearch
                    allowClear
                    placeholder="Select status"
                    optionFilterProp="children"
                    onChange={(value) =>
                      handleCriteria({
                        ...criteria,
                        roleId: value
                      })
                    }
                  >
                    {renderRole()}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={4}>
                <Form.Item
                  label="Status"
                  name="active"
                  labelCol={{ span: 24 }}
                  wrapperCol={{ span: 24 }}
                >
                  <Select
                    getPopupContainer={(trigger) => trigger.parentNode}
                    showSearch
                    allowClear
                    placeholder="Select status"
                    optionFilterProp="children"
                    onChange={(value) =>
                      handleCriteria({
                        ...criteria,
                        active: value
                      })
                    }
                  >
                    {renderStatus()}
                  </Select>
                </Form.Item>
              </Col>
              <Col
                xl={{ span: 10, order: 3 }}
                xxl={{ span: 8, order: 4 }}
                style={{ paddingTop: 26 }}
              >
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<SearchOutlined />}
                  onClick={doSearch}
                >
                  Search
                </Button>
                <Button
                  color="danger"
                  variant="solid"
                  style={{ margin: '0 8px' }}
                  onClick={doCancel}
                >
                  Clear
                </Button>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
    </>
  );
};

SearchCriteria.propTypes = {
  criteria: PropTypes.object.isRequired,
  handleCriteria: PropTypes.func.isRequired,
  initialCriteria: PropTypes.object.isRequired
};
export default SearchCriteria;
