function buildWebhookHeaders(config) {
  return {
    'Content-Type': 'application/json',
    'User-Agent': 'inbound-email-service/1.0',
    'X-API-Key': config.WEBHOOK_API_KEY,
    'X-Org-Id': config.WEBHOOK_ORG_ID
  };
}

function validateWebhookConfig(config) {
  const hasWebhook = config.WEBHOOK_URL || config.WEBHOOK_RULES;

  if (hasWebhook && (!config.WEBHOOK_API_KEY || !config.WEBHOOK_ORG_ID)) {
    throw new Error('WEBHOOK_API_KEY and WEBHOOK_ORG_ID are required');
  }
}

module.exports = {
  buildWebhookHeaders,
  validateWebhookConfig
};
