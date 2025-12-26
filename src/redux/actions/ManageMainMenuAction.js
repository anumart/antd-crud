import { ManageMainMenuActions } from '@Constants/ActionTypes';
import ManageMainMenuService from '@Services/ManageMainMenuService';

export const initial = () => async (dispatch) => {
  // dispatch({
  //   type: ManageMainMenuActions.INITIAL
  // });
  // return Promise.resolve();
  const constants = await ManageMainMenuService.getConstant();
  dispatch({
    type: ManageMainMenuActions.INITIAL,
    payload: { constants: constants }
  });
};

export const clearSearchResult = () => async (dispatch) => {
  dispatch({
    type: ManageMainMenuActions.CLEAR_SEARCH
  });
};

export const getAll = () => async (dispatch) => {
  console.log('ManageMainMenuAction.getAll->start');
  return await ManageMainMenuService.getAll()
    .then((data) => {
      console.log('ManageMainMenuAction.getAll->then', data);

      dispatch({
        type: ManageMainMenuActions.SEARCH,
        payload: {
          list: data?.list ?? []
        }
      });
      return Promise.resolve(data);
    })
    .catch((error) => {
      dispatch({
        type: ManageMainMenuActions.CLEAR_SEARCH
      });
      return Promise.reject(error);
    });
};

export const getById = (id) => async (dispatch) => {
  console.log('ManageMainMenuAction.getById->start');
  return await ManageMainMenuService.getById(id)
    .then((data) => {
      console.log('ManageMainMenuAction.getById->then', data);

      dispatch({
        type: ManageMainMenuActions.GET,
        payload: data.model
      });
      return Promise.resolve(data);
    })
    .catch((error) => {
      dispatch({
        type: ManageMainMenuActions.CLEAR_GET
      });
      return Promise.reject(error);
    });
};

export const deleteMainMenu = (id) => async (dispatch) => {
  console.log('ManageMainMenuAction.deleteMainMenu->start');
  return await ManageMainMenuService.deleteMainMenu(id)
    .then(async (data) => {
      console.log('ManageMainMenuAction.deleteMainMenu->then', data);
      await ManageMainMenuService.getAll()
        .then((data) => {
          console.log('ManageMainMenuAction.getAll->then', data);

          dispatch({
            type: ManageMainMenuActions.SEARCH,
            payload: {
              list: data.list
            }
          });
          return Promise.resolve(data);
        })
        .catch((error) => {
          dispatch({
            type: ManageMainMenuActions.CLEAR_SEARCH
          });
          return Promise.reject(error);
        });
    })
    .catch((error) => {
      dispatch({
        type: ManageMainMenuActions.CLEAR_GET
      });
      return Promise.reject(error);
    });
};

export const addMainMenu = (mainMenuObj) => async (dispatch) => {
  console.log('ManageMainMenuAction.createMainMenu->start');
  return await ManageMainMenuService.createMainMenu(mainMenuObj).then(
    (data) => {
      console.log('ManageMainMenuAction.createMainMenu->then', data);

      dispatch({
        type: ManageMainMenuActions.ADD,
        payload: {
          list: data.list
        }
      });
      return Promise.resolve(data);
    }
  );
};

export const editMainMenu =
  (mainMenuObj, mainMenuArray) => async (dispatch) => {
    console.log('ManageMainMenuAction.updateMainMenu->start');
    return await ManageMainMenuService.updateMainMenu(
      mainMenuObj,
      mainMenuArray
    ).then((data) => {
      console.log('ManageMainMenuAction.updateMainMenu->then', data);

      dispatch({
        type: ManageMainMenuActions.EDIT,
        payload: {
          list: data.list
        }
      });
      return Promise.resolve(data);
    });
  };

export const sortMainMenu = (mainMenuArray) => async (dispatch) => {
  console.log('ManageMainMenuAction.sortMainMenu->start');
  return await ManageMainMenuService.sortMainMenu(mainMenuArray).then(
    (data) => {
      console.log('ManageMainMenuAction.sortMainMenu->then', data);

      dispatch({
        type: ManageMainMenuActions.SORT,
        payload: {
          list: data.list
        }
      });
      return Promise.resolve(data);
    }
  );
};

export const clearSelectedUser = () => async (dispatch) => {
  dispatch({
    type: ManageMainMenuActions.CLEAR_GET
  });
};
