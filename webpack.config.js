require("dotenv-flow").config();
const webpack = require('webpack');
const path = require('path');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const HtmlWebpackPlugin = require("html-webpack-plugin");

const isDev = process.env.MODE === 'development';

module.exports = () => {
    const config = {
        context: path.join(__dirname),
        entry: {
            main: path.join(__dirname, './src/index.tsx')
        },
        output: {
            filename: isDev ? '[name].js' : '[name].[contenthash].js',
            path: path.join(__dirname, './dist')
        },
        stats: {
            chunks: !isDev,
            chunkModules: false
        },

        resolve: {
            extensions: [".ts", ".tsx", ".js", ".json", ".css"],
            modules: [path.resolve(__dirname, 'src'), 'node_modules'],
            fallback: {
                // nodeJS fallback
                "url": false,
                "fs": false,
                "path": false,
                "module": false,
                "os": false
            }
        },

        module: {
            rules: [
                {
                    test: /\.tsx?$/,
                    use: [{
                        loader: 'ts-loader',
                        options: {
                            transpileOnly: true,
                        }
                    }]
                },
                {
                    test: /\.(png|jpe?g|gif)$/i,
                    type: 'asset/resource',
                    generator: {
                        filename: 'static/[path][name][hash].[ext]'
                    }
                },
                {
                    test: /\.(eot|ttf|woff|woff2|otf)$/i,
                    type: 'asset/resource',
                    generator: {
                        filename: 'static/[base]'
                    }
                },
            ]
        },

        plugins: [
            new CleanWebpackPlugin(),
            new webpack.EnvironmentPlugin([
                'MODE',
                "API_PATH"
            ]),
            isDev ? (
                new HtmlWebpackPlugin({
                    inject: true,
                    filename: 'index.html',
                    template: path.join(__dirname, './assets/index.ejs'),
                    templateParameters: {
                        baseHref: `/`
                    }
                })
            ) : null,
            new ForkTsCheckerWebpackPlugin(),
            new webpack.ProgressPlugin(),
        ],
        mode: process.env.MODE,
        ...(
            isDev ?
            {
                devServer: {
                    compress: true,
                    port: process.env.PORT,
                    historyApiFallback: true,
                    proxy: [
                        {
                            context: [process.env.API_PATH],
                            target: process.env.API_HOST,
                            pathRewrite: {[process.env.API_PATH]: ''},
                            secure: false,
                            changeOrigin: true,
                            logLevel: 'debug',
                            onProxyReq(proxyReq) {
                                proxyReq.removeHeader('origin');
                            }
                        },
                    ]
                }
            } : null
        )
    }

    if (isDev) {
        config.devtool = 'source-map';
    }

    return config;
};
