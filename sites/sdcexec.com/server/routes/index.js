// const sharedPublicFiles = require('@ac-business-media/refresh-theme/routes/public-files');
const dynamicPages = require('@ac-business-media/package-global/routes/dynamic-page');
const nativeX = require('@ac-business-media/package-global/routes/native-x');

const home = require('./home');
const content = require('./content');
const websiteSections = require('./website-section');

module.exports = (app) => {
  // Shared Public Files
  // sharedPublicFiles(app);

  // Homepage
  home(app);

  // Dynamic Pages
  dynamicPages(app);

  // Content Pages
  content(app);

  nativeX(app);

  // Website Sections
  websiteSections(app);
};
