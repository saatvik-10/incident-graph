import { z } from 'zod';

export const InvestigationFindingsSchema = z.object({
  confirmedEvidence: z.array(z.string()),
  possibleExplanations: z.array(z.string()),
  missingInformation: z.array(z.string()),
  confidence: z.enum(['low', 'medium', 'high']),
});

export type InvestigationFindings = z.infer<typeof InvestigationFindingsSchema>;
