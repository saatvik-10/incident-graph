import type { GraphNode } from '@langchain/langgraph';
import type { IncidentStateType } from '../state';
import { llm } from '../../providers/llm.provider';
import { analyzeLogPrompt } from '../../prompts/analyze-log.prompt';

export const checkDatabase: GraphNode<IncidentStateType> = async (state) => {
  console.log('Investigating Database');

  const res = await llm.invoke([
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
    logFindings: String(res.content),
  };
};
