import type { GraphNode } from '@langchain/langgraph';
import type { IncidentStateType } from '../state';
import { logsInvestigator } from '../../providers/llm.provider';
import { analyzeLogPrompt } from '../../prompts/analyze-log.prompt';

export const analyzeLogs: GraphNode<IncidentStateType> = async (state) => {
  console.log('Analyzing Logs');

  const res = await logsInvestigator.invoke([
    {
      role: 'system',
      content: analyzeLogPrompt,
    },
    {
      role: 'user',
      content: `
        Original Incident:
        ${state.userInput}

        Additional Information:
        ${state.additionalInfo || 'No additional information provided!'} 
      `,
    },
  ]);

  return {
    logFindings: res,
  };
};
