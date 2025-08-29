/*
 Default axe config options
*/

export const axeConfigOptions = {
    axeOptions: {
      rules: {
        'color-contrast': { enabled: false },
        'scrollable-region-focusable': { enabled: false },
        region: { enabled: false },
        'landmark-one-main': { enabled: false },
        'page-has-heading-one': { enabled: false },
        'aria-hidden-focus': { enabled: false },
        bypass: { enabled: false },
        'nested-interactive': { enabled: false },
      },
    },
    detailedReport: true,
  };
  
  /*
   Create axe config object which helps to skip those axe errors
   while performing accessibility check
  */
  export function buildAxeConfig(axeErrors: string[]) {
    const ruleValue = { enabled: false };
    axeErrors.forEach((error) => {
      axeConfigOptions.axeOptions.rules = {
        ...axeConfigOptions.axeOptions.rules,
        [error]: ruleValue,
      };
    });
    return axeConfigOptions;
  }
  