const configureIdentityX = require('@ac-business-media/package-global/config/identity-x');
const formDefault = require('@ac-business-media/package-global/config/identity-x/default');

formDefault.anonymousCta = 'Register on Forconstructionpros.com to download this document, gain access to premium content, and more.';

module.exports = configureIdentityX({
  appId: '5e28a33658e67bda3655ae3f',
  activeCustomFieldIds: [
    // Genral SDC
    '62180eeb1387c76c5cfd48b2', // Primary Business
    '6218031913ad4de232c5880f', // Job Title
  ],
  forms: {
    default: formDefault,
  },
});
