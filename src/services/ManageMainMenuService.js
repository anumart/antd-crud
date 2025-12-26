import { apiMasterEndpoint } from '@Configs/AppConfig';
import HttpUtils from '@Utils/HttpUtils';

const resourceUrl = `${apiMasterEndpoint}/main-menu`;

const getConstant = async () => {
  return await HttpUtils.get(
    `${apiMasterEndpoint}/const/main-menu-manage`
  ).then((response) => response);
};

const getAll = async () => {
  return await HttpUtils.get(`${resourceUrl}/all`).then((response) => response);
};

const getById = (id) => {
  return HttpUtils.get(`${resourceUrl}/${id}`).then((response) => response);
};

const createMainMenu = (data) => {
  return HttpUtils.post(`${resourceUrl}/create`, {
    model: data
  }).then((response) => response.data);
};

const updateMainMenu = (data) => {
  return HttpUtils.post(`${resourceUrl}/update`, {
    model: data
  }).then((response) => response.data);
};
const sortMainMenu = (data) => {
  return HttpUtils.post(`${resourceUrl}/sort`, {
    list: data
  }).then((response) => response.data);
};

const deleteMainMenu = (id) => {
  return HttpUtils.post(`${resourceUrl}/delete`, {
    id
  }).then((response) => response.data);
};

export default {
  getAll,
  getById,
  createMainMenu,
  updateMainMenu,
  sortMainMenu,
  deleteMainMenu,
  getConstant
};
