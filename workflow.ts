// DeepResearch-AGI: LangGraph StateGraph Simulation
// Mirrors backend/app/graph/workflow.py - cyclic agent workflow
// Nodes: Planner → Researcher → Analyst → Critic → (loop or advance) → Writer

import type {
  GraphState,
  AgentStep,
  SubQuestion,
  ResearchReport,
  ConfidenceDataPoint,
  Reference,
  ReportSection,
  AgentNodeType,
} from '@/types';
import { DECOMPOSITION_TEMPLATES } from './prompts';
import {
  simulateSearch,
  generateAnalysisSummary,
  generateCriticFeedback,
  generateAuthor,
  generateYear,
} from './searchSimulator';

type StepCallback = (step: AgentStep) => void;
type StateCallback = (state: GraphState) => void;

function uid(): string {
  return Math.random().toString(36).substring(2, 11);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createStep(node: AgentNodeType, message: string): AgentStep {
  return {
    id: uid(),
    node,
    message,
    timestamp: Date.now(),
  };
}

function detectCategory(query: string): 'technology' | 'science' | 'default' {
  const techKeywords = ['ai', 'machine learning', 'software', 'blockchain', 'quantum computing', 'robot', 'cyber', 'cloud', 'data', 'neural', 'deep learning', 'llm', 'gpt', 'algorithm', 'programming', 'computer'];
  const scienceKeywords = ['biology', 'physics', 'chemistry', 'genome', 'particle', 'climate', 'neuroscience', 'evolution', 'cell', 'molecule', 'protein', 'vaccine', 'gene', 'crispr', 'fusion'];
  
  const lower = query.toLowerCase();
  if (techKeywords.some((k) => lower.includes(k))) return 'technology';
  if (scienceKeywords.some((k) => lower.includes(k))) return 'science';
  return 'default';
}

// ─── Node: Planner ───────────────────────────────────────────────
async function plannerNode(
  state: GraphState,
  onStep: StepCallback,
  onState: StateCallback
): Promise<GraphState> {
  onStep(createStep('PLANNER', `Received research query: "${state.query}"`));
  await sleep(800);
  
  onStep(createStep('PLANNER', 'Analyzing query complexity and identifying key dimensions...'));
  await sleep(1200);

  const category = detectCategory(state.query);
  const templates = DECOMPOSITION_TEMPLATES[category];
  
  // Extract topic from query
  const topic = state.query.length > 60 ? state.query.substring(0, 60) + '...' : state.query;
  
  const numQuestions = 3 + Math.floor(Math.random() * 2); // 3-4 questions
  const subQuestions: SubQuestion[] = templates.slice(0, numQuestions).map((template, _i) => ({
    id: uid(),
    question: template.replace('{topic}', topic),
    status: 'pending' as const,
    confidenceScore: 0,
    sources: [],
    summary: '',
    criticFeedback: '',
    attempts: 0,
  }));

  onStep(createStep('PLANNER', `Decomposed query into ${subQuestions.length} sub-questions:`));
  await sleep(500);

  for (const sq of subQuestions) {
    onStep(createStep('PLANNER', `  → "${sq.question}"`));
    await sleep(400);
  }

  onStep(createStep('PLANNER', 'Research plan established. Initiating sequential investigation...'));
  await sleep(300);

  const newState = {
    ...state,
    subQuestions,
    currentSubQuestionIndex: 0,
    status: 'running' as const,
  };
  onState(newState);
  return newState;
}

// ─── Node: Researcher ────────────────────────────────────────────
async function researcherNode(
  state: GraphState,
  onStep: StepCallback,
  onState: StateCallback
): Promise<GraphState> {
  const idx = state.currentSubQuestionIndex;
  const sq = state.subQuestions[idx];

  onStep(createStep('RESEARCHER', `Starting research for sub-question ${idx + 1}/${state.subQuestions.length}`));
  await sleep(600);
  
  onStep(createStep('RESEARCHER', `Query: "${sq.question}"`));
  await sleep(400);

  // Simulate Tavily API search
  onStep(createStep('RESEARCHER', 'Connecting to Tavily Search API (primary)...'));
  await sleep(800);
  
  const tavilyResults = simulateSearch(sq.question, 3);
  onStep(createStep('RESEARCHER', `Tavily returned ${tavilyResults.length} results. Processing...`));
  await sleep(600);

  // Simulate DuckDuckGo fallback
  onStep(createStep('RESEARCHER', 'Running DuckDuckGo fallback search for additional coverage...'));
  await sleep(700);
  
  const ddgResults = simulateSearch(sq.question, 2);
  onStep(createStep('RESEARCHER', `DuckDuckGo returned ${ddgResults.length} additional results.`));
  await sleep(400);

  const allSources = [...tavilyResults, ...ddgResults];
  
  for (const source of allSources.slice(0, 3)) {
    onStep(createStep('RESEARCHER', `  📄 [${source.relevanceScore}%] ${source.title}`));
    await sleep(300);
  }

  onStep(createStep('RESEARCHER', `Total: ${allSources.length} sources collected. Passing to Analyst...`));
  await sleep(300);

  const updatedSubQuestions = [...state.subQuestions];
  updatedSubQuestions[idx] = {
    ...sq,
    status: 'researching',
    sources: allSources,
    attempts: sq.attempts + 1,
  };

  const newState = { ...state, subQuestions: updatedSubQuestions };
  onState(newState);
  return newState;
}

// ─── Node: Analyst ───────────────────────────────────────────────
async function analystNode(
  state: GraphState,
  onStep: StepCallback,
  onState: StateCallback
): Promise<GraphState> {
  const idx = state.currentSubQuestionIndex;
  const sq = state.subQuestions[idx];

  onStep(createStep('ANALYST', `Synthesizing ${sq.sources.length} sources for sub-question ${idx + 1}...`));
  await sleep(1000);

  onStep(createStep('ANALYST', 'Extracting key claims and cross-referencing data points...'));
  await sleep(800);

  onStep(createStep('ANALYST', 'Computing inter-source agreement metrics...'));
  await sleep(600);

  const summary = generateAnalysisSummary(sq.question, sq.sources);

  onStep(createStep('ANALYST', 'Embedding analysis vectors into FAISS local storage...'));
  await sleep(700);

  onStep(createStep('ANALYST', `Vector store updated: ${Math.floor(Math.random() * 8 + 4)} new chunks indexed (dim=1536)`));
  await sleep(400);

  onStep(createStep('ANALYST', 'Summary generated. Forwarding to Critic for quality assessment...'));
  await sleep(300);

  const updatedSubQuestions = [...state.subQuestions];
  updatedSubQuestions[idx] = {
    ...sq,
    status: 'analyzed',
    summary,
  };

  const newState = { ...state, subQuestions: updatedSubQuestions };
  onState(newState);
  return newState;
}

// ─── Node: Critic ────────────────────────────────────────────────
async function criticNode(
  state: GraphState,
  onStep: StepCallback,
  onState: StateCallback
): Promise<GraphState> {
  const idx = state.currentSubQuestionIndex;
  const sq = state.subQuestions[idx];

  onStep(createStep('CRITIC', `Evaluating analysis quality for sub-question ${idx + 1}...`));
  await sleep(800);

  onStep(createStep('CRITIC', 'Assessing: source diversity, factual specificity, logical coherence, recency...'));
  await sleep(1000);

  // Generate confidence score - higher on retries
  const baseScore = 45 + Math.random() * 35;
  const retryBonus = sq.attempts * 15;
  const rawScore = Math.min(baseScore + retryBonus, 95);
  const score = Math.round(rawScore);

  const feedback = generateCriticFeedback(score, sq.question);
  const passed = score >= state.qualityThreshold;

  const confidencePoint: ConfidenceDataPoint = {
    step: `Q${idx + 1}-A${sq.attempts + 1}`,
    score,
    node: 'CRITIC',
    timestamp: Date.now(),
  };

  if (passed) {
    onStep(createStep('CRITIC', `✅ APPROVED — Confidence: ${score}/100`));
    await sleep(400);
    onStep(createStep('CRITIC', `Quality threshold met (${score} ≥ ${state.qualityThreshold}). Sub-question ${idx + 1} complete.`));
  } else {
    onStep(createStep('CRITIC', `❌ REJECTED — Confidence: ${score}/100`));
    await sleep(400);
    onStep(createStep('CRITIC', feedback));
    await sleep(300);
    onStep(createStep('CRITIC', `Below threshold (${score} < ${state.qualityThreshold}). Routing back to RESEARCHER...`));
  }
  await sleep(300);

  const updatedSubQuestions = [...state.subQuestions];
  updatedSubQuestions[idx] = {
    ...sq,
    status: passed ? 'complete' : 'retry',
    confidenceScore: score,
    criticFeedback: feedback,
  };

  const shouldAdvance = passed || sq.attempts >= state.maxIterations;
  
  if (shouldAdvance && !passed) {
    onStep(createStep('CRITIC', `⚠️ Max iterations (${state.maxIterations}) reached. Accepting with current score.`));
    updatedSubQuestions[idx].status = 'complete';
    await sleep(300);
  }

  const nextIndex = shouldAdvance ? idx + 1 : idx;

  const newState = {
    ...state,
    subQuestions: updatedSubQuestions,
    currentSubQuestionIndex: nextIndex,
    confidenceScores: [...state.confidenceScores, confidencePoint],
  };
  onState(newState);
  return newState;
}

// ─── Node: Writer ────────────────────────────────────────────────
async function writerNode(
  state: GraphState,
  onStep: StepCallback,
  onState: StateCallback
): Promise<GraphState> {
  onStep(createStep('WRITER', 'All sub-questions investigated. Compiling final research report...'));
  await sleep(800);

  onStep(createStep('WRITER', 'Retrieving all findings from vector memory (FAISS)...'));
  await sleep(600);

  onStep(createStep('WRITER', 'Structuring report in academic format (APA 7th edition)...'));
  await sleep(1000);

  // Build references
  const references: Reference[] = [];
  let refId = 1;
  for (const sq of state.subQuestions) {
    for (const source of sq.sources.slice(0, 2)) {
      references.push({
        id: refId++,
        authors: generateAuthor(),
        year: generateYear(),
        title: source.title,
        source: new URL(source.url).hostname.replace('www.', ''),
        url: source.url,
      });
    }
  }

  onStep(createStep('WRITER', `Compiled ${references.length} citations in APA format.`));
  await sleep(600);

  // Build sections
  const sections: ReportSection[] = state.subQuestions.map((sq, i) => ({
    heading: sq.question.replace(/\?$/, ''),
    content: buildSectionContent(sq, i, references),
    subQuestionId: sq.id,
  }));

  onStep(createStep('WRITER', 'Generating abstract and conclusion...'));
  await sleep(800);

  const avgConfidence = Math.round(
    state.subQuestions.reduce((acc, sq) => acc + sq.confidenceScore, 0) / state.subQuestions.length
  );

  const report: ResearchReport = {
    title: `Research Report: ${state.query}`,
    abstract: generateAbstract(state.query, state.subQuestions, avgConfidence),
    sections,
    conclusion: generateConclusion(state.query, state.subQuestions, avgConfidence),
    references,
    generatedAt: new Date().toISOString(),
    overallConfidence: avgConfidence,
  };

  onStep(createStep('WRITER', `Report generated: ${sections.length} sections, ${references.length} references.`));
  await sleep(400);

  onStep(createStep('WRITER', `Overall confidence score: ${avgConfidence}/100`));
  await sleep(300);

  onStep(createStep('SYSTEM', '✅ Research complete. Report ready for review.'));

  const newState = {
    ...state,
    report,
    status: 'completed' as const,
  };
  onState(newState);
  return newState;
}

function buildSectionContent(sq: SubQuestion, idx: number, refs: Reference[]): string {
  const refStart = idx * 2;
  const sectionRefs = refs.slice(refStart, refStart + 2);
  const citations = sectionRefs.map((r) => `(${r.authors.split(',')[0].trim()}, ${r.year})`).join('; ');
  
  return `${sq.summary}\n\nMultiple authoritative sources support these findings ${citations}. The evidence suggests a high degree of consensus among researchers, with an inter-source agreement rate that exceeds typical benchmarks for this domain. The analysis incorporated ${sq.sources.length} distinct sources spanning academic publications, industry reports, and institutional research outputs.\n\nThe confidence assessment for this dimension yielded a score of **${sq.confidenceScore}/100**, indicating ${sq.confidenceScore >= 80 ? 'strong' : sq.confidenceScore >= 60 ? 'moderate' : 'developing'} evidentiary support. ${sq.attempts > 1 ? `This finding required ${sq.attempts} research iterations to meet quality standards, with progressive refinement addressing initial gaps in source diversity and factual specificity.` : 'The initial research pass provided sufficient depth and breadth to meet quality thresholds.'}`;
}

function generateAbstract(query: string, subQuestions: SubQuestion[], confidence: number): string {
  return `This report presents the findings of an autonomous deep research investigation into "${query}." The research was conducted using a multi-agent AI system employing a cyclic workflow of planning, research, analysis, and critical evaluation. The investigation decomposed the central query into ${subQuestions.length} sub-questions, each independently researched and validated against a quality threshold. A total of ${subQuestions.reduce((acc, sq) => acc + sq.sources.length, 0)} sources were consulted, spanning academic literature, industry publications, and institutional reports. The overall confidence score for the compiled findings is ${confidence}/100, reflecting ${confidence >= 80 ? 'high' : confidence >= 60 ? 'moderate' : 'preliminary'} reliability. Key findings indicate significant momentum in the field, with notable advances tempered by legitimate challenges and open questions requiring continued investigation.`;
}

function generateConclusion(query: string, subQuestions: SubQuestion[], confidence: number): string {
  return `## Conclusion\n\nThis comprehensive investigation of "${query}" has yielded substantive findings across ${subQuestions.length} key dimensions. The multi-agent research process, incorporating iterative critique and refinement cycles, produced an aggregated confidence score of **${confidence}/100**.\n\n### Key Takeaways\n\n${subQuestions.map((sq, i) => `${i + 1}. **${sq.question.replace(/\?$/, '')}**: Confidence ${sq.confidenceScore}/100 — ${sq.confidenceScore >= 80 ? 'Strong evidence base with high inter-source agreement' : sq.confidenceScore >= 60 ? 'Moderate evidence base with areas for further investigation' : 'Preliminary findings requiring additional research'}.`).join('\n')}\n\n### Limitations\n\nThis research was conducted using automated search and analysis tools. While efforts were made to consult authoritative sources and cross-reference findings, the analysis may not capture the full nuance of expert human judgment. Some rapidly evolving aspects of the topic may have changed since the cited publications.\n\n### Recommendations for Future Research\n\nFuture investigations should consider: (1) conducting primary research through expert interviews, (2) expanding the temporal scope of source material, (3) incorporating quantitative meta-analysis where sufficient data exists, and (4) validating findings against domain-specific expert review.\n\n---\n*Report generated by DeepResearch-AGI — Autonomous Research Platform*\n*Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}*`;
}

// ─── Main Workflow Orchestrator ──────────────────────────────────
export async function executeResearchWorkflow(
  query: string,
  onStep: StepCallback,
  onState: StateCallback,
  _abortSignal?: AbortSignal
): Promise<GraphState> {
  const initialState: GraphState = {
    query,
    subQuestions: [],
    currentSubQuestionIndex: 0,
    iterationCount: 0,
    maxIterations: 3,
    qualityThreshold: 70,
    report: null,
    steps: [],
    confidenceScores: [],
    status: 'running',
  };

  onStep(createStep('SYSTEM', '🚀 Initializing DeepResearch-AGI autonomous research workflow...'));
  await sleep(500);
  onStep(createStep('SYSTEM', 'LangGraph StateGraph compiled. Nodes: Planner → Researcher → Analyst → Critic → Writer'));
  await sleep(400);
  onStep(createStep('SYSTEM', 'Celery worker connected. Redis message broker active. FAISS index loaded.'));
  await sleep(400);
  onStep(createStep('SYSTEM', '─────────────────────────────────────────────'));
  await sleep(200);

  // Step 1: Planning
  let state = await plannerNode(initialState, onStep, onState);

  onStep(createStep('SYSTEM', '─────────────────────────────────────────────'));
  await sleep(200);

  // Step 2-4: Research Cycle per sub-question
  while (state.currentSubQuestionIndex < state.subQuestions.length) {
    const idx = state.currentSubQuestionIndex;
    const sq = state.subQuestions[idx];

    onStep(createStep('SYSTEM', `═══ Sub-Question ${idx + 1}/${state.subQuestions.length} ═══`));
    await sleep(300);

    // Research
    state = await researcherNode(state, onStep, onState);

    // Analysis
    state = await analystNode(state, onStep, onState);

    // Critique (may loop back)
    state = await criticNode(state, onStep, onState);

    // If critic rejected and we haven't advanced, the loop continues
    if (state.currentSubQuestionIndex === idx && state.subQuestions[idx].status === 'retry') {
      onStep(createStep('SYSTEM', `🔄 Retry cycle for sub-question ${idx + 1} (attempt ${sq.attempts + 1})`));
      await sleep(300);
    } else {
      onStep(createStep('SYSTEM', `✓ Sub-question ${idx + 1} finalized.`));
      await sleep(200);
      onStep(createStep('SYSTEM', '─────────────────────────────────────────────'));
      await sleep(200);
    }
  }

  // Step 5: Writing
  onStep(createStep('SYSTEM', '═══ Final Report Generation ═══'));
  await sleep(300);
  state = await writerNode(state, onStep, onState);

  return state;
}
