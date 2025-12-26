import React, { Suspense, useEffect } from 'react';
import { Route, Switch, Redirect } from 'react-router';
import { useDispatch } from 'react-redux';
import { connectedReduxRedirect } from 'redux-auth-wrapper/history4/redirect';
import { push, replace } from 'connected-react-router';
import { contextRoot, appContextPath } from '@Configs/AppConfig';
import Login from '@Screens/login';
import PageNotFound from '@Components/page-status/404';
import Dialog from '@Components/dialog';
import LoaderModal from '@Components/loader';
import LoaderUtils from '@Utils/LoaderUtils';
import AuthenticatedRoute from './AuthenticatedRoute';
import MockRoute from './MockRouteRoute';

const userIsNotAuthenticated = connectedReduxRedirect({
  // This sends the user either to the query param route if we have one, or to the landing page if none is specified and the user is already logged in
  redirectPath: appContextPath + '/dashboard',
  // This prevents us from adding the query parameter when we send the user away from the login page
  allowRedirectBack: false,
  // If selector is true, wrapper will not redirect
  // So if there is no user data, then we show the page
  authenticatedSelector: (state) => !state.AuthReducer.isLoggedIn,
  // A nice display name for this check
  wrapperDisplayName: 'UserIsNotAuthenticated',
  redirectAction: push
});

const userIsAuthenticated = connectedReduxRedirect({
  //redirectPath: contextRoot,
  redirectPath: () => {
    return contextRoot;
  },
  allowRedirectBack: false,
  authenticatedSelector: (state) => state.AuthReducer.isLoggedIn,
  wrapperDisplayName: 'UserIsAuthenticated',
  // This should be a redux action creator
  redirectAction: replace
});

const RootRoute = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(LoaderUtils.stop());
  });

  return (
    <Suspense fallback={<div className="page-loading">Page is Loading.</div>}>
      <Dialog />
      <LoaderModal />
      <Switch>
        <Route exact path="/">
          <Redirect to={contextRoot} />
        </Route>
        <Route
          exact
          path={contextRoot}
          component={userIsNotAuthenticated(Login)}
        />

        <Route
          path={appContextPath}
          component={userIsAuthenticated(AuthenticatedRoute)}
        />
        <Route path="/mockup_ui" component={MockRoute} />

        <Route component={PageNotFound} />
      </Switch>
    </Suspense>
  );
};

export default RootRoute;
