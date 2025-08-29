const common = `
  --require cucumber.node.js
  --require-module ts-node/register
  --require test/steps/**/*.ts
  --require test/setup/**/*.ts
  --format json:test/reports/report.json 
  --format message:test/reports/report.ndjson
  --format html:test/reports/report.html
  --format summary 
  --format progress-bar 
  --format-options '{"colorsEnabled": true}'
  --format-options '{"theme":{"datatable border":["green"],"datatable content":["green","italic"],"docstring content":["green","italic"],"docstring delimiter":["green"],"feature description":["green"],"feature keyword":["bold","green"],"rule keyword":["yellow"],"scenario keyword":["greenBright"],"scenario name":["green","underline"],"step keyword":["bgGreen","black","italic"],"step text":["greenBright","italic"],"tag":["green"]}}'
  --format-options ${JSON.stringify({ snippetInterface: 'async-await' })}

`;
const featuresPath = 'test/features/**/*.feature';

// The parsed object will be passed as the parameters
// to the world constructor.
// Look into supv3-world.ts
const getWorldParams = () => {
  const params = {
    foo: 'bar',
  };

  return `--world-parameters ${JSON.stringify({ params })} ${featuresPath}`;
};

module.exports = {
  default: `${common} ${getWorldParams()}`,
};