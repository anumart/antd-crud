import React, { Suspense } from 'react';
import { Route, Switch } from 'react-router';
import { appContextPath } from '@Configs/AppConfig';
import AuthenticatedLayout from '@Components/layout/AuthenticatedLayout';

import DashBoard from '@Screens/dash-board';
import ManageUser from '@Screens/manage-user';
import ManageMainMenu from '@Screens/manage-main-menu';
import ManageMenu from '@Screens/manage-menu';

const AuthenticatedRoute = () => {
  return (
    <AuthenticatedLayout>
      <Suspense fallback={<div className="page-loading">Page is Loading.</div>}>
        <Switch>
          <Route
            exact
            path={`${appContextPath}/dashboard`}
            component={DashBoard}
          ></Route>
          <Route
            exact
            path={`${appContextPath}/manage-user`}
            component={ManageUser}
          ></Route>
          <Route
            exact
            path={`${appContextPath}/manage-main-menu`}
            component={ManageMainMenu}
          ></Route>
          <Route
            exact
            path={`${appContextPath}/manage-menu`}
            component={ManageMenu}
          ></Route>
        </Switch>
      </Suspense>
    </AuthenticatedLayout>
  );
};

export default AuthenticatedRoute;
