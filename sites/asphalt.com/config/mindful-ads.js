const configure = require('@ac-business-media/package-global/config/mindful-ads');

module.exports = configure({
  adUnits: {
    ...(process.env.WITH_PRESTITIAL === 'true' && {
      prestitial: {
        _id: '682738e1cde29b9b61c6ddb5',
        templateName: 'PRESTITIAL',
        cookieExperation: 4,
        sizes: ['500x500'],
        viewports: {},
      },
    }),
  },
});
