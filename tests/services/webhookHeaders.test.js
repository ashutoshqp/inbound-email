const { buildWebhookHeaders, validateWebhookConfig } = require('../../services/webhookHeaders');

describe('Webhook Headers Service', () => {
  const webhookConfig = {
    WEBHOOK_URL: 'https://test.webhook.com',
    WEBHOOK_API_KEY: 'test-api-key',
    WEBHOOK_ORG_ID: 'test-org-id'
  };

  describe('buildWebhookHeaders', () => {
    it('should include X-API-Key and X-Org-Id headers', () => {
      const headers = buildWebhookHeaders(webhookConfig);

      expect(headers).toEqual({
        'Content-Type': 'application/json',
        'User-Agent': 'inbound-email-service/1.0',
        'X-API-Key': 'test-api-key',
        'X-Org-Id': 'test-org-id'
      });
    });
  });

  describe('validateWebhookConfig', () => {
    it('should pass when webhook headers are configured', () => {
      expect(() => validateWebhookConfig(webhookConfig)).not.toThrow();
    });

    it('should pass when no webhook is configured', () => {
      expect(() => validateWebhookConfig({
        WEBHOOK_URL: null,
        WEBHOOK_RULES: null,
        WEBHOOK_API_KEY: null,
        WEBHOOK_ORG_ID: null
      })).not.toThrow();
    });

    it('should throw when webhook is configured without headers', () => {
      expect(() => validateWebhookConfig({
        WEBHOOK_URL: 'https://test.webhook.com',
        WEBHOOK_API_KEY: null,
        WEBHOOK_ORG_ID: null
      })).toThrow('WEBHOOK_API_KEY and WEBHOOK_ORG_ID are required');
    });
  });
});
