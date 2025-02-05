// const { withWebsiteSection } = require('@mindful-web/marko-web/middleware');
// const section = require('@ac-business-media/refresh-theme/templates/website-section');
// const awards = require('@ac-business-media/refresh-theme/templates/website-section/awards');
// const events = require('@ac-business-media/refresh-theme/templates/website-section/events');
// const feed = require('@ac-business-media/refresh-theme/templates/website-section/feed');
// const publishedVideos = require('@ac-business-media/refresh-theme/templates/website-section/published-videos');
// const media = require('@ac-business-media/refresh-theme/templates/website-section/media');
// const webinars = require('@ac-business-media/refresh-theme/templates/website-section/webinars');
// const whitepapers = require('@ac-business-media/refresh-theme/templates/website-section/whitepapers');
// const contactUs = require('@ac-business-media/refresh-theme/templates/website-section/contact-us');
// const queryFragment = require('@ac-business-media/refresh-theme/graphql/fragments/website-section-page');

// const directory = require('../templates/website-section/directory');

// module.exports = (app) => {
//   app.get('/:alias(directory)', withWebsiteSection({
//     template: directory,
//     queryFragment,
//   }));
//   app.get('/:alias(contact-us)', withWebsiteSection({
//     template: contactUs,
//     queryFragment,
//   }));
//   app.get('/:alias(awards/*)', withWebsiteSection({
//     template: feed,
//     queryFragment,
//   }));
//   app.get('/:alias(awards)', withWebsiteSection({
//     template: awards,
//     queryFragment,
//   }));
//   app.get('/:alias(blogs)', withWebsiteSection({
//     template: feed,
//     queryFragment,
//     context: ({ section: s }) => ({
//       query: {
//         name: 'website-optioned-content',
//         params: { sectionId: s.id, optionName: 'Pinned', limit: 12 },
//       },
//     }),
//   }));
//   app.get('/:alias(events)', withWebsiteSection({
//     template: events,
//     queryFragment,
//   }));
//   app.get('/:alias(videos/library)', withWebsiteSection({
//     template: publishedVideos,
//     queryFragment,
//   }));
//   app.get('/:alias(podcasts|videos)', withWebsiteSection({
//     template: media,
//     queryFragment,
//   }));
//   app.get('/:alias(podcasts/*|videos/*)', withWebsiteSection({
//     template: feed,
//     queryFragment,
//   }));
//   app.get('/:alias(webinars)', withWebsiteSection({
//     template: webinars,
//     queryFragment,
//   }));
//   app.get('/:alias(sponsored-content)', withWebsiteSection({
//     template: whitepapers,
//     queryFragment,
//   }));
//   app.get('/:alias(case-studies)', withWebsiteSection({
//     template: feed,
//     queryFragment,
//   }));
//   app.get('/:alias(premium-content)', withWebsiteSection({
//     template: feed,
//     queryFragment,
//   }));
//   app.get('/:alias(trailer-bridge)', withWebsiteSection({
//     template: feed,
//     queryFragment,
//   }));
//   app.get('/:alias([a-z0-9-/]+)', withWebsiteSection({
//     template: section,
//     queryFragment,
//   }));
// };
const { withWebsiteSection } = require('@mindful-web/marko-web/middleware');
const queryFragment = require('@ac-business-media/package-global/graphql/fragments/website-section-page');
const blogs = require('@ac-business-media/package-global/templates/website-section/blogs');
const webinars = require('@ac-business-media/package-global/templates/website-section/webinars');
const upcomingEvents = require('@ac-business-media/package-global/templates/website-section/upcoming-events');
const section = require('@ac-business-media/package-global/templates/website-section');
const promoCards = require('@ac-business-media/package-global/templates/website-section/promo-cards');
const sectionWithoutNativeX = require('@ac-business-media/package-global/templates/website-section/without-native-x');
const sectionWithoutAds = require('@ac-business-media/package-global/templates/website-section/feed-without-ads');
const contactUs = require('@ac-business-media/package-global/templates/website-section/contact-us');
const staticDirectory = require('../templates/website-section/static-directory');

const withoutNativeXAlias = [
];

const withoutAdsAliases = [
  // 'premium-content',
  // 'whitepapers',
  // 'km-international-videos',
  // 'equipment/USG-your-unrivaled-edge-series',
  // 'profit-matters/on-site-series',
];

module.exports = (app) => {
  app.get('/:alias(podcasts|videos|awards)', withWebsiteSection({
    template: promoCards,
    queryFragment,
  }));
  app.get('/:alias(webinars)', withWebsiteSection({
    template: webinars,
    queryFragment,
  }));
  app.get('/:alias(contact-us)', withWebsiteSection({
    template: contactUs,
    queryFragment,
  }));
  withoutNativeXAlias.forEach((alias) => {
    app.get(`/:alias(${alias})`, withWebsiteSection({
      template: sectionWithoutNativeX,
      queryFragment,
    }));
  });
  withoutAdsAliases.forEach((alias) => {
    app.get(`/:alias(${alias})`, withWebsiteSection({
      template: sectionWithoutAds,
      queryFragment,
    }));
  });
  app.get('/:alias(events)', withWebsiteSection({
    template: upcomingEvents,
    queryFragment,
  }));
  app.get('/:alias(blogs)', withWebsiteSection({
    template: blogs,
    queryFragment,
  }));
  app.get('/:alias(directory)', withWebsiteSection({
    template: staticDirectory,
    queryFragment,
  }));
  app.get('/:alias([a-z0-9-/]+)', withWebsiteSection({
    template: section,
    queryFragment,
  }));
};
