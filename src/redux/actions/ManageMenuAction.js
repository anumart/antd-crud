import { ManageMenuActions } from '@Constants/ActionTypes';
import ManageMenuService from '@Services/ManageMenuService';

export const initial = () => async (dispatch) => {
  //fetch constant
  //TODO get apptime from reducer
  const constants = await ManageMenuService.getConstant();
  dispatch({
    type: ManageMenuActions.INITIAL,
    payload: { constants: constants }
  });
};

export const clearSearchResult = () => async (dispatch) => {
  dispatch({
    type: ManageMenuActions.CLEAR_SEARCH_MENU
  });
};

export const searchMenu = (criteria, pagination) => async (dispatch) => {
  console.log('ManageMenuAction.searchMenu->start');
  return await ManageMenuService.searchMenu(criteria, pagination)
    .then((data) => {
      console.log('ManageMenuAction.searchMenu->then', data);

      dispatch({
        type: ManageMenuActions.SEARCH_MENU,
        payload: {
          pagination: { ...data.pageable, totalElements: data.totalElements },
          list: data.content,
          criteria: criteria
        }
      });
      return Promise.resolve(data);
    })
    .catch((error) => {
      dispatch({
        type: ManageMenuActions.CLEAR_SEARCH_MENU
      });
      return Promise.reject(error);
    });
};

export const getMenuById = (id) => async (dispatch) => {
  console.log('ManageMenuService.getMenuById->start');
  return await ManageMenuService.getMenuById(id)
    .then((data) => {
      console.log('ManageMenuService.getMenuById->then', data);

      dispatch({
        type: ManageMenuActions.GET_MENU,
        payload: data.model
      });
      return Promise.resolve(data);
    })
    .catch((error) => {
      dispatch({
        type: ManageMenuActions.CLEAR_GET_MENU
      });
      return Promise.reject(error);
    });
};

export const addMenu = (obj) => async (dispatch) => {
  console.log('ManageMenuService.addMenu->start');
  return await ManageMenuService.addMenu(obj).then((data) => {
    console.log('ManageMenuService.addMenu->then', data);

    dispatch({
      type: ManageMenuActions.ADD_MENU,
      payload: data.model
    });
    return Promise.resolve(data);
  });
};

export const editMenu = (obj) => async (dispatch) => {
  console.log('ManageMenuService.editMenu->start');
  return await ManageMenuService.editMenu(obj).then((data) => {
    console.log('ManageMenuService.editMenu->then', data);

    dispatch({
      type: ManageMenuActions.EDIT_MENU,
      payload: data.model
    });
    return Promise.resolve(data);
  });
};

export const clearSelectedMenu = () => async (dispatch) => {
  dispatch({
    type: ManageMenuActions.CLEAR_GET_MENU
  });
};
