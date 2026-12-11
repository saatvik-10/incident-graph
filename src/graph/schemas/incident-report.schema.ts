import { z } from 'zod';

export const ReportEvidenceSchema = z.object({
  observation: z.string(),

  classification: z.enum(['reported_observation', 'verified_evidence']),

  investigator: z.enum([
    'incident_context',
    'database',
    'deployment',
    'application_logs',
  ]),

  sourceType: z
    .enum([
      'application_log',
      'database_log',
      'deployment_record',
      'metric',
      'trace',
      'other',
    ])
    .nullable(),

  sourceReference: z.string().nullable(),
});

export const IncidentReportSchema = z.object({
  summary: z.string(),
  confirmedRootCause: z.string().nullable(),
  likelyCauses: z.array(z.string()),
  overallConfidence: z.enum(['low', 'medium', 'high']),
  evidence: z.array(ReportEvidenceSchema),
  recommendedActions: z.array(z.string()),
  remainingUncertainties: z.array(z.string()),
});

export type ReportEvidence = z.infer<typeof ReportEvidenceSchema>;

export type IncidentReport = z.infer<typeof IncidentReportSchema>;
