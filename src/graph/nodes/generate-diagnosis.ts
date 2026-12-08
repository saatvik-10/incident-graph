import type { GraphNode } from '@langchain/langgraph';
import type { IncidentStateType } from '../state';
import { incidentReportGenerator } from '../../providers/llm.provider';
import { generateDiagnosisPrompt } from '../../prompts/generate-diagnosis.prompt';

export const generateDiagnosis: GraphNode<IncidentStateType> = async (
  state,
) => {
  console.log('Generating diagnosis...');

  const report = await incidentReportGenerator.invoke([
    {
      role: 'system',
      content: generateDiagnosisPrompt,
    },
    {
      role: 'user',
      content: `
        Original incident:
        ${state.userInput}

        Additional information:
        ${state.additionalInfo}

        Investigation synthesis:
        ${state.analysis}
      `,
    },
  ]);

  const rootCause = report.confirmedRootCause?.trim().toLowerCase();

  const invalidRootCauses = [
    'none',
    'unknown',
    'n/a',
    'not established',
    'undetermined',
  ];

  if (!rootCause || invalidRootCauses.includes(rootCause)) {
    report.confirmedRootCause = null;
  }

  return {
    diagnosis: JSON.stringify(report, null, 2),
  };
};
