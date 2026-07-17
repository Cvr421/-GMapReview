// app/components/ReportDashboard.tsx
import ReactMarkdown from 'react-markdown';

export default function ReportDashboard({ markdown }: { markdown: string }) {
  if (!markdown) return null;
  return (
    
    <div className="prose prose-invert prose-teal max-w-none">
        <h2 className="text-3xl font-bold mb-6">Analysis Report</h2>
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  );
}

