import { ApiConfig } from '../types';

/**
 * TRM LABS INTEGRATION
 * checks wallet addresses for sanctions and risk.
 */
// export const checkTrmRisk = async (wallet: string, config: ApiConfig) => {
//   if (!config.trmKey) {
//     console.log('[Mock] TRM Labs: Key missing, returning simulation.');
//     await new Promise(r => setTimeout(r, 1500));
//     return { 
//       riskScore: 85, 
//       categories: ['Sanctions', 'Darknet Market'], 
//       entity: 'Unknown Entity' 
//     };
//   }

//   try {
//     // Using TRM public screening endpoint structure
//     const response = await fetch('https://api.trmlabs.com/public/v1/sanctions/screening', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Basic ${btoa(config.trmKey + ':')}`
//       },
//       body: JSON.stringify([{ address: wallet, currency: 'eth' }])
//     });

//     if (!response.ok) throw new Error(`TRM API Error: ${response.statusText}`);
//     const data = await response.json();
//     return data[0] || { riskScore: 0, categories: [] };
//   } catch (e) {
//     console.error('TRM Labs Call Failed', e);
//     throw e;
//   }
// };

/**
 * LIGHTPANDA INTEGRATION
 * Captures dashboard screenshot via headless browser service.
 */
export const captureLightpandaEvidence = async (url: string, config: ApiConfig) => {
  if (!config.lightpandaEndpoint) {
    console.log('[Mock] Lightpanda: No endpoint, returning placeholder.');
    await new Promise(r => setTimeout(r, 1200));
    return 'https://picsum.photos/800/400'; // Placeholder evidence
  }

  try {
    const response = await fetch(config.lightpandaEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, action: 'screenshot' })
    });
    
    if (!response.ok) throw new Error('Lightpanda Service Failed');
    const data = await response.json();
    return data.screenshotUrl;
  } catch (e) {
    console.error('Lightpanda Call Failed', e);
    throw e;
  }
};

/**
 * SKYFLOW INTEGRATION
 * Tokenizes sensitive PII data.
 */
export const tokenizeWithSkyflow = async (piiData: string[], config: ApiConfig) => {
  if (!config.skyflowVaultUrl || !config.skyflowBearerToken) {
    console.log('[Mock] Skyflow: Config missing, simulating vault.');
    await new Promise(r => setTimeout(r, 1000));
    return {
      tokens: piiData.map(p => `tok_${Math.random().toString(36).substr(2, 8)}`),
      vaultId: 'vault_8823_mock'
    };
  }

  try {
    const response = await fetch(`${config.skyflowVaultUrl}/v1/tokenize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.skyflowBearerToken}`
      },
      body: JSON.stringify({
        records: piiData.map(data => ({
          fields: { pii_field: data } // Assuming a generic schema
        }))
      })
    });

    if (!response.ok) throw new Error('Skyflow API Failed');
    return await response.json();
  } catch (e) {
    console.error('Skyflow Call Failed', e);
    throw e;
  }
};

/**
 * SANITY INTEGRATION
 * Publishes incident report to Content Lake.
 */
export const publishToSanity = async (incident: any, config: ApiConfig) => {
  if (!config.sanityProjectId || !config.sanityDataset || !config.sanityToken) {
    console.log('[Mock] Sanity: Config missing, simulating publish.');
    await new Promise(r => setTimeout(r, 1000));
    return { status: 'published', docId: 'drafts.inc_' + Date.now() };
  }

  try {
    const mutations = [{
      createOrReplace: {
        _id: `incident_${Date.now()}`,
        _type: 'incidentReport', // Assuming schema name
        title: incident.title,
        summary: incident.summary,
        severity: incident.severity,
        riskScore: incident.riskScore,
        publishedAt: new Date().toISOString()
      }
    }];

    const response = await fetch(
      `https://${config.sanityProjectId}.api.sanity.io/v2021-06-07/data/mutate/${config.sanityDataset}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.sanityToken}`
        },
        body: JSON.stringify({ mutations })
      }
    );

    if (!response.ok) throw new Error('Sanity API Failed');
    return await response.json();
  } catch (e) {
    console.error('Sanity Call Failed', e);
    throw e;
  }
};

/**
 * POSTMAN FLOWS INTEGRATION
 * Triggers a webhook to replay the workflow visually.
 */
export const triggerPostmanWebhook = async (payload: any, config: ApiConfig) => {
  if (!config.postmanWebhookUrl) {
    console.log('[Mock] Postman: No webhook, skipping.');
    return;
  }

  try {
    await fetch(config.postmanWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (e) {
    console.error('Postman Webhook Failed', e);
    // Don't throw, just log
  }
};