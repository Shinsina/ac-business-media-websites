const configureGAM = require('@ac-business-media/package-global/config/gam');

const basePath = 'SDCExec';

const config = configureGAM({ basePath });

config.setAliasAdUnits('default', [
  { name: 'top-leaderboard', templateName: 'LEADERBOARD', path: '/default/lb1' },
  { name: 'leaderboard', templateName: 'LEADERBOARD', path: '/default/lb1' },
  { name: 'lb-sticky-bottom', templateName: 'LB-STICKY-BOTTOM', path: '/default/lb1' },
  { name: 'rotation', templateName: 'ROTATION', path: '/default/rail1' },
  { name: 'rotation-rail', templateName: 'ROTATION-RAIL', path: '/default/rail1' },
  { name: 'top-rotation', templateName: 'TOP-ROTATION', path: '/default/rail1' },
  { name: 'top-rotation-mobile', templateName: 'TOP-ROTATION-MOBILE', path: '/default/rail1' },
  { name: 'top-rotation-desktop', templateName: 'TOP-ROTATION-DESKTOP', path: '/default/rail1' },
  { name: 'inline-content-mobile', templateName: 'INLINE-CONTENT-MOBILE', path: '/default/rail1' },
  { name: 'inline-content-desktop', templateName: 'INLINE-CONTENT-DESKTOP', path: '/default/rail1' },
  { name: 'reskin', path: '/default/reskin' },
]);

const aliases = [
  { alias: 'warehousing', prefix: 'warehousing' },
  { alias: 'transportation', prefix: 'transportation' },
  { alias: 'sourcing-procurement', prefix: 'sourcing-procurement' },
  { alias: 'risk-compliance', prefix: 'risk-compliance' },
  { alias: 'software-technology', prefix: 'software-technology' },
  { alias: 'sustainability', prefix: 'sustainability' },
  { alias: '3pl-4pl', prefix: '3pl-4pl' },
  { alias: 'professional-development', prefix: 'professional-development' },
];

aliases.forEach(({ alias, prefix = alias }) => config.setAliasAdUnits(alias, [
  { name: 'top-leaderboard', templateName: 'LEADERBOARD', path: `/${prefix}/lb1` },
  { name: 'leaderboard', templateName: 'LEADERBOARD', path: `/${prefix}/lb1` },
  { name: 'footer-leaderboard', templateName: 'FOOTER-LEADERBOARD', path: `/${prefix}/lb1` },
  { name: 'rotation', templateName: 'ROTATION', path: `/${prefix}/rail1` },
  { name: 'rotation-rail', templateName: 'ROTATION-RAIL', path: `/${prefix}/rail1` },
  { name: 'top-rotation', templateName: 'TOP-ROTATION', path: `/${prefix}/rail1` },
  { name: 'top-rotation-mobile', templateName: 'TOP-ROTATION-MOBILE', path: `/${prefix}/rail1` },
  { name: 'top-rotation-desktop', templateName: 'TOP-ROTATION-DESKTOP', path: `/${prefix}/rail1` },
  { name: 'inline-content-mobile', templateName: 'INLINE-CONTENT-MOBILE', path: `/${prefix}/rail1` },
  { name: 'inline-content-desktop', templateName: 'INLINE-CONTENT-DESKTOP', path: `/${prefix}/rail1` },
  { name: 'reskin', path: `/${prefix}/reskin` },
]));

module.exports = config;
