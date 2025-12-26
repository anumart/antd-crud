import { DashBoardActions } from '@Constants/ActionTypes';

const initialState = {
  dashboardList: []
};

export default function (state = initialState, action) {
  switch (action.type) {
    case DashBoardActions.SEARCH_DASH_BOARD:
      return {
        ...state,
        dashboardList: action.payload
      };
    default:
      return state;
  }
}
