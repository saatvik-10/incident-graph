import type { GraphNode } from '@langchain/langgraph';
import type { IncidentStateType } from '../state';
import { llm } from '../../providers/llm.provider';
import { combineFindingsPrompt } from '../../prompts/combine-findings.prompt';

export const combineFindings: GraphNode<IncidentStateType> = async (state) => {
  console.log('Combining Findings');

  const res = await llm.invoke([
    {
      role: 'system',
      content: combineFindingsPrompt,
    },
    {
      role: 'user',
      content: `
        Database findings:
        ${JSON.stringify(state.databaseFindings, null, 2)}

        Deployment findings:
        ${JSON.stringify(state.deploymentFindings, null, 2)}

        Application log findings:
        ${JSON.stringify(state.logFindings, null, 2)}
      `,
    },
  ]);

  return {
    analysis: String(res.content),
  };
};
