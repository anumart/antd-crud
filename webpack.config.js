const { resolve } = require('path');
const webpack = require('webpack');
const WebpackDevServer = require('webpack-dev-server');
const TerserPlugin = require('terser-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const Dotenv = require('dotenv-webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ESLintPlugin = require('eslint-webpack-plugin');

const DIST_DIR = resolve(__dirname, 'dist');
const SRC_DIR = resolve(__dirname, 'src');

module.exports = (env, { mode }) => {
  const isProdMode = mode === 'production';

  function getMinimizerList() {
    if (isProdMode) {
      return [
        new TerserPlugin({
          terserOptions: {
            // compress: true
            // format: {
            //   comments: false
            // },
            compress: {
              drop_console: true,
              drop_debugger: true
            }
          },
          extractComments: true,
          parallel: true
        }),
        // new TerserPlugin(),
        new CssMinimizerPlugin()
      ];
    }
    return [];
  }

  function getPluginList() {
    const dotEnvPlugin = new Dotenv({ path: env.ENV_FILE || './.env' });
    const progressPlugin = new webpack.ProgressPlugin();
    const htmlWebpackPlugin = new HtmlWebpackPlugin({
      title: 'Antd Demo',
      inject: false,
      // hash: true,
      template: `${SRC_DIR}/index.html`,
      // favicon: ASSETS_DIR + '/favicon/favicon.ico',
      open: process.platform === 'win32' ? 'chrome' : 'Google Chrome',
      chunks: 'all'
    });

    if (isProdMode) {
      const miniCssExtractPlugin = new MiniCssExtractPlugin({
        filename: '[name].[chunkhash].css',
        chunkFilename: '[id].[chunkhash].css'
      });

      // Build with Production Mode
      return [
        dotEnvPlugin,
        progressPlugin,
        miniCssExtractPlugin,
        htmlWebpackPlugin
      ];
    }

    const eslintPlugin = new ESLintPlugin({
      // cache: true,
      // cacheLocation: resolve(__dirname, '.temp_cache', 'eslint-cache'),
      extensions: ['js', 'jsx'],
      failOnError: true,
      failOnWarning: isProdMode
      // fix: true
    });

    // Run with Develop Mode
    return [dotEnvPlugin, progressPlugin, htmlWebpackPlugin, eslintPlugin];
  }

  return {
    entry: `${SRC_DIR}/index.js`,
    output: {
      filename: `[name].[chunkhash].js`,
      chunkFilename: `[id].[chunkhash].js`,
      path: `${DIST_DIR}/`,
      publicPath: '/',
      clean: true
    },
    module: {
      rules: [
        {
          test: /\.(ts|js)x?$/,
          exclude: /node_modules/,
          use: [
            {
              loader: 'babel-loader',
              options: {
                presets: ['@babel/preset-env', '@babel/preset-react']
              }
            }
          ]
        },
        {
          test: /\.css$/,
          use: isProdMode
            ? [MiniCssExtractPlugin.loader, 'css-loader']
            : ['style-loader', 'css-loader']
        },
        {
          test: /\.(woff(2)?|ttf|eot)(\?v=\d+\.\d+\.\d+)?$/,
          use: [
            {
              loader: 'file-loader',
              options: {
                name: '[name].[ext]',
                outputPath: 'assets/fonts/'
              }
            }
          ]
        },
        {
          test: /\.(svg|jpe?g|png|gif|ico)$/,
          exclude: /node_modules/,
          use: {
            loader: 'file-loader',
            options: {
              name: '[name]-[hash:8].[ext]',
              outputPath: 'assets/images/'
            }
          }
        },
        {
          test: /\.(pdf)$/,
          exclude: /node_modules/,
          use: {
            loader: 'file-loader',
            options: {
              name: '[name].[ext]',
              outputPath: 'assets/doc/'
            }
          }
        }
      ]
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.js', '.jsx'],
      alias: {
        '@Configs': resolve(__dirname, 'src/configs'),
        '@Routes': resolve(__dirname, 'src/routes'),
        '@Constants': resolve(__dirname, 'src/constants'),
        '@Actions': resolve(__dirname, 'src/redux/actions'),
        '@Reducers': resolve(__dirname, 'src/redux/reducers'),
        '@Services': resolve(__dirname, 'src/services'),
        '@Screens': resolve(__dirname, 'src/screens'),
        '@Components': resolve(__dirname, 'src/components'),
        '@Utils': resolve(__dirname, 'src/utils'),
        '@Assets': resolve(__dirname, 'assets')
      }
    },
    devServer: {
      static: SRC_DIR,
      historyApiFallback: {
        disableDotRule: true
      },
      client: {
        progress: true,
        logging: 'info',
        overlay: false
      },
      open: true,
      hot: true,
      host: env.HOST,
      port: 9001
    },
    target: isProdMode ? 'browserslist' : 'web',
    devtool: isProdMode ? false : 'eval-source-map',
    optimization: {
      minimize: true,
      minimizer: [...getMinimizerList()],
      splitChunks: {
        chunks: 'all',
        minSize: 20000,
        minRemainingSize: 0,
        minChunks: 1,
        maxAsyncRequests: 30,
        maxInitialRequests: 30,
        enforceSizeThreshold: 50000,
        cacheGroups: {
          antd: {
            test: /[\\/]node_modules[\\/](antd)[\\/]/,
            name: 'antd',
            chunks: 'all'
          },
          defaultVendors: {
            test: /[\\/]node_modules[\\/]/,
            priority: -10,
            reuseExistingChunk: true
          },
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true
          }
        }
      }
    },
    plugins: [...getPluginList()]
  };
};
