function buildWebhookHeaders(config) {
  return {
    'Content-Type': 'application/json',
    'User-Agent': 'inbound-email-service/1.0',
    'Authorization': `APIKEY ${config.GOLAIN_API_KEY}`,
    'ORG-ID': config.GOLAIN_ORG_ID
  };
}

function validateWebhookConfig(config) {
  const hasWebhook = config.WEBHOOK_URL || config.WEBHOOK_RULES;

  if (hasWebhook && (!config.GOLAIN_API_KEY || !config.GOLAIN_ORG_ID)) {
    throw new Error('GOLAIN_API_KEY and GOLAIN_ORG_ID are required');
  }
}

module.exports = {
  buildWebhookHeaders,
  validateWebhookConfig
};
