import { ManageUserActions } from '@Constants/ActionTypes';
import ManageUserService from '@Services/ManageUserService';

export const initial = () => async (dispatch) => {
  //fetch constant
  //TODO get apptime from reducer
  const constants = await ManageUserService.getConstant();
  dispatch({
    type: ManageUserActions.INITIAL,
    payload: { constants: constants }
  });
};

export const clearSearchResult = () => async (dispatch) => {
  dispatch({
    type: ManageUserActions.CLEAR_SEARCH_USER
  });
};

export const searchUser = (criteria, pagination) => async (dispatch) => {
  console.log('ManageUserAction.searchUser->start');
  return await ManageUserService.searchUser(criteria, pagination)
    .then((data) => {
      console.log('ManageUserAction.searchUser->then', data);

      dispatch({
        type: ManageUserActions.SEARCH_USER,
        payload: {
          list: data.content,
          pagination: { ...data.pageable, totalElements: data.totalElements },
          criteria: criteria
        }
      });
      return Promise.resolve(data);
    })
    .catch((error) => {
      dispatch({
        type: ManageUserActions.CLEAR_SEARCH_USER
      });
      return Promise.reject(error);
    });
};

export const getUserById = (id) => async (dispatch) => {
  console.log('UserManagementAction.getUserForEdit->start');
  return await ManageUserService.getUserById(id)
    .then((data) => {
      console.log('UserManagementAction.getUserForEdit->then', data);

      dispatch({
        type: ManageUserActions.GET_USER,
        payload: data.model
      });
      return Promise.resolve(data);
    })
    .catch((error) => {
      dispatch({
        type: ManageUserActions.CLEAR_GET_USER
      });
      return Promise.reject(error);
    });
};

export const addUser = (userObj) => async (dispatch) => {
  console.log('UserManagementAction.addUser->start');
  return await ManageUserService.addUser(userObj).then((data) => {
    console.log('UserManagementAction.addUser->then', data);

    dispatch({
      type: ManageUserActions.ADD_USER,
      payload: data.model
    });
    return Promise.resolve(data);
  });
};

export const editUser = (userObj) => async (dispatch) => {
  console.log('UserManagementAction.editUser->start');
  return await ManageUserService.editUser(userObj).then((data) => {
    console.log('UserManagementAction.editUser->then', data);

    dispatch({
      type: ManageUserActions.EDIT_USER,
      payload: data.model
    });
    return Promise.resolve(data);
  });
};

export const clearSelectedUser = () => async (dispatch) => {
  dispatch({
    type: ManageUserActions.CLEAR_GET_USER
  });
};
