import React from 'react';
import { Provider } from 'react-redux';
import { ConnectedRouter } from 'connected-react-router';
import { PersistGate } from 'redux-persist/integration/react';
import configureStore, { history } from '@Configs/configureStore';
import RootRoute from '@Routes/RootRoute';
import { ConfigProvider } from 'antd';

const { store, persistor } = configureStore();

const App = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <ConnectedRouter history={history}>
        <ConfigProvider>
          <RootRoute />
        </ConfigProvider>
      </ConnectedRouter>
    </PersistGate>
  </Provider>
);

export default App;
