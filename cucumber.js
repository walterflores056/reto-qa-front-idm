module.exports = {
  default: {
    require: [
      'src/step-definitions/*.ts',
      'src/support/*.ts'
    ],
    requireModule: ['ts-node/register'],
    paths: ['src/features/*.feature'],
    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],
    publishQuiet: true
  }
}