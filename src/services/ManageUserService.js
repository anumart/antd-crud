import { apiMasterEndpoint } from '@Configs/AppConfig';
import HttpUtils from '@Utils/HttpUtils';
const url = `${apiMasterEndpoint}/user`;

const getConstant = async () => {
  return await HttpUtils.get(`${apiMasterEndpoint}/const/user-manage`).then(
    (response) => response
  );
};

const getUserById = async (id) => {
  return await HttpUtils.get(`${url}/${id}`).then((response) => response);
};

const searchUser = async (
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

const addUser = async (data) => {
  //for mockup with fixer service with pwd
  return await HttpUtils.post(`${url}/create`, {
    model: data
  }).then((response) => response.data);
};

const editUser = async (data) => {
  return await HttpUtils.post(`${url}/update`, {
    model: data
  }).then((response) => response.data);
};

const deleteUser = async (id) => {
  return await HttpUtils.post(`${url}/delete`, {
    id
  }).then((response) => response.data);
};

export default {
  getUserById,
  searchUser,
  addUser,
  editUser,
  deleteUser,
  getConstant
};
