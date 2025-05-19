const configure = require('@ac-business-media/package-global/config/mindful-ads');
console.log('wtf: ', process.env.MINDFUL_PRESTITIAL_ID)
module.exports = configure({
  adUnits: {
    ...(process.env.MINDFUL_PRESTITIAL_ID !== '' && {
      prestitial: {
        _id: process.env.MINDFUL_PRESTITIAL_ID,
        templateName: 'PRESTITIAL',
        cookieExperation: 4,
        sizes: ['500x500'],
        viewports: {},
      },
    }),
  },
});
