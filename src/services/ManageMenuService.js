import { apiMasterEndpoint } from '@Configs/AppConfig';
import HttpUtils from '@Utils/HttpUtils';
const url = `${apiMasterEndpoint}/menu`;

const getConstant = async () => {
  return await HttpUtils.get(`${apiMasterEndpoint}/const/menu-manage`).then(
    (response) => response
  );
};

const getMenuById = async (id) => {
  return await HttpUtils.get(`${url}/${id}`).then((response) => response);
};

const searchMenu = async (
  condition,
  pageable = {
    sortBy: null,
    page: 0,
    size: 5,
    sortDirection: null
  }
) => {
  return await HttpUtils.post(`${url}/search`, {
    condition,
    pageable
  }).then((response) => response.data);
};

const addMenu = async (data) => {
  return await HttpUtils.post(`${url}/create`, {
    model: data
  }).then((response) => response.data);
};

const editMenu = async (data) => {
  return await HttpUtils.post(`${url}/update`, {
    model: data
  }).then((response) => response.data);
};

const deleteMenu = async (id) => {
  return await HttpUtils.post(`${url}/delete`, {
    id
  }).then((response) => response.data);
};

export default {
  getMenuById,
  searchMenu,
  addMenu,
  editMenu,
  deleteMenu,
  getConstant
};
