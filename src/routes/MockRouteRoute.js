import React, { Suspense } from 'react';
import { Route, Switch } from 'react-router';
import DashBoard from './../../mock-ui/dash-board';
import LoginPage from './../../mock-ui/login';
import RegisterPage from './../../mock-ui/register';
import CustomerPage from './../../mock-ui/customer';
import MockupLayout from './../../mock-ui/layout/MockupLayout';

const MockRoute = () => {
  return (
    <Suspense fallback={<div className="page-loading">Page is Loading.</div>}>
      <Switch>
        <Route exact path="/mockup_ui/login" component={LoginPage}></Route>
        <Route
          exact
          path="/mockup_ui/register"
          component={RegisterPage}
        ></Route>

        <MockupLayout>
          <Route
            exact
            path="/mockup_ui/dashboard"
            component={DashBoard}
          ></Route>
          <Route
            exact
            path="/mockup_ui/customer"
            component={CustomerPage}
          ></Route>
        </MockupLayout>
      </Switch>
    </Suspense>
  );
};

export default MockRoute;
