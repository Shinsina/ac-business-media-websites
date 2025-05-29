const omeda = require('./omeda');
const specGuides = require('./spec-guides');
const gam = require('./gam');
const mindfulAds = require('./mindful-ads');
const nativeX = require('./native-x');
const navigation = require('./navigation');
const newsletter = require('./newsletter');
const identityX = require('./identity-x');
const omedaIdentityX = require('./omeda-identity-x');
const pageDetails = require('./page-details');

module.exports = {
  // module configs
  specGuides,
  expertColumnsGuidelineId: 22118514,
  gam,
  mindfulAds,
  nativeX,
  navigation,
  newsletter,
  pageDetails,
  omeda,
  identityX,
  omedaIdentityX,
  idxNavItems: {
    enable: true,
    navigationTargets: [
      'navigation.menu.2.items',
      'navigation.tertiary.items',
    ],
  },
  homeRecommendedAlias: 'home/recommended',
  showHomeVideoNetworkBlock: true,
  sectionFeed: {
    imageOptions: { w: 240, h: 135, ar: '16:9' },
    mobileImageOptions: { w: 240, h: 135, ar: '16:9' },
    modifiers: ['section-feed-mobile-cards'],
  },
  // theme configs
  company: 'IRONMARKETS, LLC',
  p1events: {
    tenant: 'acbm',
    enabled: true,
    cookieDomain: process.env.NODE_ENV === 'production' ? 'oemoffhighway.com' : '',
  },
  wufoo: {
    userName: 'acbm',
  },
  logos: {
    navbar: {
      src: 'https://img.oemoffhighway.com/files/base/acbm/static/OEM_Logo2019_Reversed_NoTag.png?h=45&auto=format,compress',
      srcset: [
        'https://img.oemoffhighway.com/files/base/acbm/static/OEM_Logo2019_Reversed_NoTag.png?h=90&auto=format,compress 2x',
      ],
    },
    footer: {
      src: 'https://img.oemoffhighway.com/files/base/acbm/static/OEM_Logo2019_Reversed_NoTag.png?h=60&auto=format,compress',
      srcset: [
        'https://img.oemoffhighway.com/files/base/acbm/static/OEM_Logo2019_Reversed_NoTag.png?h=120&auto=format,compress 2x',
      ],
    },
  },
  socialMediaLinks: [
    { provider: 'facebook', href: 'https://www.facebook.com/OEMOffHighway', target: '_blank' },
    { provider: 'twitter', href: 'https://twitter.com/OEMOffHighway', target: '_blank' },
    { provider: 'linkedin', href: 'https://www.linkedin.com/company/oem-off-highway/', target: '_blank' },
    { provider: 'youtube', href: 'https://www.youtube.com/channel/UCuAwQzKyZOqJolRTNYa0ZyA', target: '_blank' },
    { provider: 'flipboard', href: 'https://flipboard.com/@OEMOffHighway', target: '_blank' },
    { provider: 'instagram', href: 'https://www.instagram.com/oemoffhighway/', target: '_blank' },
  ],
  gtm: {
    containerId: 'GTM-KFFMFV4',
  },
  contactUs: {
    notificationDefaults: {
      branding: {
        bgColor: '#ed1c24',
        logo: 'https://img.oemoffhighway.com/files/base/acbm/static/OEM_Logo2019_Reversed_NoTag.png?h=60&auto=format,compress',
      },
      to: 'jsmith@iron.markets,',
      from: 'OEM Off-Highway <noreply@oemoffhighway.com>',
    },
    branding: {
      bgColor: '#ed1c24',
      logo: 'https://img.oemoffhighway.com/files/base/acbm/static/OEM_Logo2019_Reversed_NoTag.png?h=60&auto=format,compress',
    },
    to: 'jsmith@iron.markets,',
  },
  inquiry: {
    enabled: true,
    directSend: true,
    sendTo: 'requestmoreinfooem@acbusinessmedia.com',
    sendFrom: 'OEM Off-Highway <noreply@parameter1.com>',
    logo: 'https://img.oemoffhighway.com/files/base/acbm/static/OEM_Logo2019_Reversed_NoTag.png?h=60&auto=format,compress',
    bgColor: '#ed1c24',
  },
};
