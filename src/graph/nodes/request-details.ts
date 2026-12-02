import { interrupt } from '@langchain/langgraph';
import type { IncidentStateType } from '../state';

export async function requestDetails(state: IncidentStateType) {
  const additionalInfo = interrupt({
    type: 'request_details',
    question: state.followUpQuestion,
  });

  return {
    additionalInfo,
  };
}
