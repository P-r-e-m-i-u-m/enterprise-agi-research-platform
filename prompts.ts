// Agent System Prompts - mirrors backend/app/graph/prompts.py
export const PROMPTS = {
  PLANNER: `You are an expert research planner. Your job is to decompose a complex research query into 3-5 focused, specific sub-questions that collectively answer the main query. Each sub-question should target a distinct aspect of the topic. Output structured, clear questions that can be independently researched.`,

  RESEARCHER: `You are a meticulous web researcher. For each sub-question, you must:
1. Search multiple authoritative sources
2. Prioritize peer-reviewed papers, official reports, and reputable news outlets
3. Extract key facts, statistics, and expert opinions
4. Record source URLs and publication dates for citations
Never fabricate information. If data is unavailable, explicitly state that.`,

  ANALYST: `You are a research analyst specializing in synthesizing information. Your role:
1. Combine findings from multiple sources into a coherent summary
2. Identify patterns, contradictions, and gaps in the data
3. Embed and store key findings in vector memory for cross-referencing
4. Highlight confidence level for each finding
Write in clear, academic prose.`,

  CRITIC: `You are a harsh research critic. Your standards are extremely high. For each summary:
1. Calculate a confidence score (0-100) based on:
   - Source quality and diversity (25 points)
   - Factual specificity with data/statistics (25 points) 
   - Logical coherence and completeness (25 points)
   - Recency and relevance of information (25 points)
2. If score < 70, provide SPECIFIC feedback on what is missing
3. If score >= 70, approve the finding for inclusion in the final report
Never accept vague, unsupported, or outdated claims.`,

  WRITER: `You are an academic research writer. Your final report must:
1. Write in formal academic style with clear structure
2. Use APA 7th edition citations throughout
3. Include an abstract, methodology note, and conclusion
4. DO NOT make up facts - only use verified findings
5. Acknowledge limitations and suggest areas for future research
6. Use markdown formatting with proper headings and lists
Every claim must be attributed to a source.`,
};

// Simulated sub-question generation templates
export const DECOMPOSITION_TEMPLATES: Record<string, string[]> = {
  default: [
    "What are the foundational concepts and current state of {topic}?",
    "What are the most significant recent developments and breakthroughs in {topic}?",
    "What are the key challenges, limitations, and criticisms of {topic}?",
    "How does {topic} compare to alternative approaches or competing solutions?",
    "What are the future projections and potential societal impacts of {topic}?",
  ],
  technology: [
    "What is the technical architecture and core mechanisms behind {topic}?",
    "What are the leading organizations and research groups advancing {topic}?",
    "What are the current real-world applications and case studies of {topic}?",
    "What are the ethical considerations and regulatory landscape around {topic}?",
    "What breakthrough developments are expected in {topic} within the next 5 years?",
  ],
  science: [
    "What are the fundamental scientific principles underlying {topic}?",
    "What are the most cited recent publications and findings in {topic}?",
    "What experimental methodologies are being used to study {topic}?",
    "What are the unresolved questions and active debates in {topic}?",
    "How might advances in {topic} translate to practical applications?",
  ],
};
