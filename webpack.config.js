var path = require('path');

var webpack = require('webpack');
var WebpackStrip = require('strip-loader');

var config = {
    entry: path.resolve(__dirname, 'js/src/superuser_admin.js'),
    output: {
        path: '/Users/alex/git/medpro/med/src/main/webapp/WEB-INF/resources/js/',
        filename: 'superuserbundle.js'
    },
    module: {
        loaders: [{
            test: /\.js?$/,
            loader: 'babel',
            query: {
                presets: ['es2015', 'react', 'stage-0']
            },

            exclude: /node_modules/
        },
            // Comment this module if you need console.logs.
            {
                test: /\.js$/,
                loader: WebpackStrip.loader('debug', 'console.log')
            },
            // end of what you need to comment to see console.logs.
            {
                test: /\.scss$/,
                loader: 'style!css!sass'
            },
            {
                test: /\.svg$/,
                loader: 'file?name=/resources/[path][name].[ext]'
            },
            {
                test: /\.png$/,
                loader: 'file?name=/resources/[path][name].[ext]'
            }],
        plugins: [
            new webpack.optimize.UglifyJsPlugin({
                include: /\.min\.js$/,
                minimize: true,
                comments: false,
                // This part doesn't work for a reason, so use strip-loader instead.
                compress: {
                    // remove warnings
                    warnings: false,

                    // Drop console statements
                    drop_console: true,
                    drop_debugger: true
                }
            })
        ]
    },

};

module.exports = config;
