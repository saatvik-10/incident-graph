import { Command } from '@langchain/langgraph';
import { incidentGraph } from '../graph';

const config = {
  configurable: {
    thread_id: 'incident-test-3',
  },
};

const initialResult = await incidentGraph.invoke(
  {
    userInput: `
      My API is returning HTTP 500 errors.
      Database logs show connection timeouts.
      Application logs show connection pool acquisition timeout exceptions.
      The issue started immediately after yesterday's deployment.
    `,
  },
  config,
);

type GraphResult = typeof initialResult & {
  __interrupt__?: {
    id: string;
    value: {
      type: string;
      question: string;
    };
  }[];
};

let result = initialResult as GraphResult;

console.log('\nInitial result:', result);

while (result.__interrupt__?.length) {
  const question = result.__interrupt__[0]?.value.question;

  console.log('\nGraph requested more information:', question);

  const resumedResult = await incidentGraph.invoke(
    new Command({
      resume:
        'The database timeouts and application exceptions occurred during the same incident window. The deployment was completed shortly before the errors began.',
    }),
    config,
  );

  result = resumedResult as GraphResult;

  console.log('\nResumed result:', result);
}

console.log('\nFinal diagnosis:', result.diagnosis);
