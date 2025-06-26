const configureNativeX = require('@ac-business-media/package-global/config/native-x');

const config = configureNativeX();

config.enabled = true;
config.domainName = 'www.oemoffhighway.com';

config
  .setAliasPlacements('default', [
    { name: 'default', id: '5b55e3bd2360050001b77353' },
    { name: 'premium-content', id: '5b55e3bd2360050001b77353' },
    { name: 'related-content', id: '5b55e3bd2360050001b77353' },
  ])
  .setAliasPlacements('engines', [
    { name: 'default', id: '5b55e3d62360050001b77355' },
    { name: 'premium-content', id: '5b55e3d62360050001b77355' },
    { name: 'related-content', id: '5b55e3d62360050001b77355' },
  ])
  .setAliasPlacements('drivetrains', [
    { name: 'default', id: '5b55e41bdfcd9c00010676bc' },
    { name: 'premium-content', id: '5b55e41bdfcd9c00010676bc' },
    { name: 'related-content', id: '5b55e41bdfcd9c00010676bc' },
  ])
  .setAliasPlacements('fluid-power', [
    { name: 'default', id: '5b55e92c2360050001b77357' },
    { name: 'premium-content', id: '5b55e92c2360050001b77357' },
    { name: 'related-content', id: '5b55e92c2360050001b77357' },
  ])
  .setAliasPlacements('electronics', [
    { name: 'default', id: '5b56087e2a488f0001ecf2b2' },
    { name: 'premium-content', id: '5b56087e2a488f0001ecf2b2' },
    { name: 'related-content', id: '5b56087e2a488f0001ecf2b2' },
  ])
  .setAliasPlacements('operator-cab', [
    { name: 'default', id: '5b5608932a488f0001ecf2b3' },
    { name: 'premium-content', id: '5b5608932a488f0001ecf2b3' },
    { name: 'related-content', id: '5b5608932a488f0001ecf2b3' },
  ])
  .setAliasPlacements('engineering-manufacturing', [
    { name: 'default', id: '5b5608a62a488f0001ecf2b5' },
    { name: 'premium-content', id: '5b5608a62a488f0001ecf2b5' },
    { name: 'related-content', id: '5b5608a62a488f0001ecf2b5' },
  ])
  .setAliasPlacements('market-analysis', [
    { name: 'default', id: '5b5608b8a4ac010001bbc4ef' },
    { name: 'premium-content', id: '5b5608b8a4ac010001bbc4ef' },
    { name: 'related-content', id: '5b5608b8a4ac010001bbc4ef' },
  ])
  .setAliasPlacements('trends', [
    { name: 'default', id: '5b5608c62a488f0001ecf2b7' },
    { name: 'premium-content', id: '5b5608c62a488f0001ecf2b7' },
    { name: 'related-content', id: '5b5608c62a488f0001ecf2b7' },
  ]);

module.exports = config;
