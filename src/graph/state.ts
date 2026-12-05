import { StateSchema, ReducedValue } from '@langchain/langgraph';
import { InvestigationFindingsSchema } from './schemas/investigation-findings.schema';
import { z } from 'zod';

export const IncidentState = new StateSchema({
  userInput: z.string(),
  analysis: z.string().default(''),
  needMoreInfo: z.boolean().default(false),
  followUpQuestion: z.string().default(''),
  diagnosis: z.string().default(''),

  databaseFindings: InvestigationFindingsSchema,
  deploymentFindings: InvestigationFindingsSchema,
  logFindings: InvestigationFindingsSchema,

  additionalInfo: new ReducedValue(z.string().default(''), {
    reducer: (c: string, u: string) => (c ? `${c}\n${u}` : u),
  }),
});

export type IncidentStateType = typeof IncidentState.State;
