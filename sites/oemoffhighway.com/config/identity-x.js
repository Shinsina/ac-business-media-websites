const configureIdentityX = require('@ac-business-media/package-global/config/identity-x');
const formDefault = require('@ac-business-media/package-global/config/identity-x/default');

formDefault.anonymousCta = 'Register on Forconstructionpros.com to download this document, gain access to premium content, and more.';

module.exports = configureIdentityX({
  appId: '5e28a32058e67b0e9455ae3e',
  activeCustomFieldIds: [
    '62e2d2cad4b0e25d0eab65c4', // Primary Business
    '62e2d4927a42681cc8c0dec4', // Job Title
  ],
  forms: {
    default: formDefault,
  },
});
