module.exports = {
    // extractCSS: process.env.NODE_ENV === 'production',
    extractCSS: false,
    preserveWhitespace: false,
    postcss: [
        require('autoprefixer')({
            browsers: ['last 3 versions']
        })
    ]
}