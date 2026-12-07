import { Command } from '@langchain/langgraph';
import { incidentGraph } from '../graph';

const config = {
  configurable: {
    thread_id: 'incident-001',
  },
};

const initialResult = await incidentGraph.invoke(
  {
    userInput: 'My API is returning HTTP 500 errors.',
  },
  config,
);

const interrupts = (
  initialResult as typeof initialResult & {
    __interrupt__?: {
      id: string;
      value: {
        type: string;
        question: string;
      };
    }[];
  }
).__interrupt__;

console.log('Interrupt payload:', interrupts?.[0]?.value);

const resumedResult = await incidentGraph.invoke(
  new Command({
    resume: 'Database logs show connection timeouts.',
  }),
  config,
);

console.log('Resumed result:', resumedResult);

const resumedInterrupts = (
  resumedResult as typeof resumedResult & {
    __interrupt__?: {
      id: string;
      value: {
        type: string;
        question: string;
      };
    }[];
  }
).__interrupt__;

if (resumedInterrupts?.length) {
  const secondResumedResult = await incidentGraph.invoke(
    new Command({
      resume: 'The issue started immediately after yesterday’s deployment.',
    }),
    config,
  );

  console.log('Second resume:', secondResumedResult);
}
