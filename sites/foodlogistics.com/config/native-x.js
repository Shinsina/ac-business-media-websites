const configureNativeX = require('@ac-business-media/package-global/config/native-x');

const config = configureNativeX();

config.enabled = true;
config.domainName = 'www.foodlogistics.com';

config
  .setAliasPlacements('default', [
    { name: 'default', id: '5b560a0d2a488f0001ecf2cb' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('cold-chain', [
    { name: 'default', id: '5b560935a4ac010001bbc4f6' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('warehousing', [
    { name: 'default', id: '5b5608f32a488f0001ecf2b8' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('transportation', [
    { name: 'default', id: '5b560901a4ac010001bbc4f2' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('software-technology', [
    { name: 'default', id: '5b56090da4ac010001bbc4f3' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('safety', [
    { name: 'default', id: '5b56091a2a488f0001ecf2ba' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('sustainability', [
    { name: 'default', id: '5b5609272a488f0001ecf2bc' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('3pl-4pl', [
    { name: 'default', id: '5b5609412a488f0001ecf2be' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('risk-compliance', [
    { name: 'default', id: '5b56094ea4ac010001bbc4f8' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ])
  .setAliasPlacements('ocean-ports-carriers', [
    { name: 'default', id: '5b56095b2a488f0001ecf2c0' },
    // { name: 'premium-content', id: '5b55e1352360050001b77341' },
    // { name: 'related-content', id: '5b55e1352360050001b77341' },
  ]);

module.exports = config;
