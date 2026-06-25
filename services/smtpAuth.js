const crypto = require('crypto');

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));

  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }

  return crypto.timingSafeEqual(bufA, bufB);
}

function validateCredentials(username, password, config) {
  if (!username || !password || !config.SMTP_USER || !config.SMTP_PASS) {
    return { valid: false };
  }

  const userValid = safeEqual(username, config.SMTP_USER);
  const passValid = safeEqual(password, config.SMTP_PASS);

  return { valid: userValid && passValid };
}

function validateAuthConfig(config) {
  if (config.SMTP_AUTH_ENABLED && (!config.SMTP_USER || !config.SMTP_PASS)) {
    throw new Error('SMTP_AUTH_ENABLED requires SMTP_USER and SMTP_PASS');
  }
}

function createOnAuthHandler(config, logger) {
  return function onAuth(auth, session, callback) {
    let valid = false;

    if (auth.method === 'CRAM-MD5') {
      valid = safeEqual(auth.username, config.SMTP_USER) &&
        auth.validatePassword(config.SMTP_PASS);
    } else {
      valid = validateCredentials(auth.username, auth.password, config).valid;
    }

    if (valid) {
      if (logger) {
        logger.info('SMTP authentication successful', { username: auth.username });
      }
      return callback(null, { user: auth.username });
    }

    if (logger) {
      logger.warn('SMTP authentication failed', { username: auth.username });
    }

    return callback(new Error('Invalid username or password'));
  };
}

module.exports = {
  validateCredentials,
  validateAuthConfig,
  createOnAuthHandler
};
