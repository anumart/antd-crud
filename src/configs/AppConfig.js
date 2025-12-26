export const apiAuthEndpoint = process.env.API_AUTH_ENDPOINT;
export const apiMasterEndpoint = process.env.API_MASTER_ENDPOINT;

export const contextRoot = process.env.CONTEXT_ROOT;
// export const contextPath = '/app';
// export const appContextPath = contextRoot + contextPath;
export const appContextPath = contextRoot;

export const appVersion = process.env.REACT_APP_APP_VERSION;

export const logger = (message, args) => {
  if (process.env.REACT_APP_DEBUGGER == 'true') {
    // eslint-disable-next-line no-console
    console.log(message, ...args);
  }
};
