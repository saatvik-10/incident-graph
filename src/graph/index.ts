import { StateGraph, START, END, MemorySaver } from '@langchain/langgraph';
import { IncidentState } from './state';
import { analyzeIncident } from './nodes/analyze-incident';
import { requestDetails } from './nodes/request-details';
import { generateDiagnosis } from './nodes/generate-diagnosis';
import { routeAfterAnalysis } from './edges/routing';
import { checkDatabase } from './nodes/check-database';
import { checkDeployment } from './nodes/check-deployment';
import { analyzeLogs } from './nodes/analyze-logs';
import { combineFindings } from './nodes/combine-findings';

const builder = new StateGraph(IncidentState)
  .addNode('analyzeIncident', analyzeIncident)
  .addNode('requestDetails', requestDetails)
  .addNode('startInvestigation', () => ({}))
  .addNode('checkDatabase', checkDatabase)
  .addNode('checkDeployment', checkDeployment)
  .addNode('analyzeLogs', analyzeLogs)
  .addNode('combineFindings', combineFindings)
  .addNode('generateDiagnosis', generateDiagnosis)

  .addEdge(START, 'analyzeIncident')

  .addConditionalEdges('analyzeIncident', routeAfterAnalysis)
  .addEdge('requestDetails', 'analyzeIncident')

  .addConditionalEdges('startInvestigation', () => [
    'checkDatabase',
    'checkDeployment',
    'analyzeLogs',
  ])

  .addEdge('checkDatabase', 'combineFindings')
  .addEdge('checkDeployment', 'combineFindings')
  .addEdge('analyzeLogs', 'combineFindings')

  .addEdge('combineFindings', 'generateDiagnosis')
  .addEdge('generateDiagnosis', END);

const checkpointer = new MemorySaver();

export const incidentGraph = builder.compile({
  checkpointer,
});
