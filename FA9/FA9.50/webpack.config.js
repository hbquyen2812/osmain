const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    assetModuleFilename: 'assets/images/[name][ext]',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.s[ac]ss$/i,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/i,
        type: 'asset/resource',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/task9.html',
      filename: 'task9.html',
    }),
    new HtmlWebpackPlugin({
      template: './src/task9.html',
      filename: 'sass_fa9.html',
    }),
    new HtmlWebpackPlugin({
      template: './src/task9.html',
      filename: 'index.html',
    }),
  ],
  devServer: {
    port: 'auto',
    hot: true,
  },
};
