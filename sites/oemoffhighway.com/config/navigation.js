const user = require('@ac-business-media/package-global/config/user');

const subscribe = {
  href: '/subscribe',
  label: 'Subscribe',
};

const secondaryItems = [
  { href: '/engines', label: 'Engines' },
  { href: '/drivetrains', label: 'Drivetrains' },
  { href: '/fluid-power', label: 'Fluid Power' },
  { href: '/electronics', label: 'Electronics' },
  { href: '/operator-cab', label: 'Operator Cab' },
  { href: '/engineering-manufacturing', label: 'Manufacturing' },
  { href: '/market-analysis', label: 'Market Analysis' },
];

const topics = [
  { href: '/engines', label: 'Engines' },
  { href: '/drivetrains', label: 'Drivetrains' },
  { href: '/fluid-power', label: 'Fluid Power' },
  { href: '/electronics', label: 'Electronics' },
  { href: '/operator-cab', label: 'Operator Cab' },
  { href: '/engineering-manufacturing', label: 'Manufacturing' },
  { href: '/market-analysis', label: 'Market Analysis' },
];

const secondary = [
  { href: '/podcasts', label: 'Podcasts' },
  { href: '/webinars', label: 'Webinars' },
  { href: 'https://www.oemsummit.com/', label: 'OEM Summit', target: '_blank' },
  { href: '/expert-columns', label: 'Expert Columns' },
  { href: '/premium-content', label: 'Premium Content' },
  { href: '/videos', label: 'Videos' },
  { href: 'https://www.oemoffhighwaymediakit.com/', label: 'Advertise', target: '_blank' },
  { href: '/contact-us', label: 'Contact Us' },
  { href: '/conexpo', label: 'CONEXPO' },
];

const exclusives = [
  { href: '/directory', label: 'Component Directory' },
  { href: '/specguide', label: 'Spec Guide' },
  { href: 'https://www.oemsummit.com/', label: 'OEM Summit', target: '_blank' },
  { href: '/premium-content', label: 'Premium Content' },
  { href: '/podcasts', label: 'Podcasts' },
  { href: '/videos', label: 'Videos' },
  { href: '/webinars', label: 'Webinars' },
  { href: '/conexpo', label: 'CONEXPO' },
];

const expertInsights = [
  { href: '/events', label: 'Events Calendar' },
  { href: '/magazine', label: 'Magazine' },
  { href: '/media-center/whitepapers-ebooks', label: 'White Papers & eBooks' },
  { href: '/expert-columns', label: 'Expert Columns' },
  { href: '/awards', label: 'Awards' },
];

const utilities = [
  { href: '/contact-us', label: 'Contact Us' },
  { href: 'https://www.oemoffhighwaymediakit.com/', label: 'Advertise', target: '_blank' },
  { href: '/page/privacy-policy', label: 'Privacy Policy', target: '_blank' },
  { href: '/page/terms-conditions', label: 'Terms & Conditions', target: '_blank' },
];

const mobileMenu = {
  user,
  primary: [
    ...topics,
  ],
  secondary: [
    ...secondary,
    { href: '/events', label: 'Events' },
    { href: '/whitepapers', label: 'White Papers' },
    { href: '/expert-columns', label: 'Expert Columns' },
    { href: '/awards', label: 'Awards' },
    { href: '/profit-matters', label: 'Profit Matters' },
    { href: '/page/Subscribe-Links', label: 'Magazines' },
    { href: 'https://acbusiness.dragonforms.com/loading.do?omedasite=OOHprefs&pk=managepref', label: 'Newsletters' },
    { href: 'https://www.oemoffhighwaymediakit.com/', label: 'Advertise', target: '_blank' },
  ],
};

const tertiaryItems = [
  {
    href: 'https://acbusiness.dragonforms.com/loading.do?omedasite=OOHprefs&pk=managepref',
    label: 'Newsletters',
    icon: 'mail',
    forceLabel: true,
    target: '_blank',
  },
];

const tertiary = { items: [...tertiaryItems, ...user.items] };

module.exports = {
  type: 'navbar-c',
  promos: [
    {
      title: subscribe.label,
      callToAction: subscribe.label,
      link: subscribe.href,
    },
  ],
  user,
  mobileMenu,
  topics,
  primary: {
    items: secondary,
  },
  secondary: {
    items: topics,
  },
  tertiary,
  contexts: [
    {
      when: ['/engines'],
      secondary: { items: secondaryItems },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/engines/cooling', label: 'Cooling' },
          { href: '/engines/engines', label: 'Engines' },
          { href: '/engines/filtration', label: 'Filtration' },
          { href: '/engines/fuels-fluids', label: 'Fuels & Fluids' },
        ],
      },
    },
    {
      when: ['/drivetrains'],
      secondary: { items: secondaryItems },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/drivetrains/axles-driveshafts', label: 'Axles & Driveshafts' },
          { href: '/drivetrains/brake-system', label: 'Brake System' },
          { href: '/drivetrains/clutch-transmission', label: 'Clutch & Transmission' },
          { href: '/drivetrains/hardware', label: 'Hardware' },
          { href: '/drivetrains/steering-control', label: 'Steering Control' },
          { href: '/drivetrains/tracks-tires', label: 'Tracks & Tires' },
        ],
      },
    },
    {
      when: ['/fluid-power'],
      secondary: { items: secondaryItems },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/fluid-power/actuators', label: 'Actuators' },
          { href: '/fluid-power/fluid-system', label: 'Fluid System' },
          { href: '/fluid-power/pumps-motors', label: 'Pumps & Motors' },
          { href: '/fluid-power/valves-manifolds', label: 'Valves & Manifolds' },
        ],
      },
    },
    {
      when: ['/electronics'],
      secondary: { items: secondaryItems },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/electronics/actuators', label: 'Actuators' },
          { href: '/electronics/connectors', label: 'Connectors' },
          { href: '/electronics/lighting', label: 'Lighting' },
          { href: '/electronics/power-systems', label: 'Power Systems' },
          { href: '/electronics/safety', label: 'Safety' },
          { href: '/electronics/sensors', label: 'Sensors' },
          { href: '/electronics/smart-systems', label: 'Smart Systems' },
          { href: '/electronics/wiring', label: 'Wiring' },
        ],
      },
    },
    {
      when: ['/operator-cab'],
      secondary: { items: secondaryItems },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/operator-cab/cab-system', label: 'Cab System' },
          { href: '/operator-cab/camera-systems', label: 'Camera Systems' },
          { href: '/operator-cab/operator-comfort', label: 'Operator Comfort' },
          { href: '/operator-cab/operator-interface', label: 'Operator Interface' },
        ],
      },
    },
    {
      when: ['/engineering-manufacturing'],
      secondary: { items: secondaryItems },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/engineering-manufacturing/adhesives', label: 'Adhesives' },
          { href: '/engineering-manufacturing/apps', label: 'Apps' },
          { href: '/engineering-manufacturing/greases', label: 'Greases' },
          { href: '/engineering-manufacturing/manufacturing', label: 'Manufacturing' },
          { href: '/engineering-manufacturing/materials', label: 'Materials' },
          { href: '/engineering-manufacturing/services', label: 'Services' },
          { href: '/engineering-manufacturing/software', label: 'Software' },
          { href: '/engineering-manufacturing/testing', label: 'Testing' },
          { href: '/engineering-manufacturing/vehicle-body-structure', label: 'Vehicle Body & Structure' },
        ],
      },
    },
    {
      when: ['/market-analysis'],
      secondary: { items: secondaryItems },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/market-analysis/equipment-market-outlook', label: 'Equipment Market Outlook' },
          { href: '/market-analysis/industry-news', label: 'Industry News' },
          { href: '/market-analysis/trends', label: 'Trends' },
        ],
      },
    },
  ],
  toggleMenu: {
    about: {
      // label: 'About',
      // items: utilities,
    },
    col1: {
      label: 'Topics',
      items: [
        ...topics,
      ],
    },
    col2: {
      label: 'Exclusives',
      items: [
        ...exclusives,
      ],
    },
    col3: {
      label: 'Expert Insights',
      items: expertInsights,
    },
    col4: {
      label: 'Resources',
      items: utilities,
    },
  },
  footer: {
    topics,
    more: exclusives,
    items: [
      ...utilities,
      { href: '/site-map', label: 'Site Map' },
    ],
  },
};
