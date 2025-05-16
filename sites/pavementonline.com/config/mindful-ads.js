const configure = require('@ac-business-media/package-global/config/mindful-ads');

module.exports = configure({
  adUnits: {
    ...(process.env.WITH_PRESTITIAL === 'true' && {
      prestitial: {
        _id: '682739ea0bf7b9b256928160',
        templateName: 'PRESTITIAL',
        cookieExperation: 4,
        sizes: ['500x500'],
        viewports: {},
      },
    }),
  },
});
