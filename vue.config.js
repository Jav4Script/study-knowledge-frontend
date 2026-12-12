module.exports = {
  // Vue CLI 3's legacy UglifyJS cannot parse modern async syntax in Axios.
  // Transpile only this dependency instead of changing the app's bundler stack.
  transpileDependencies: ['axios']
}
