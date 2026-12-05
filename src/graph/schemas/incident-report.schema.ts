import { z } from 'zod';

export const IncidentReportSchema = z.object({
  summary: z.string(),
  confirmedRootCause: z.string().nullable(),
  likelyCauses: z.array(z.string()),
  overallConfidence: z.enum(['low', 'medium', 'high']),
  evidence: z.array(z.string()),
  recommendedActions: z.array(z.string()),
  remainingUncertainties: z.array(z.string()),
});

export type IncidentReport = z.infer<typeof IncidentReportSchema>;
