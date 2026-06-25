const {
  validateCredentials,
  validateAuthConfig,
  createOnAuthHandler
} = require('../../services/smtpAuth');

describe('SMTP Auth Service', () => {
  const authConfig = {
    SMTP_USER: 'testuser',
    SMTP_PASS: 'testpass'
  };

  describe('validateCredentials', () => {
    it('should accept valid credentials', () => {
      const result = validateCredentials('testuser', 'testpass', authConfig);
      expect(result.valid).toBe(true);
    });

    it('should reject wrong password', () => {
      const result = validateCredentials('testuser', 'wrongpass', authConfig);
      expect(result.valid).toBe(false);
    });

    it('should reject wrong username', () => {
      const result = validateCredentials('wronguser', 'testpass', authConfig);
      expect(result.valid).toBe(false);
    });

    it('should reject empty credentials', () => {
      expect(validateCredentials('', 'testpass', authConfig).valid).toBe(false);
      expect(validateCredentials('testuser', '', authConfig).valid).toBe(false);
      expect(validateCredentials(null, 'testpass', authConfig).valid).toBe(false);
    });
  });

  describe('validateAuthConfig', () => {
    it('should pass when auth is disabled', () => {
      expect(() => validateAuthConfig({ SMTP_AUTH_ENABLED: false })).not.toThrow();
    });

    it('should pass when auth is enabled with credentials', () => {
      expect(() => validateAuthConfig({
        SMTP_AUTH_ENABLED: true,
        SMTP_USER: 'testuser',
        SMTP_PASS: 'testpass'
      })).not.toThrow();
    });

    it('should throw when auth is enabled without credentials', () => {
      expect(() => validateAuthConfig({
        SMTP_AUTH_ENABLED: true,
        SMTP_USER: null,
        SMTP_PASS: null
      })).toThrow('SMTP_AUTH_ENABLED requires SMTP_USER and SMTP_PASS');
    });
  });

  describe('createOnAuthHandler', () => {
    it('should call callback with user on valid credentials', () => {
      const onAuth = createOnAuthHandler(authConfig);
      const callback = jest.fn();

      onAuth({ method: 'PLAIN', username: 'testuser', password: 'testpass' }, {}, callback);

      expect(callback).toHaveBeenCalledWith(null, { user: 'testuser' });
    });

    it('should call callback with error on invalid credentials', () => {
      const onAuth = createOnAuthHandler(authConfig);
      const callback = jest.fn();

      onAuth({ method: 'LOGIN', username: 'testuser', password: 'wrong' }, {}, callback);

      expect(callback).toHaveBeenCalledWith(expect.any(Error));
      expect(callback.mock.calls[0][0].message).toBe('Invalid username or password');
    });
  });
});
