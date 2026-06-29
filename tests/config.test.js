describe('Configuration', () => {
  beforeEach(() => {
    // Clear module cache to ensure fresh config load
    jest.resetModules();
  });

  it('should load configuration with defaults', () => {
    const config = require('../config');

    expect(config.WEBHOOK_URL).toBe('https://test.webhook.com');
    expect(config.GOLAIN_API_KEY).toBe('test-api-key');
    expect(config.GOLAIN_ORG_ID).toBe('test-org-id');
    expect(config.PORT).toBe('2525');
    expect(config.MAX_FILE_SIZE).toBe('5242880');
    expect(config.BUCKET_NAME).toBe('test-bucket');
    expect(config.SMTP_SECURE).toBe(false);
    expect(config.SMTP_AUTH_ENABLED).toBe(false);
    expect(config.WEBHOOK_CONCURRENCY).toBe('5');
  });

  it('should have AWS S3 client configured', () => {
    const config = require('../config');
    
    expect(config.s3).toBeDefined();
    expect(typeof config.s3.upload).toBe('function');
    expect(typeof config.s3.headBucket).toBe('function');
  });

  it('should parse SMTP_SECURE as boolean', () => {
    process.env.SMTP_SECURE = 'true';
    jest.resetModules();
    const config = require('../config');
    expect(config.SMTP_SECURE).toBe(true);

    process.env.SMTP_SECURE = 'false';
    jest.resetModules();
    const config2 = require('../config');
    expect(config2.SMTP_SECURE).toBe(false);
  });

  it('should use environment variables when set', () => {
    process.env.WEBHOOK_URL = 'https://custom.webhook.com';
    process.env.PORT = '3000';
    process.env.MAX_FILE_SIZE = '10485760';
    
    jest.resetModules();
    const config = require('../config');

    expect(config.WEBHOOK_URL).toBe('https://custom.webhook.com');
    expect(config.PORT).toBe('3000');
    expect(config.MAX_FILE_SIZE).toBe('10485760');
  });

  it('should parse SMTP auth settings from environment', () => {
    process.env.SMTP_AUTH_ENABLED = 'true';
    process.env.SMTP_ALLOW_INSECURE_AUTH = 'true';
    process.env.SMTP_USER = 'mailuser';
    process.env.SMTP_PASS = 'secret';

    jest.resetModules();
    const config = require('../config');

    expect(config.SMTP_AUTH_ENABLED).toBe(true);
    expect(config.SMTP_ALLOW_INSECURE_AUTH).toBe(true);
    expect(config.SMTP_USER).toBe('mailuser');
    expect(config.SMTP_PASS).toBe('secret');
  });

  it('should parse webhook header settings from environment', () => {
    process.env.GOLAIN_API_KEY = 'prod-api-key';
    process.env.GOLAIN_ORG_ID = 'org-123';

    jest.resetModules();
    const config = require('../config');

    expect(config.GOLAIN_API_KEY).toBe('prod-api-key');
    expect(config.GOLAIN_ORG_ID).toBe('org-123');
  });
});