const { get } = require('@mindful-web/object-path');

const cookieNames = ['prestitialState'];

module.exports = () => (req, res, next) => {
  cookieNames.forEach((cookieName) => {
    const hasCookie = Boolean(get(req, `cookies.${cookieName}`));
    const cookieValue = get(req, `cookies.${cookieName}`);

    res.locals[`${cookieName}`] = { hasCookie, cookieValue, cookieName };
  });
  next();
};
