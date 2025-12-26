import { LoaderActions } from '@Constants/ActionTypes';

const initialState = {
  isLoading: false
};

export default function (state = initialState, action) {
  switch (action.type) {
    case LoaderActions.START:
      return {
        ...state,
        isLoading: true
      };
    case LoaderActions.STOP:
      return {
        ...state,
        isLoading: false
      };
    default:
      return state;
  }
}
