const configureNativeX = require('@ac-business-media/package-global/config/native-x');

const config = configureNativeX();

config.enabled = true;
config.domainName = 'www.foodlogistics.com';

config
  .setAliasPlacements('default', [
    { name: 'default', id: '5bed868f8e1d72000126d058' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('business-management', [
    { name: 'default', id: '6213f44e1ab23700016c479d' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('mowing-maintenance', [
    { name: 'default', id: '5bed845f8e1d72000126c340' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('lawn-care', [
    { name: 'default', id: '5bed84258e1d72000126c1c4' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('snowpro', [
    { name: 'default', id: '5bed813a8e1d72000126aef6' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('design-installation', [
    { name: 'default', id: '5bed83fbf3eec100015e9180' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('irrigation-water-management', [
    { name: 'default', id: '5bed83d6f3eec100015e9068' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('tree-ornamental', [
    { name: 'default', id: '6213f48aee72d80001eee5a1' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ]);

module.exports = config;
