import { createStore, applyMiddleware } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import thunk from 'redux-thunk';
import rootReducer from '@Reducers';

const logger = (store) => (next) => (action) => {
  //   console.group(action.type);
  console.log('current state', store.getState());
  console.log('dispatching', action);
  const result = next(action);
  console.log('next state', store.getState());
  //   console.groupEnd(action.type);
  return result;
};

const middleware = [thunk, logger];

const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(...middleware))
);

export default store;
