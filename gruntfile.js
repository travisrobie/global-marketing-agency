// USES NODE 9.11.2

module.exports = function(grunt) {
  require('time-grunt')(grunt);
  grunt.initConfig({
    sass: {
      dist: {
        options: {
          outputStyle: 'compressed',
          sourceMap: true
        },
        files: {
          'public/css/master.css' : 'resources/sass/master.scss'
        }
      }
    },
    jshint: {
      beforeuglify: ['resources/js/master.js'] /* check js for errors before compiling */
    },
    uglify: {
      my_target: {
        options: {
          sourceMap: true,
        },
        files: {
          'public/js/master.min.js': ['resources/js/master.js'], /* add more js files to array to combine */
          'public/js/case_studies.min.js': ['resources/js/case_studies.js'],
          'public/js/careers.min.js': ['resources/js/careers.js'],
          'public/js/people.min.js': ['resources/js/people.js'],
          'public/js/about.min.js': ['resources/js/about.js'],
          'public/js/policies.min.js': ['resources/js/policies.js']
        }
      }
    },
    concat: {
      options: {
        separator: '\n\n\n\n',
      },
      dist: {
        src: ['resources/js/vendor/jquery.min.js',
          'resources/js/vendor/imagesloaded.pkgd.min.js',
          'resources/js/vendor/jquery.overlayScrollbars.min.js',
          'resources/js/vendor/js.cookie.min.js',
          'resources/js/vendor/TweenLite.min.js',
          'resources/js/vendor/CSSPlugin.min.js',
          'resources/js/vendor/EasePack.min.js',
          'resources/js/vendor/TimelineLite.min.js',
          'resources/js/vendor/swiper.min.js',
          'resources/js/vendor/underscore-min.js'],
        dest: 'public/js/vendor_bundle.js',
      },
    },
    watch: {
      all: {
        files: ['public/**/*.*', 'resources/views/**/*.*'],
        options: {
          livereload: true,
        }
      },
      css: {
        files: ['resources/sass/**/*.scss'],
        tasks: ['sass']
      },
      js: {
        files: ['resources/js/**/*.js'],
        tasks: ['uglify', 'jshint']
      },
    },
  });
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.loadNpmTasks('grunt-contrib-jshint');
  grunt.loadNpmTasks('grunt-contrib-uglify-es');
  grunt.loadNpmTasks('grunt-sass');
  grunt.loadNpmTasks('grunt-contrib-concat');
  grunt.registerTask('default', ['watch']);
  grunt.registerTask('vendor', ['concat']);
};
