const { buildWebhookHeaders, validateWebhookConfig } = require('../../services/webhookHeaders');

describe('Webhook Headers Service', () => {
  const webhookConfig = {
    WEBHOOK_URL: 'https://test.webhook.com',
    GOLAIN_API_KEY: 'test-api-key',
    GOLAIN_ORG_ID: 'test-org-id'
  };

  describe('buildWebhookHeaders', () => {
    it('should include Authorization and ORG-ID headers', () => {
      const headers = buildWebhookHeaders(webhookConfig);

      expect(headers).toEqual({
        'Content-Type': 'application/json',
        'User-Agent': 'inbound-email-service/1.0',
        'Authorization': 'APIKEY test-api-key',
        'ORG-ID': 'test-org-id'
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
        GOLAIN_API_KEY: null,
        GOLAIN_ORG_ID: null
      })).not.toThrow();
    });

    it('should throw when webhook is configured without headers', () => {
      expect(() => validateWebhookConfig({
        WEBHOOK_URL: 'https://test.webhook.com',
        GOLAIN_API_KEY: null,
        GOLAIN_ORG_ID: null
      })).toThrow('GOLAIN_API_KEY and GOLAIN_ORG_ID are required');
    });
  });
});
