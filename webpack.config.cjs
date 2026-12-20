const path = require('path');
const { globSync } = require('glob');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { EsbuildPlugin } = require('esbuild-loader');
const { ProvidePlugin, BannerPlugin } = require('webpack');
const CopyPlugin = require('copy-webpack-plugin');
const isProd = process.env.NODE_ENV === 'production';
const SANDBOX_SUFFIX = '-sandbox';
const config = {
  mode: isProd ? 'production' : 'development',
  devtool: isProd ? false : 'eval-cheap-module-source-map',
  entry: globSync('src/widgets/*.tsx').reduce((obj, el) => {
    const p = './' + el.split(path.sep).join('/');
    obj[path.parse(el).name] = p;
    obj[path.parse(el).name + SANDBOX_SUFFIX] = p;
    return obj;
  }, {}),
  output: { path: path.resolve(__dirname, 'dist'), filename: '[name].js', publicPath: '' },
  resolve: { extensions: ['.js', '.jsx', '.ts', '.tsx'] },
  module: { rules: [{test: /\.css$/, type: "asset/source"}, { test: /\.(ts|tsx|jsx|js)?$/, loader: 'esbuild-loader', options: { loader: 'tsx', target: 'es2020', minify: false } }] },
  plugins: [
    new HtmlWebpackPlugin({
      templateContent: `<body></body><script type="text/javascript">
const q = Object.fromEntries(new URLSearchParams(window.location.search).entries());
const widgetName = q["widgetName"];
if (widgetName == undefined) {document.body.innerHTML+="Widget ID not specified."}
const s = document.createElement('script'); s.type = "module"; s.src = widgetName+"${SANDBOX_SUFFIX}.js"; document.body.appendChild(s);
</script>`, filename: 'index.html', inject: false }),
    new ProvidePlugin({ React: 'react', reactDOM: 'react-dom' }),
    new BannerPlugin({ banner: (f) => (!f.chunk.name.includes(SANDBOX_SUFFIX) ? 'const IMPORT_META=import.meta;' : ''), raw: true }),
    new CopyPlugin({ patterns: [{ from: 'public', to: '',
      // Dev-Build bekommt eigene ID, damit er neben dem hochgeladenen Plugin geladen werden kann.
      transform: (content, file) => {
        if (isProd || !file.endsWith('manifest.json')) return content;
        const m = JSON.parse(content.toString());
        m.id += '-dev'; m.name += ' (dev)';
        return Buffer.from(JSON.stringify(m, null, 2));
      } }] }),
  ],
};
if (isProd) config.optimization = { minimize: true, minimizer: [new EsbuildPlugin({ target: 'es2020' })] };
else config.devServer = { host: '127.0.0.1', port: 8080, open: false, hot: true,
  headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Private-Network': 'true', 'Access-Control-Allow-Headers': '*' },
  static: [{ directory: path.resolve(__dirname, 'public'), publicPath: '/' }] };
module.exports = config;
