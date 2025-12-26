module.exports = {
  env: {
    node: true,
    commonjs: true,
    browser: true,
    es6: true,
    jest: true
  },
  extends: [
    // 'airbnb',
    // 'airbnb/hooks',
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:prettier/recommended'
  ],
  overrides: [],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    project: 'jsconfig.json'
  },
  plugins: ['react-hooks', 'react'],
  rules: {
    // 'prettier/prettier': 0,
    'no-console': [
      'error',
      {
        allow:
          process.env.NODE_ENV === 'production' ? ['error'] : ['error', 'log']
        // ['error', 'log']
      }
    ],
    // 'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    'no-undefined': 'off',
    'react/jsx-uses-react': 'warn',
    'react/jsx-uses-vars': ['error'],
    'react/prop-types': [
      'error',
      {
        ignore: [
          't',
          'form',
          'doExceptionHandler',
          'doShowLoading',
          'doHideLoading'
        ]
      }
    ],
    // 'react/require-default-props': ['error'],
    'react/jsx-no-bind': ['error', { allowArrowFunctions: true }],
    'react/display-name': 'off',
    'react-hooks/rules-of-hooks': 'error',
    'no-const-assign': 'warn',
    'no-this-before-super': 'warn',
    'no-undef': 'warn',
    'no-unreachable': 'warn',
    'no-unused-vars': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
    'constructor-super': 'warn',
    'valid-typeof': 'warn',
    'no-useless-escape': 'off',
    strict: 0,
    experimentalDecorators: 0,
    semi: ['error', 'always', { omitLastInOneLineBlock: true }]
  },
  settings: {
    react: {
      version: 'detect'
    }
  }
};
