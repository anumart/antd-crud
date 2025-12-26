import { createStore } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import thunk from 'redux-thunk';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web

import { createBrowserHistory } from 'history';
import { applyMiddleware, compose } from 'redux';
import { routerMiddleware } from 'connected-react-router';
import { composeWithDevTools } from 'redux-devtools-extension';

import createRootReducer from '@Reducers';

export const history = createBrowserHistory();

const persistConfig = {
  key: 'root',
  storage
};

const middleware = [thunk, routerMiddleware(history)];
const enhancers = [...middleware];
let composedEnhancers;
if (process.env.NODE_ENV !== 'production') {
  composedEnhancers = composeWithDevTools(applyMiddleware(...enhancers));
} else {
  composedEnhancers = compose(applyMiddleware(...enhancers));
}
const persistedReducer = persistReducer(persistConfig, (state, action) =>
  createRootReducer(state, action, history)
);

export default function configureStore(preloadedState = {}) {
  let store = createStore(persistedReducer, preloadedState, composedEnhancers);
  let persistor = persistStore(store);
  return { store, history, persistor };
}
