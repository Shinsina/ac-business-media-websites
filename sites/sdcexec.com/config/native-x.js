const configureNativeX = require('@ac-business-media/package-global/config/native-x');

const config = configureNativeX();

config.enabled = true;
config.domainName = 'www.sdcexec.com';

config
  .setAliasPlacements('default', [
    { name: 'default', id: '5b560a22a4ac010001bbc500' },
    { name: 'premium-content', id: '5b560a22a4ac010001bbc500' },
    { name: 'related-content', id: '5b560a22a4ac010001bbc500' },
  ])
  .setAliasPlacements('warehousing', [
    { name: 'default', id: '5b560978a4ac010001bbc4f9' },
    { name: 'premium-content', id: '5b560978a4ac010001bbc4f9' },
    { name: 'related-content', id: '5b560978a4ac010001bbc4f9' },
  ])
  .setAliasPlacements('transportation', [
    { name: 'default', id: '5b5609832a488f0001ecf2c3' },
    { name: 'premium-content', id: '5b5609832a488f0001ecf2c3' },
    { name: 'related-content', id: '5b5609832a488f0001ecf2c3' },
  ])
  .setAliasPlacements('sourcing-procurement', [
    { name: 'default', id: '5b56098f2a488f0001ecf2c5' },
    { name: 'premium-content', id: '5b56098f2a488f0001ecf2c5' },
    { name: 'related-content', id: '5b56098f2a488f0001ecf2c5' },
  ])
  .setAliasPlacements('risk-compliance', [
    { name: 'default', id: '5b5609a62a488f0001ecf2c7' },
    { name: 'premium-content', id: '5b5609a62a488f0001ecf2c7' },
    { name: 'related-content', id: '5b5609a62a488f0001ecf2c7' },
  ])
  .setAliasPlacements('software-technology', [
    { name: 'default', id: '5b5609b52a488f0001ecf2c8' },
    { name: 'premium-content', id: '5b5609b52a488f0001ecf2c8' },
    { name: 'related-content', id: '5b5609b52a488f0001ecf2c8' },
  ])
  .setAliasPlacements('sustainability', [
    { name: 'default', id: '5b5609c6a4ac010001bbc4fc' },
    { name: 'premium-content', id: '5b5609c6a4ac010001bbc4fc' },
    { name: 'related-content', id: '5b5609c6a4ac010001bbc4fc' },
  ])
  .setAliasPlacements('3pl-4pl', [
    { name: 'default', id: '5b5609e22a488f0001ecf2c9' },
    { name: 'premium-content', id: '5b5609e22a488f0001ecf2c9' },
    { name: 'related-content', id: '5b5609e22a488f0001ecf2c9' },
  ])
  .setAliasPlacements('professional-development', [
    { name: 'default', id: '5b5609ee2a488f0001ecf2ca' },
    { name: 'premium-content', id: '5b5609ee2a488f0001ecf2ca' },
    { name: 'related-content', id: '5b5609ee2a488f0001ecf2ca' },
  ]);

module.exports = config;
