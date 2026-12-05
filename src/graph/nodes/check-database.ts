import type { GraphNode } from '@langchain/langgraph';
import type { IncidentStateType } from '../state';

import { databaseInvestigator } from '../../providers/llm.provider';
import { checkDatabasePrompt } from '../../prompts/check-database.prompt';

export const checkDatabase: GraphNode<IncidentStateType> = async (state) => {
  console.log('Investigating Database');

  const res = await databaseInvestigator.invoke([
    {
      role: 'system',
      content: checkDatabasePrompt,
    },
    {
      role: 'user',
      content: `
        Original Incident:
        ${state.userInput}

        Initial analysis:
        ${state.analysis}

        Additional Information:
        ${state.additionalInfo || 'No additional information provided!'}
      `,
    },
  ]);

  return {
    databaseFindings: res,
  };
};
