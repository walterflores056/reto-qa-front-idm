module.exports = {
  default: {
    requireModule: [
      'ts-node/register'
    ],
    require: [
      'src/step-definitions/**/*.ts',
      'src/support/**/*.ts'
    ],
    paths: [
      'src/features/**/*.feature'
    ],
    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],
    publishQuiet: true
  }
}