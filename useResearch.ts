import { useState, useCallback, useRef } from 'react';
import type { AgentStep, GraphState, ResearchTask } from '@/types';
import { executeResearchWorkflow } from '@/engine/workflow';

export function useResearch() {
  const [task, setTask] = useState<ResearchTask | null>(null);
  const [steps, setSteps] = useState<AgentStep[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const stepsRef = useRef<AgentStep[]>([]);

  const startResearch = useCallback(async (query: string) => {
    if (!query.trim()) return;
    
    setIsRunning(true);
    stepsRef.current = [];
    setSteps([]);

    const newTask: ResearchTask = {
      id: `task_${Date.now()}`,
      query: query.trim(),
      status: 'running',
      progress: 0,
      subQuestions: [],
      steps: [],
      report: null,
      createdAt: new Date().toISOString(),
      completedAt: null,
      confidenceScores: [],
    };
    setTask(newTask);

    const onStep = (step: AgentStep) => {
      stepsRef.current = [...stepsRef.current, step];
      setSteps([...stepsRef.current]);
    };

    const onState = (state: GraphState) => {
      const totalQuestions = state.subQuestions.length || 1;
      const completedQuestions = state.subQuestions.filter(
        (sq) => sq.status === 'complete'
      ).length;
      const progress = state.status === 'completed'
        ? 100
        : Math.round((completedQuestions / totalQuestions) * 85) + 5;

      setTask((prev) => prev ? {
        ...prev,
        status: state.status,
        progress,
        subQuestions: state.subQuestions,
        report: state.report,
        confidenceScores: state.confidenceScores,
        completedAt: state.status === 'completed' ? new Date().toISOString() : null,
      } : null);
    };

    try {
      await executeResearchWorkflow(query, onStep, onState);
    } catch (err) {
      console.error('Research workflow error:', err);
      setTask((prev) => prev ? { ...prev, status: 'failed' } : null);
    } finally {
      setIsRunning(false);
    }
  }, []);

  const resetResearch = useCallback(() => {
    setTask(null);
    setSteps([]);
    stepsRef.current = [];
    setIsRunning(false);
  }, []);

  return { task, steps, isRunning, startResearch, resetResearch };
}
