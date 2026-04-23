import report from "multiple-cucumber-html-reporter";

report.generate({
  jsonDir: "reports",
  reportPath: "reports/html-report",
  reportName: "Cucumber Automation Report",
  pageTitle: "Playwright + Cucumber Execution",
  displayDuration: true,

  metadata: {
    browser: {
      name: "Playwright",
      version: "Chromium / Firefox / WebKit"
    },
    platform: {
      name: "Windows",
      version: "Local"
    }
  }
});
``