import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Tag, Card, Row, Col, Empty, Table, Button } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import ExceptionUtils from '@Utils/ExceptionUtils';
import { message } from 'antd';
import { searchUser } from '@Actions/ManageUserAction';

const initData = {
  userId: null,
  username: null,
  password: null,
  firstName: null,
  lastName: null,
  role: null
};

const SearchTable = ({ handleOpenModalForm }) => {
  const dispatch = useDispatch();
  const searchResult = useSelector(
    (state) => state.ManageUserReducer?.searchResult
  );

  const pagination = useSelector(
    (state) => state.ManageUserReducer?.pagination
  );
  const criteria = useSelector((state) => state.ManageUserReducer?.criteria);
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
          searchUser(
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
      key: 'username',
      title: 'Username',
      dataIndex: 'username',
      width: 100,
      fixed: 'left',
      sorter: (a, b) => a.username - b.username,
      sortDirections: ['descend', 'ascend']
      //   render: (data) => {
      //     return <span className="extrabold-text">{data.username}</span>;
      //   }
    },
    {
      key: 'first_name',
      title: 'Name',
      width: 100,
      sorter: (a, b) => a.firstName - b.firstName,
      sortDirections: ['descend', 'ascend'],
      render: (data) => {
        return data.firstName + ' ' + data.lastName;
      }
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      width: 100,
      sorter: (a, b) => a.email - b.email,
      sortDirections: ['descend', 'ascend']
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'roleName',
      width: 100,
      sorter: (a, b) => a.roleName - b.roleName,
      sortDirections: ['descend', 'ascend']
    },
    {
      key: 'active',
      title: 'Active',
      width: 80,
      sorter: (a, b) => a.active - b.active,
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
      sorter: (a, b) => a.createdDate - b.createdDate,
      sortDirections: ['descend', 'ascend']
    },
    {
      key: 'modified_date',
      title: 'Modified Date',
      dataIndex: 'modifiedDate',
      width: 100,
      sorter: (a, b) => a.modifiedDate - b.modifiedDate,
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
          <Button color="danger" variant="outlined" icon={<DeleteOutlined />}>
            Delete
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
              rowKey={(record) => record.id}
              scroll={{ x: 'max-content' }}
              sticky
              size="middle"
              loading={loading}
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
  handleOpenModalForm: PropTypes.func.isRequired
};
export default SearchTable;
