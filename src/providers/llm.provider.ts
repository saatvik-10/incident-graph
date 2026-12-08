import { ChatOpenRouter } from '@langchain/openrouter';
import { InvestigationFindingsSchema } from '../graph/schemas/investigation-findings.schema';
import { IncidentAnalysisSchema } from '../graph/schemas/incident-analysis.schema';
import { IncidentReportSchema } from '../graph/schemas/incident-report.schema';

export const llm = new ChatOpenRouter({
  model: 'nvidia/nemotron-3.5-super-vl:free',
  temperature: 0,
  apiKey: process.env.OPENROUTER_API_KEY!,
});

export const incidentAnalyzer = llm.withStructuredOutput(
  IncidentAnalysisSchema,
  {
    method: 'functionCalling',
  },
);

export const databaseInvestigator = llm.withStructuredOutput(
  InvestigationFindingsSchema,
  {
    method: 'functionCalling',
  },
);

export const logsInvestigator = llm.withStructuredOutput(
  InvestigationFindingsSchema,
  {
    method: 'functionCalling',
  },
);

export const deploymentInvestigator = llm.withStructuredOutput(
  InvestigationFindingsSchema,
  {
    method: 'functionCalling',
  },
);

export const incidentReportGenerator = llm.withStructuredOutput(
  IncidentReportSchema,
  {
    method: 'functionCalling',
  },
);
