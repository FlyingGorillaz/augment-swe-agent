import { Workflow, WorkflowStep } from '../types/workflow';

export class WorkflowEngine {
  private workflows: Map<string, Workflow>;

  constructor() {
    this.workflows = new Map();
  }

  async executeWorkflow(workflowId: string, input: Record<string, any>): Promise<Record<string, any>> {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) {
      throw new Error(`Workflow ${workflowId} not found`);
    }

    const results: Record<string, any> = {};
    const completed = new Set<string>();

    while (completed.size < workflow.steps.length) {
      const readySteps = this.getReadySteps(workflow, completed);
      
      await Promise.all(readySteps.map(async (step) => {
        try {
          results[step.id] = await this.executeStep(step, input, results);
          completed.add(step.id);
        } catch (error) {
          console.error(`Error executing step ${step.id}:`, error);
          throw error;
        }
      }));
    }

    return results;
  }

  private getReadySteps(workflow: Workflow, completed: Set<string>): WorkflowStep[] {
    return workflow.steps.filter(step => {
      if (completed.has(step.id)) return false;
      return step.dependencies.every(depId => completed.has(depId));
    });
  }

  private async executeStep(
    step: WorkflowStep, 
    input: Record<string, any>,
    previousResults: Record<string, any>
  ): Promise<any> {
    // This will be expanded with actual tool execution logic
    console.log(`Executing step ${step.id} of type ${step.type}`);
    return null;
  }

  registerWorkflow(workflow: Workflow): void {
    this.workflows.set(workflow.id, workflow);
  }
}