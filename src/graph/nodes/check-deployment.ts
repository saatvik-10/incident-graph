import type { GraphNode } from '@langchain/langgraph';
import type { IncidentStateType } from '../state';
import { deploymentInvestigator } from '../../providers/llm.provider';
import { checkDeploymentPrompt } from '../../prompts/check-deployment.prompt';

export const checkDeployment: GraphNode<IncidentStateType> = async (state) => {
  console.log('Investigating Deployment');

  const res = await deploymentInvestigator.invoke([
    {
      role: 'system',
      content: checkDeploymentPrompt,
    },
    {
      role: 'user',
      content: `
            Original Incident:
            ${state.userInput}

            Additional Information:
            ${state.additionalInfo || 'No additional information available'}
            `,
    },
  ]);

  return {
    deploymentFindings: res,
  };
};
