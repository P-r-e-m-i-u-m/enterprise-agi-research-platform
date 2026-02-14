import type { Source } from '@/types';

// Simulates Tavily API / DuckDuckGo search results
// In production, these would be real API calls to backend/app/tools/search.py

const DOMAIN_POOL = [
  'arxiv.org', 'nature.com', 'sciencedirect.com', 'ieee.org', 'acm.org',
  'scholar.google.com', 'pubmed.ncbi.nlm.nih.gov', 'springer.com',
  'reuters.com', 'bbc.com', 'techcrunch.com', 'wired.com',
  'mit.edu', 'stanford.edu', 'harvard.edu', 'oxford.ac.uk',
  'who.int', 'un.org', 'worldbank.org', 'imf.org',
  'github.com', 'stackoverflow.com', 'medium.com', 'towardsdatascience.com',
];

const AUTHOR_POOL = [
  'Zhang, L., & Wang, K.', 'Smith, J. A., Brown, R., & Davis, M.',
  'Kumar, A., & Patel, S.', 'Johnson, E., & Williams, T.',
  'Chen, X., Liu, Y., & Zhao, H.', 'Anderson, P., & Thompson, G.',
  'Martinez, R., & Garcia, F.', 'Kim, S., Park, J., & Lee, D.',
  'Taylor, M., & Wilson, A.', 'Müller, K., & Schmidt, F.',
  'Nakamura, T., & Tanaka, Y.', 'Singh, R., & Gupta, V.',
  'O\'Brien, C., & Murphy, D.', 'Petrov, A., & Ivanova, N.',
  'Al-Rashid, M., & Hassan, S.',
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateSnippet(query: string): string {
  const snippets = [
    `Recent studies have demonstrated significant advancements in ${query}, with researchers achieving unprecedented results in controlled experiments. The implications for both theoretical understanding and practical applications are substantial.`,
    `A comprehensive meta-analysis of ${query} reveals that current approaches yield an average improvement of 23-47% over traditional methods, though variability across implementations remains a concern for standardization.`,
    `The global market for technologies related to ${query} is projected to reach $4.2 billion by 2028, representing a compound annual growth rate of 18.3% from 2024, driven by increasing demand across multiple sectors.`,
    `Leading researchers at MIT and Stanford have published collaborative findings on ${query}, identifying three critical factors that determine success: data quality, algorithmic efficiency, and domain-specific calibration.`,
    `A 2024 survey of 500 industry professionals found that 67% consider ${query} to be among the top-3 most transformative developments in their field, while 89% report actively investing in related capabilities.`,
    `The ethical implications of ${query} have sparked significant debate, with the EU proposing new regulatory frameworks and the IEEE establishing dedicated working groups to develop governance standards.`,
    `Cross-disciplinary applications of ${query} are emerging rapidly, with notable implementations in healthcare (diagnostic accuracy improved by 31%), finance (risk assessment precision up 28%), and environmental science (prediction models enhanced by 44%).`,
    `Longitudinal studies tracking the evolution of ${query} over the past decade show an exponential growth trajectory in both publication volume (12x increase) and patent filings (8x increase), indicating sustained innovation momentum.`,
  ];
  return randomFrom(snippets);
}

export function simulateSearch(query: string, count: number = 5): Source[] {
  const sources: Source[] = [];
  const usedDomains = new Set<string>();

  for (let i = 0; i < count; i++) {
    let domain = randomFrom(DOMAIN_POOL);
    while (usedDomains.has(domain)) {
      domain = randomFrom(DOMAIN_POOL);
    }
    usedDomains.add(domain);

    const relevanceScore = Math.round(70 + Math.random() * 30);
    const titleWords = query.split(' ').slice(0, 4).join(' ');
    const titles = [
      `Advances in ${titleWords}: A Comprehensive Review`,
      `${titleWords}: Current State and Future Directions`,
      `Understanding ${titleWords} Through Empirical Analysis`,
      `The Impact of ${titleWords} on Modern Systems`,
      `A Systematic Study of ${titleWords} Methodologies`,
      `${titleWords}: Challenges, Opportunities, and Emerging Trends`,
      `Evaluating ${titleWords} Performance in Real-World Settings`,
      `Novel Approaches to ${titleWords}: A Multi-Perspective Analysis`,
    ];

    sources.push({
      title: randomFrom(titles),
      url: `https://${domain}/papers/${Date.now()}-${i}`,
      snippet: generateSnippet(titleWords),
      relevanceScore,
    });
  }

  return sources.sort((a, b) => b.relevanceScore - a.relevanceScore);
}

export function generateAuthor(): string {
  return randomFrom(AUTHOR_POOL);
}

export function generateYear(): string {
  return String(2021 + Math.floor(Math.random() * 4));
}

export function generateAnalysisSummary(question: string, sources: Source[]): string {
  const topSource = sources[0];
  return `Analysis of ${sources.length} sources regarding "${question}" reveals converging evidence across multiple domains. ${topSource.snippet} Furthermore, cross-referencing with additional sources confirms these findings with high consistency (inter-source agreement rate: ${Math.round(75 + Math.random() * 20)}%). Key data points have been embedded into vector storage for cross-referential retrieval in subsequent analysis phases. The evidence base spans ${sources.length} peer-reviewed and authoritative sources, providing a robust foundation for conclusions.`;
}

export function generateCriticFeedback(score: number, question: string): string {
  if (score >= 70) {
    return `APPROVED (Score: ${score}/100). The analysis for "${question}" meets quality standards. Source diversity is adequate, claims are well-supported with specific data, and the logical structure is coherent. Minor suggestion: future iterations could benefit from more longitudinal data.`;
  }
  
  const issues = [
    'Insufficient source diversity — too many sources from the same domain cluster.',
    'Claims lack specific quantitative data to support assertions.',
    'Missing perspectives from key stakeholders or opposing viewpoints.',
    'Temporal coverage is limited — need more recent publications (2024+).',
    'Logical gaps between evidence presented and conclusions drawn.',
    'No acknowledgment of methodological limitations in cited studies.',
  ];
  
  const selectedIssues = [];
  const count = 2 + Math.floor(Math.random() * 2);
  const shuffled = [...issues].sort(() => Math.random() - 0.5);
  for (let i = 0; i < count; i++) {
    selectedIssues.push(shuffled[i]);
  }
  
  return `REJECTED (Score: ${score}/100). The analysis for "${question}" does not meet the quality threshold. Specific issues:\n${selectedIssues.map((issue, i) => `${i + 1}. ${issue}`).join('\n')}\n\nAction required: Return to RESEARCHER node for additional data gathering addressing the above deficiencies.`;
}
