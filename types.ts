// export enum FlowStatus {
//   IDLE = 'IDLE',
//   RECORDING = 'RECORDING',
//   PROCESSING_TRANSCRIPT = 'PROCESSING_TRANSCRIPT',
//   ANALYZING_REDISVL = 'ANALYZING_REDISVL',
//   CHECKING_TRM = 'CHECKING_TRM',
//   GATHERING_EVIDENCE = 'GATHERING_EVIDENCE',
//   TOKENIZING_SKYFLOW = 'TOKENIZING_SKYFLOW',
//   PUBLISHING_SANITY = 'PUBLISHING_SANITY',
//   COMPLETED = 'COMPLETED'
// }

// export interface LogEntry {
//   id: string;
//   timestamp: string;
//   source: 'MCPTotal.ai' | 'RedisVL' | 'TRM Labs' | 'Skyflow' | 'Lightpanda' | 'Sanity' | 'System' | 'Postman';
//   message: string;
//   status: 'info' | 'success' | 'warning' | 'error';
// }

// export interface IncidentData {
//   title: string;
//   severity: 'SEV-1' | 'SEV-2' | 'SEV-3';
//   summary: string;
//   rootCause: string;
//   detectedPII: string[];
//   detectedWallets: string[];
//   riskScore: number;
//   statusPageUrl?: string;
//   evidenceUrl?: string;
//   trmRiskDetails?: any;
//   skyflowVaultId?: string;
// }

// export interface ApiConfig {
//   trmKey?: string;
//   skyflowVaultUrl?: string;
//   skyflowBearerToken?: string;
//   sanityProjectId?: string;
//   sanityDataset?: string;
//   sanityToken?: string;
//   lightpandaEndpoint?: string; // URL to a service running Lightpanda
//   postmanWebhookUrl?: string;
// }

// export const DEFAULT_TRANSCRIPT = `
// Okay everyone, let's start the Sev-1 post-mortem. The issue started at 10:00 AM UTC.
// It looks like a database migration failed on the payment shard.
// User Alice Smith (alice.smith@example.com) reported she couldn't withdraw funds to her wallet 0x742d35Cc6634C0532925a3b844Bc454e4438f44e.
// We found that the connection pool was exhausted.
// We need to rollback the schema change immediately.
// Also, check the logs for user Bob Jones (bob.jones@test.co) who also reported failures.
// `;


export enum FlowStatus {
  IDLE = 'IDLE',
  RECORDING = 'RECORDING',
  PROCESSING_TRANSCRIPT = 'PROCESSING_TRANSCRIPT',
  ANALYZING_REDISVL = 'ANALYZING_REDISVL',
  GATHERING_EVIDENCE = 'GATHERING_EVIDENCE',
  TOKENIZING_SKYFLOW = 'TOKENIZING_SKYFLOW',
  PUBLISHING_SANITY = 'PUBLISHING_SANITY',
  COMPLETED = 'COMPLETED'
}

export interface LogEntry {
  id: string;
  timestamp: string;
  source: 'MCPTotal.ai' | 'RedisVL' | 'Skyflow' | 'Lightpanda' | 'Sanity' | 'System' | 'Postman';
  message: string;
  status: 'info' | 'success' | 'warning' | 'error';
}

export interface IncidentData {
  title: string;
  severity: 'SEV-1' | 'SEV-2' | 'SEV-3';
  summary: string;
  rootCause: string;
  detectedPII: string[];
  detectedWallets: string[];
  riskScore: number;
  statusPageUrl?: string;
  evidenceUrl?: string;
  skyflowVaultId?: string;
}

export interface ApiConfig {
  skyflowVaultUrl?: string;
  skyflowBearerToken?: string;
  sanityProjectId?: string;
  sanityDataset?: string;
  sanityToken?: string;
  lightpandaEndpoint?: string; // URL to a service running Lightpanda
  postmanWebhookUrl?: string;
}

export const DEFAULT_TRANSCRIPT = `
Okay everyone, let's start the Sev-1 post-mortem. The issue started at 10:00 AM UTC.
It looks like a database migration failed on the payment shard.
User Alice Smith (alice.smith@example.com) reported she couldn't withdraw funds.
We found that the connection pool was exhausted.
We need to rollback the schema change immediately.
Also, check the logs for user Bob Jones (bob.jones@test.co) who also reported failures.
`;
