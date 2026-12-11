import { z } from 'zod';

export const VerifiedEvidenceSchema = z.object({
  observation: z.string(),
  sourceType: z.enum([
    'application_log',
    'database_log',
    'deployment_record',
    'metric',
    'trace',
    'other',
  ]),
  sourceReference: z.string(),
});

export const InvestigationFindingsSchema = z.object({
  reportedObservations: z.array(z.string()),
  verifiedEvidence: z.array(VerifiedEvidenceSchema),
  possibleExplanations: z.array(z.string()),
  missingInformation: z.array(z.string()),
  confidence: z.enum(['low', 'medium', 'high']),
});

export type VerifiedEvidence = z.infer<typeof VerifiedEvidenceSchema>;

export type InvestigationFindings = z.infer<typeof InvestigationFindingsSchema>;
