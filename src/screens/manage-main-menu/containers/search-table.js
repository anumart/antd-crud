import PropTypes from 'prop-types';
import React, { useEffect, useState, useContext, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Tag,
  Card,
  notification,
  Col,
  Empty,
  Table,
  Button,
  Modal,
  message
} from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  HolderOutlined,
  PlusOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import LoaderUtils from '@Utils/LoaderUtils';
import {
  sortMainMenu,
  deleteMainMenu,
  getAll
} from '@Actions/ManageMainMenuAction';
import ExceptionUtils from '@Utils/ExceptionUtils';
import { DndContext } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const RowContext = React.createContext({});
const DragHandle = () => {
  const { setActivatorNodeRef, listeners } = useContext(RowContext);
  return (
    <Button
      type="text"
      size="small"
      icon={<HolderOutlined />}
      style={{ cursor: 'move' }}
      ref={setActivatorNodeRef}
      {...listeners}
    />
  );
};
const initData = {
  id: null,
  label: null,
  orderNo: null,
  active: true,
  icon: null,
  url: null
};

const SearchTable = ({ handleOpenModalForm }) => {
  const dispatch = useDispatch();
  const searchResult = useSelector(
    (state) => state.ManageMainMenuReducer?.searchResult
  );
  const [dataSource, setDataSource] = useState(
    searchResult && searchResult.length
      ? searchResult.map((data, index) => {
          return { index: index, ...data };
        })
      : []
  );

  const onOpenModalForm = (row) => {
    handleOpenModalForm(row);
  };

  //========= Event of table =========
  const onDragEnd = async ({ active, over }) => {
    if (active.id !== over?.id) {
      try {
        await dispatch(LoaderUtils.start());

        const oldIndex = dataSource.findIndex(
          (record) => record.index === active?.id
        );
        const newIndex = dataSource.findIndex(
          (record) => record.index === over?.id
        );
        //Move the data in array.
        let newData = arrayMove(
          [].concat(dataSource),
          oldIndex,
          newIndex
        ).filter((el) => !!el);

        //Adjust order number with condition.
        const isMoveDown = oldIndex < newIndex ? true : false;
        if (isMoveDown) {
          // Move down
          console.log(
            `Move down: {oldIndex: ${oldIndex}, newIndex: ${newIndex}}`
          );
          let payload = [];
          for (let i = 0; i < newData.length; i++) {
            if (i >= oldIndex && i <= newIndex) {
              newData[i].orderNo = i + 1;
              payload.push(newData[i]);
            }
          }
          await dispatch(sortMainMenu(payload)).then(() => {
            notification.success({
              message: 'Success',
              description: 'The data has been saved.'
            });
          });
        } else {
          // Move up
          console.log(
            `Move up: {oldIndex: ${oldIndex}, newIndex: ${newIndex}}`
          );
          let payload = [];
          for (let i = 0; i < newData.length; i++) {
            if (i >= newIndex && i <= oldIndex) {
              newData[i].orderNo = i + 1;
              payload.push(newData[i]);
            }
          }
          await dispatch(sortMainMenu(payload)).then(() => {
            notification.success({
              message: 'Success',
              description: 'The data has been saved.'
            });
          });
        }
        await dispatch(LoaderUtils.stop());
      } catch (e) {
        await dispatch(LoaderUtils.stop());
        dispatch(ExceptionUtils.handleException('Sort Main Menu', e));
        message.error(e);
      }
    }
  };

  const Row = (props) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      setActivatorNodeRef,
      transform,
      transition,
      isDragging
      // eslint-disable-next-line react/prop-types
    } = useSortable({ id: props['data-row-key'] });
    const style = {
      // eslint-disable-next-line react/prop-types
      ...props.style,
      transform: CSS.Translate.toString(transform),
      transition,
      ...(isDragging ? { position: 'relative', zIndex: 9999 } : {})
    };
    const contextValue = useMemo(
      () => ({ setActivatorNodeRef, listeners }),
      [setActivatorNodeRef, listeners]
    );
    return (
      <RowContext.Provider value={contextValue}>
        <tr {...props} ref={setNodeRef} style={style} {...attributes} />
      </RowContext.Provider>
    );
  };

  const doDeleteMainMenu = async (menu) => {
    Modal.confirm({
      title: 'Are you sure to delete this?',
      icon: <ExclamationCircleOutlined />,
      width: 520,
      content: (
        <div>
          <p>
            Once the menu was bound to any actions this will be set as inactive,
            or otherwise this menu will be terminated and could not be undone.
          </p>
        </div>
      ),
      async onOk() {
        await dispatch(LoaderUtils.start());

        try {
          await dispatch(deleteMainMenu(menu.id)).then(() => {
            dispatch(getAll()).then(() => {
              message.success('Delete menu complete!');
            });
          });
        } catch (err) {
          dispatch(
            ExceptionUtils.handleException('Delete Main Menu by Id ', err)
          );
        } finally {
          dispatch(LoaderUtils.stop());
        }
      },
      okText: 'Confirm',
      cancelText: 'Cancel'
    });
  };
  const columns = [
    {
      key: 'sort',
      title: 'Sort',
      dataIndex: 'sort',
      width: 50,
      // className: 'drag-visible',
      render: () => <DragHandle />
    },
    {
      key: 'orderNo',
      title: 'Order No.',
      width: 80,
      dataIndex: 'orderNo'
      // className: 'drag-visible'
    },
    {
      key: 'label',
      title: 'Menu Name',
      width: 300,
      dataIndex: 'label'
      // className: 'drag-visible'
    },
    {
      key: 'url',
      title: 'Url',
      width: 300,
      dataIndex: 'url'
      // className: 'drag-visible'
    },
    {
      key: 'icon',
      title: 'Icon',
      dataIndex: 'icon'
      // className: 'drag-visible'
    },
    {
      key: 'active',
      title: 'Status',
      width: 80,
      dataIndex: 'active',
      render: (text, record) =>
        record.active ? <Tag color="green">Active</Tag> : <Tag>Inactive</Tag>
    },
    {
      key: 'edit',
      title: '',
      fixed: 'right',
      width: 30,
      render: (data) => {
        return (
          <a onClick={() => onOpenModalForm(data)}>
            <EditOutlined />
          </a>
        );
      }
    },
    {
      title: '',
      key: 'operation',
      fixed: 'right',
      width: 20,
      render: (data) => {
        return (
          <a onClick={() => doDeleteMainMenu(data)}>
            <DeleteOutlined style={{ color: '#ff5f5f' }} />
          </a>
        );
      }
    }
  ];

  useEffect(() => {
    console.log('in useEffect');

    const mainMenuList =
      searchResult && searchResult.length
        ? searchResult.map((data, index) => {
            return { index: index, ...data };
          })
        : [];
    setDataSource(mainMenuList);
  }, [searchResult]);

  return (
    <>
      <Card
        key="Result"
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
        {searchResult && searchResult.length ? (
          <DndContext
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={onDragEnd}
          >
            <SortableContext
              items={dataSource.map((i) => i.index)}
              strategy={verticalListSortingStrategy}
            >
              <Table
                components={{ body: { row: Row } }}
                columns={columns}
                dataSource={dataSource}
                pagination={false}
                rowKey="index"
                scroll={{ x: 'max-content' }}
                sticky
                size="middle"
              />
            </SortableContext>
          </DndContext>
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
    </>
  );
};
SearchTable.propTypes = {
  handleOpenModalForm: PropTypes.func.isRequired
};
export default SearchTable;
