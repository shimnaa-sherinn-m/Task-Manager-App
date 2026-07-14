import React from 'react';

const ProgressBar = ({ total, completed }) => {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="progress-card">
      <div className="progress-header">
        <div className="progress-stats">
          <span>{completed} of {total} tasks completed</span>
        </div>
        <div className="progress-pct">{percent}%</div>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default ProgressBar;
