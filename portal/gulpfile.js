var gulp = require('gulp')
var rm = require('gulp-rm')
var iconfont = require('gulp-iconfont')
var iconfontCss = require('gulp-iconfont-css')

var fontPrefix = 'icon'
var fontName = 'zc-' + fontPrefix

gulp.task('clean', function() {
    return gulp.src('dist/static/fonts/*', { read: false })
        .pipe(rm())
})

gulp.task('watch', ['build'], function() {
    // browserSync({
    //   server: {
    //     baseDir: './dist',
    //     routes: {
    //       '/node_modules': './node_modules'
    //     }
    //   },
    //   port: 4000
    // })
    // gulp.watch([paths.style, 'src/styles/**/*.less', paths.image], ['style']).on('change', browserSync.reload)
})

gulp.task('build', ['clean'], function(cb) {
    runSequence(['icon'], cb)
})

gulp.task('icon', function() {
    return gulp.src('src/assets/svg/*.svg')
        .pipe(iconfontCss({
            fontName: fontName,
            path: 'src/styles/icons.less.tmpl',
            targetPath: '../../styles/icons.less',
            fontPath: '../assets/fonts/',
            cssClass: 'icon'
        }))
        .pipe(iconfont({
            fontName: fontName,
            normalize: true,
            centerHorizontally: true,
            descent: 70,
            formats: ['ttf', 'eot', 'woff', 'woff2', 'svg']
        }))
        .pipe(gulp.dest('src/assets/fonts'))
})