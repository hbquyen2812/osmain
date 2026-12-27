const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
    entry: "./src/index.js",
    output: {
        filename: "bundle.js",
        path: path.resolve(__dirname, "dist"),
        assetModuleFilename: "assets/[name][ext]",
        clean: true
    },
    module: {
        rules: [
            {
                test: /\.s[ac]ss$/i,
                use: ["style-loader", "css-loader", "sass-loader"]
            },
            {
                test: /\.html$/i,
                loader: "html-loader"
            },
            {
                test: /\.(png|jpe?g|svg|webp|woff2?)$/i,
                type: "asset/resource"
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({ template: "./src/sass_fa13.html", filename: "index.html" }),
        new HtmlWebpackPlugin({ template: "./src/sass_fa13.html", filename: "sass_fa13.html" })
    ],
    devServer: {
        port: 9013,
        hot: true,
        open: true
    }
};
