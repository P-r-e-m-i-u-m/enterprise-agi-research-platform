import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ResearchReport } from '@/types';

interface ReportViewProps {
  report: ResearchReport;
}

export function ReportView({ report }: ReportViewProps) {
  const generateMarkdown = (): string => {
    let md = `# ${report.title}\n\n`;
    md += `> **Generated:** ${new Date(report.generatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}  \n`;
    md += `> **Overall Confidence:** ${report.overallConfidence}/100  \n`;
    md += `> **Platform:** DeepResearch-AGI Autonomous Research System\n\n`;
    md += `---\n\n`;
    md += `## Abstract\n\n${report.abstract}\n\n`;
    md += `---\n\n`;

    for (const section of report.sections) {
      md += `## ${section.heading}\n\n${section.content}\n\n`;
    }

    md += `\n${report.conclusion}\n\n`;
    md += `---\n\n`;
    md += `## References\n\n`;

    for (const ref of report.references) {
      md += `${ref.id}. ${ref.authors} (${ref.year}). *${ref.title}*. ${ref.source}. Retrieved from [${ref.url}](${ref.url})\n\n`;
    }

    return md;
  };

  const markdown = generateMarkdown();

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `research-report-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadHTML = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${report.title}</title>
<style>
  body { font-family: 'Georgia', serif; max-width: 800px; margin: 0 auto; padding: 40px 20px; line-height: 1.8; color: #1a1a2e; }
  h1 { font-size: 28px; border-bottom: 2px solid #1a1a2e; padding-bottom: 10px; }
  h2 { font-size: 22px; color: #16213e; margin-top: 30px; }
  blockquote { border-left: 4px solid #6366f1; padding-left: 16px; color: #555; }
  hr { border: none; border-top: 1px solid #ddd; margin: 30px 0; }
  strong { color: #1a1a2e; }
  em { color: #444; }
  a { color: #4f46e5; }
  code { background: #f1f5f9; padding: 2px 6px; border-radius: 3px; font-size: 0.9em; }
</style>
</head>
<body>${document.querySelector('.report-content')?.innerHTML || '<p>Report content</p>'}</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `research-report-${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-[#0d1117] rounded-xl border border-gray-800/60 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-[#161b22] border-b border-gray-800/60">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
          </svg>
          <span className="text-sm font-medium text-gray-200">Research Report</span>
          <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full ml-2">
            {report.references.length} citations
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Markdown
          </button>
          <button
            onClick={handleDownloadHTML}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            PDF/HTML
          </button>
        </div>
      </div>

      {/* Report Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="report-content max-w-3xl mx-auto prose prose-invert prose-sm
          prose-headings:text-gray-100 prose-headings:font-semibold
          prose-h1:text-2xl prose-h1:border-b prose-h1:border-gray-800 prose-h1:pb-3
          prose-h2:text-lg prose-h2:text-indigo-300 prose-h2:mt-8
          prose-h3:text-base prose-h3:text-gray-300
          prose-p:text-gray-300 prose-p:leading-relaxed
          prose-strong:text-white
          prose-em:text-gray-400
          prose-blockquote:border-l-indigo-500 prose-blockquote:text-gray-400 prose-blockquote:bg-indigo-500/5 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-lg
          prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:text-indigo-300
          prose-hr:border-gray-800
          prose-ol:text-gray-300 prose-ul:text-gray-300
          prose-li:text-gray-300
          prose-code:text-pink-400 prose-code:bg-gray-800/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs
        ">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {markdown}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
