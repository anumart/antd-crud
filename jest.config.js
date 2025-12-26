/* eslint-disable no-undef */
const { resolve } = require('path');

module.exports = {
  verbose: true,
  setupFilesAfterEnv: [resolve(__dirname, 'src/configs/enzyme')],
  moduleNameMapper: {
    '@Configs(.*)$': resolve(__dirname, 'src/configs$1'),
    '@Constants(.*)$': resolve(__dirname, 'src/constants$1'),
    '@Actions(.*)$': resolve(__dirname, 'src/redux/actions$1'),
    '@Reducers(.*)$': resolve(__dirname, 'src/redux/reducers$1'),
    '@Services(.*)$': resolve(__dirname, 'src/services$1'),
    '@Screens(.*)$': resolve(__dirname, 'src/screens$1'),
    '@Routes(.*)$': resolve(__dirname, 'src/routes$1'),
    '@Components(.*)$': resolve(__dirname, 'src/components$1'),
    '@Utils(.*)$': resolve(__dirname, 'src/utils$1'),
    '@Assets(.*)$': resolve(__dirname, 'assets$1'),
    '@Locales(.*)$': resolve(__dirname, 'translates$1'),
    // '@Mockup(.*)$': resolve(__dirname, 'mock-ui$1'),
    '\\.(css|less)$': 'identity-obj-proxy'
  },
  transform: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      resolve(__dirname, 'src/test/Transforms/TransformFiles.js'),
    '^.+\\.js?$': 'babel-jest'
  }
};
