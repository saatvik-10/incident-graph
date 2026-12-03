import type { GraphNode } from '@langchain/langgraph';
import type { IncidentStateType } from '../state';
import { llm } from '../../providers/llm.provider';
import { combineFindingsPrompt } from '../../prompts/combine-findings.prompt';

export const combineFindings: GraphNode<IncidentStateType> = async (state) => {
  console.log('Investigating Database');

  const res = await llm.invoke([
    {
      role: 'system',
      content: combineFindingsPrompt,
    },
    {
      role: 'user',
      content: `
            Database findings:
            ${state.databaseFindings}

            Deployment findings:
            ${state.deploymentFindings}

            Application log findings:
            ${state.logFindings}
            `,
    },
  ]);

  return {
    analysis: String(res.content),
  };
};
