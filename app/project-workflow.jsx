'use client';

import { useId, useState } from 'react';

const phases = [
  ['Submit', 'Submit project', 'Start an assessment from the Next.js dashboard.'],
  ['Assess', 'Run assessment', 'The FastAPI service hands the assessment to a worker for processing.'],
  ['Review', 'Review findings', 'Read the report and return to past assessments from the dashboard.'],
];

export function ProjectWorkflow({title,status}) {
  const [active, setActive] = useState(0);
  const detailId = useId();

  return (
    <div className="workflow">
      <div className="workflow-heading">
        <strong>{title}</strong>
        <span className="status">{status}</span>
      </div>
      <div className="workflow-grid">
        <div className="workflow-art" aria-hidden="true">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />
          <div className="orbit-axis orbit-horizontal" />
          <div className="orbit-axis orbit-vertical" />
          <span className="orbit-node orbit-north" />
          <span className="orbit-node orbit-east" />
          <span className="orbit-node orbit-south" />
          <div className="orbit-core"><span className="brand-mark" /></div>
        </div>
        <div className="workflow-detail" id={detailId} aria-live="polite">
          <strong>{phases[active][1]}</strong>
          <p>{phases[active][2]}</p>
        </div>
      </div>
      <div className="workflow-controls" aria-label="Assessment workflow steps">
        {phases.map(([label], index) => (
          <button key={label} type="button" aria-pressed={index === active} aria-controls={detailId}
            onClick={() => setActive(index)}>{label}</button>
        ))}
      </div>
    </div>
  );
}
