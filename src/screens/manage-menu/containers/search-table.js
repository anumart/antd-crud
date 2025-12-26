import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { Tag, Card, Row, Col, Empty, Table, Button } from 'antd';
import { IconTypes } from '@Constants/IconTypes';
import { message } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { searchMenu } from '@Actions/ManageMenuAction';
import ExceptionUtils from '@Utils/ExceptionUtils';

const SearchTable = ({ handleOpenModalForm, initData }) => {
  const dispatch = useDispatch();
  const searchResult = useSelector(
    (state) => state.ManageMenuReducer?.searchResult
  );

  const pagination = useSelector(
    (state) => state.ManageMenuReducer?.pagination
  );
  const criteria = useSelector((state) => state.ManageMenuReducer?.criteria);
  const [loading, setLoading] = useState(false);

  const onOpenModalForm = (row) => {
    handleOpenModalForm(row);
  };

  const handleTableChange = async (newPagination, filters, sorter) => {
    try {
      // await dispatch(LoaderUtils.start());
      await setLoading(true);
      setTimeout(async () => {
        const pageable = {
          sortBy: sorter?.columnKey,
          page: newPagination.current - 1,
          size: newPagination.pageSize,
          sortDirection: sorter?.order === 'descend' ? 'DESC' : 'ASC'
        };
        await dispatch(
          searchMenu(
            {
              ...criteria,
              active: !criteria.active ? null : criteria.active
            },
            pageable
          )
        )
          .catch((err) => {
            console.log(err);
            dispatch(ExceptionUtils.handleException('Search', err));
          })
          .finally(() => {
            setLoading(false);
            // dispatch(LoaderUtils.stop());
          });
      }, 10);
    } catch (e) {
      message.error(e);
    }
  };

  const columns = [
    {
      key: 'main_menu_label',
      title: 'Main Menu',
      dataIndex: 'mainMenuLabel',
      width: 100,
      fixed: 'left',
      sorter: (a, b) => a.mainMenuLabel.localeCompare(b.mainMenuLabel),
      sortDirections: ['descend', 'ascend']
    },
    {
      key: 'label',
      title: 'Menu Name',
      // dataIndex: 'label',
      width: 100,
      sorter: (a, b) => a.label.localeCompare(b.label),
      sortDirections: ['descend', 'ascend'],
      render: (data) => {
        return (
          <span>
            {IconTypes[data.icon]} {data.label}
          </span>
        );
      }
    },
    {
      key: 'url',
      title: 'Url',
      dataIndex: 'url',
      width: 100,
      sorter: (a, b) => a.url.localeCompare(b.url),
      sortDirections: ['descend', 'ascend']
    },
    {
      key: 'order_no',
      title: 'OrderNo',
      dataIndex: 'orderNo',
      width: 80,
      sorter: (a, b) => a.orderNo - b.orderNo,
      sortDirections: ['descend', 'ascend']
    },
    {
      key: 'active',
      title: 'Active',
      width: 80,
      sorter: (a, b) => a.active.localeCompare(b.active),
      sortDirections: ['descend', 'ascend'],
      render: (data) => {
        return data.active ? (
          <Tag color="green">Active</Tag>
        ) : (
          <Tag color="magenta">Inactive</Tag>
        );
      }
    },
    {
      key: 'created_date',
      title: 'Created Date',
      dataIndex: 'createdDate',
      width: 100,
      sorter: (a, b) => new Date(a.createdDate) - new Date(b.createdDate),
      sortDirections: ['descend', 'ascend']
    },
    {
      key: 'modified_date',
      title: 'Modified Date',
      dataIndex: 'modifiedDate',
      width: 100,
      sorter: (a, b) => new Date(a.modifiedDate) - new Date(b.modifiedDate),
      sortDirections: ['descend', 'ascend']
    },
    {
      title: 'Action',
      key: 'operation',
      width: 80,
      fixed: 'right',
      render: (data) => {
        return (
          <>
            <Button
              variant="text"
              color="cyan"
              onClick={() => onOpenModalForm(data)}
            >
              <EditOutlined />
            </Button>
            <Button variant="text" color="danger">
              <DeleteOutlined />
            </Button>
          </>
        );
      }
    }
  ];
  return (
    <Card
      title="Result"
      extra={
        <>
          <Button
            color="purple"
            variant="outlined"
            icon={<PlusOutlined />}
            style={{ margin: '0 8px' }}
            onClick={() => onOpenModalForm(initData)}
          >
            Add
          </Button>
        </>
      }
      style={{
        width: '100%',
        padding: '0 !important'
      }}
    >
      {searchResult && searchResult.length > 0 ? (
        <Row>
          <Col span={24}>
            <Table
              columns={columns}
              dataSource={searchResult}
              loading={loading}
              rowKey={(record) => record.id}
              scroll={{ x: 'max-content' }}
              sticky
              size="middle"
              pagination={{
                current: pagination.pageNumber + 1,
                pageSize: pagination.pageSize,
                total: pagination.totalElements,
                // ส่วนที่เพิ่มเข้ามาเพื่อแสดงจำนวน Record
                showTotal: (total, range) =>
                  `แสดง ${range[0]}-${range[1]} จากทั้งหมด ${total} รายการ`
                // showSizeChanger: true
              }}
              onChange={handleTableChange}
            />
          </Col>
        </Row>
      ) : (
        <Row>
          <Col span={24}>
            <div className="search-result-empty">
              <Empty
                description={
                  <span>
                    Please enter search criteria above
                    <br /> to see search result.
                  </span>
                }
                className="search-result-empty"
              ></Empty>
            </div>
          </Col>
        </Row>
      )}
    </Card>
  );
};

SearchTable.propTypes = {
  handleOpenModalForm: PropTypes.func.isRequired,
  initData: PropTypes.object.isRequired
};

export default SearchTable;
