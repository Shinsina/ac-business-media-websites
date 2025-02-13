const configureIdentityX = require('@ac-business-media/package-global/config/identity-x');
const formDefault = require('@ac-business-media/package-global/config/identity-x/default');

formDefault.anonymousCta = 'Register on Forconstructionpros.com to download this document, gain access to premium content, and more.';

module.exports = configureIdentityX({
  appId: '5e28a2eb58e67b3a7055ae3c',
  activeCustomFieldIds: [
    // Genral FCP
    '634c4b9088704698d8ccb0bf', // Primary Business
    '634c4d0c887046e3f9ccb0c0', // Job Title
    // // asphalt
    // '66436fceafb6131c4a841f26',
    // '66437894235da5b2358f59e9',
    // // concrete
    // '664370dc0635be5a37ae38f5',
    // '66437775eab51a24312718de',
    // // equipment
    // '664b5f1cafb6137ba8469acc',
    // '664b5d760635bea8c46106f0',
    // // pavement
    // '664b630aeab51a9936d99d59',
    // '664b61a70635be184a616332',
    // // rental
    // '664b66b5a370d8a8013ab885',
    // '664b6576eab51a8a95d9d881',
  ],
  forms: {
    default: formDefault,
  },
});
