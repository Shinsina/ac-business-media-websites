const user = require('@ac-business-media/package-global/config/user');

const subscribe = {
  href: '/subscribe',
  label: 'Subscribe',
};

const topics = [
  { href: '/warehousing', label: 'Warehousing' },
  { href: '/transportation', label: 'Transportation' },
  { href: '/software-technology', label: 'Software & Tech' },
  { href: '/safety', label: 'Safety' },
  { href: '/sustainability', label: 'Sustainability' },
  { href: '/professional-development', label: 'Prof Dev' },
];

const secondary = [
  { href: '/magazine', label: 'Magazine' },
  { href: '/awards', label: 'Awards' },
  { href: '/events', label: 'Events' },
  { href: '/blogs', label: 'Expert Columns' },
  { href: '/webinars', label: 'Webinars' },
  { href: '/podcasts', label: 'Podcasts' },
  { href: '/premium-content', label: 'Premium Content' },
  { href: '/videos', label: 'Videos' },
  { href: 'https://www.supplychainnetworkmediakit.com/', label: 'Advertise', target: '_blank' },
  { href: '/contact-us', label: 'Contact Us' },
  // { href: 'https://www.supplychainlearningcenter.com/', label: 'Learning Center', target: '_blank' },
];

const exclusives = [
  { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
  { href: '/podcasts', label: 'Podcasts' },
  { href: '/premium-content', label: 'Premium Content' },
  { href: '/videos', label: 'Videos' },
  { href: '/webinars', label: 'Webinars' },
  { href: 'https://www.supplychainnetworkmediakit.com/', label: 'Advertise', target: '_blank' },
  // { href: 'https://www.supplychainnetworkmediakit.com/', label: 'Advertise', target: '_blank' },
];

const expertInsights = [
  // { href: '/blogs', label: 'Blogs' },
  { href: '/events', label: 'Events' },
  { href: '/magazine', label: 'Magazine' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/modex', label: 'MODEX' },
  { href: '/blogs', label: 'Expert Columns' },
  { href: '/awards', label: 'Awards' },
];

const utilities = [
  { href: '/contact-us', label: 'Contact Us' },
  { href: '/page/privacy-policy', label: 'Privacy Policy', target: '_blank' },
  { href: '/page/terms-conditions', label: 'Terms & Conditions', target: '_blank' },
];

const mobileMenu = {
  user,
  primary: [
    ...topics,
    { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
    { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
  ],
  secondary: [
    ...secondary,
    { href: '/events', label: 'Events' },
    { href: '/case-studies', label: 'Case Studies' },
    { href: '/modex', label: 'MODEX' },
    { href: '/blogs', label: 'Expert Columns' },
    { href: '/awards', label: 'Awards' },
    { href: '/profit-matters', label: 'Profit Matters' },
    { href: '/page/Subscribe-Links', label: 'Magazines' },
    { href: 'https://acbusiness.dragonforms.com/loading.do?omedasite=FLprefs&pk=managepref', label: 'Newsletters' },
    { href: 'https://www.supplychainnetworkmediakit.com/', label: 'Advertise', target: '_blank' },
  ],
};

const tertiaryItems = [
  {
    href: 'https://acbusiness.dragonforms.com/loading.do?omedasite=FLprefs&pk=managepref',
    label: 'Newsletter',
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
  topics: [
    ...topics,
    { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
    { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
  ],
  primary: {
    items: secondary,
  },
  secondary: {
    items: [
      ...topics,
      { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
      { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
    ],
  },
  tertiary,
  contexts: [
    {
      when: ['/warehousing'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/warehousing/material-handling-equipment', label: 'Material Handling Equipment' },
          { href: '/warehousing/micro-fulfillment', label: 'Micro-Fulfillment' },
          { href: '/warehousing/automation', label: 'Automation' },
          { href: '/warehousing/ai-ar', label: 'AI/AR' },
          { href: '/warehousing/robotics', label: 'Robotics' },
          { href: '/warehousing/cold-storage', label: 'Cold Storage' },
          { href: '/warehousing/design-build', label: 'Design-Build' },
          { href: '/warehousing/grocery-retail', label: 'Grocery Retail' },
          { href: '/warehousing/foodservice', label: 'Foodservice' },
          { href: '/warehousing/packaging', label: 'Packaging' },
        ],
      },
    },
    {
      when: ['/transportation'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/transportation/electrification', label: 'Electrification' },
          { href: '/3pl-4pl', label: '3PL/4PL' },
          { href: '/transportation/cold-chain', label: 'Cold Chain' },
          { href: '/transportation/last-mile', label: 'Last-Mile' },
          { href: '/transportation/wms-tms', label: 'WMS/TMS' },
          { href: '/transportation/fleet-management', label: 'Fleet Management' },
          { href: '/transportation/automation', label: 'Automation' },
          { href: '/transportation/rail-intermodal', label: 'Rail & Intermodal' },
          { href: '/transportation/trucking', label: 'Trucking' },
          { href: '/transportation/air-cargo', label: 'Air Cargo' },
          { href: '/transportation/ocean-ports-carriers', label: 'Ocean Ports & Carriers' },
        ],
      },
    },
    {
      when: ['/software-technology'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/software-technology/software-solutions', label: 'Software Solutions' },
          { href: '/software-technology/robotics', label: 'Robotics' },
          { href: '/software-technology/automation', label: 'Automation' },
          { href: '/software-technology/wms-tms', label: 'WMS/TMS' },
          { href: '/software-technology/ai-ar', label: 'AI/AR' },
          { href: '/software-technology/e-commerce-solutions', label: 'E-Commerce Solutions' },
          { href: '/software-technology/emerging-technologies', label: 'Emerging Technologies' },
          { href: '/software-technology/supply-chain-visibility', label: 'Supply Chain Visibility' },
        ],
      },
    },
    {
      when: ['/safety'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/safety-security/regulations', label: 'Regulations' },
          { href: '/safety-security/sanitization', label: 'Sanitization' },
          { href: '/safety-security/pest-management', label: 'Pest Management' },
          { href: '/safety-security/food-safety', label: 'Food Safety' },
          { href: '/safety-security/worker-safety', label: 'Worker Safety' },
          { href: '/safety-security/plant-safety', label: 'Plant Safety' },
          { href: '/safety-security/risk-compliance', label: 'Risk/Compliance' },
        ],
      },
    },
    {
      when: ['/sustainability'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/sustainability/packaging', label: 'Packaging' },
          { href: '/sustainability/waste-reduction', label: 'Waste Reduction' },
          { href: '/sustainability/clean-energy', label: 'Clean Energy' },
          { href: '/sustainability/carbon-footprint', label: 'Carbon Footprint' },
          { href: '/sustainability/grocery-retail', label: 'Grocery Retail' },
          { href: '/sustainability/foodservice', label: 'Foodservice' },
          { href: '/sustainability/agriculture', label: 'Agriculture' },

        ],
      },
    },
    {
      when: ['/professional-development'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/professional-development/hiring', label: 'Hiring' },
          { href: '/professional-development/training', label: 'Training/Onboarding' },
          { href: '/professional-development/retention', label: 'Retention' },
          { href: '/professional-development/mentorship-programs', label: 'Mentorship Programs' },
          { href: '/professional-development/supply-chain-education', label: 'Supply Chain Education' },
          { href: 'https://www.supplychainlearningcenter.com/', label: 'Supply Chain Learning Center' },
        ],
      },
    },
    {
      when: ['/awards'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: '/awards/rock-stars-supply-chain', label: 'Rock Stars of the Supply Chain' },
          { href: '/awards/top-green-providers', label: 'Top Green Providers' },
          { href: '/awards/top-software-technology', label: 'Top Software & Technology' },
          { href: '/awards/top-3pl-cold-storage-providers', label: 'Top 3PL & Cold Storage Providers' },
          { href: '/awards/top-tech-startups', label: 'Top Tech Startups' },
          { href: '/awards/top-supply-chain-projects', label: 'Top Supply Chain Projects' },
          { href: '/awards/women-in-supply-chain', label: 'Women in Supply Chain' },
        ],
      },
    },
    {
      when: ['/podcasts'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: 'https://cms.megaphone.fm/channel/supplychain', label: 'L.I.N.K', target: '_blank' },
          { href: '/videos/link-live', label: 'L.I.N.K LIVE' },
          { href: 'https://cms.megaphone.fm/channel/linkeducate', label: 'L.I.N.K Educate', target: '_blank' },
        ],
      },
    },
    {
      when: ['/multimedia'],
      secondary: {
        items: [
          ...topics,
          { href: 'https://www.scnsummit.com/', label: 'SCN Summit', target: '_blank' },
          { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
        ],
      },
      tertiary: { items: tertiaryItems },
      primary: {
        items: [
          { href: 'https://cms.megaphone.fm/channel/supplychain', label: 'L.I.N.K', target: '_blank' },
          { href: '/videos/link-live', label: 'L.I.N.K LIVE' },
          { href: 'https://cms.megaphone.fm/channel/linkeducate', label: 'L.I.N.K Educate', target: '_blank' },
          { href: '/videos', label: 'Videos' },
          { href: '/videos/transportation-chain', label: 'Transportation Chain' },
          { href: '/awards', label: 'Awards' },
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
        { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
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
    topics: [
      ...topics,
      { href: 'https://www.womeninsupplychainforum.com/', label: 'WISC Forum', target: '_blank' },
    ],
    more: [
      ...exclusives,
      { href: '/awards', label: 'Awards' },
    ],
    items: [
      ...exclusives,
      ...utilities,
      { href: '/site-map', label: 'Site Map' },
    ],
  },
};
