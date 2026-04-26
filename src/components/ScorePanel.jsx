import { CheckCircle2, ChevronRight } from 'lucide-react';

export default function ScorePanel({ data }) {
  // Simple scoring logic based on filled fields
  let score = 0;
  let maxScore = 0;
  const suggestions = [];

  const addScore = (isFilled, weight, name, emptySuggestion) => {
    maxScore += weight;
    if (isFilled) {
      score += weight;
    } else if (emptySuggestion) {
      suggestions.push(emptySuggestion);
    }
  };

  addScore(data.personalInfo.fullName.length > 2, 10, 'Full Name', 'Add your full name');
  addScore(data.personalInfo.email.includes('@'), 10, 'Email', 'Add a valid email address');
  addScore(data.personalInfo.phone.length > 5, 5, 'Phone', 'Add a contact number');
  addScore(data.summary.length > 100, 20, 'Summary', 'Write a summary of at least 100 characters to highlight your value');
  addScore(data.experience.length > 0, 25, 'Experience', 'Add your work experience. ATS relies heavily on this.');
  
  if (data.experience.length > 0) {
    const hasBulletedDescriptions = data.experience.some(exp => exp.description.includes('-') || exp.description.length > 50);
    addScore(hasBulletedDescriptions, 10, 'Experience Detail', 'Use action verbs in experience descriptions (e.g. Developed, Managed)');
  } else {
    maxScore += 10; // Keep max score consistent
  }

  addScore(data.education.length > 0, 10, 'Education', 'Add at least one education entry');
  addScore(data.skills.length > 10, 10, 'Skills', 'Add your core skills, separated by commas');

  const percentage = maxScore === 0 ? 0 : Math.round((score / maxScore) * 100);

  let color = 'text-red-600';
  let bg = 'bg-red-50';
  let bar = 'bg-red-500';
  if (percentage >= 50) { color = 'text-yellow-600'; bg = 'bg-yellow-50'; bar = 'bg-yellow-500'; }
  if (percentage >= 80) { color = 'text-green-600'; bg = 'bg-green-50'; bar = 'bg-green-500'; }

  return (
    <div className={`p-5 rounded-2xl border border-gray-200 shadow-sm ${bg} transition-colors duration-500`}>
      <div className="flex items-end justify-between mb-3">
        <div>
          <h2 className="text-sm font-semibold text-gray-700">CV ATS Score</h2>
          <p className="text-xs text-gray-500 mt-1">Based on industry standards</p>
        </div>
        <div className={`text-3xl font-bold ${color}`}>
          {percentage}<span className="text-lg text-gray-400">/100</span>
        </div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4 overflow-hidden">
        <div className={`${bar} h-2 rounded-full transition-all duration-1000 ease-out`} style={{ width: `${percentage}%` }}></div>
      </div>

      {suggestions.length > 0 ? (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-600 flex items-center gap-1">
            Improvements <ChevronRight size={14} className="opacity-50" />
          </p>
          <ul className="text-xs text-gray-700 space-y-1.5">
            {suggestions.slice(0, 3).map((suggestion, i) => (
              <li key={i} className="flex gap-2 items-start">
                <span className="text-blue-500 block mt-0.5">•</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-sm text-green-700 font-medium bg-green-100/50 p-2 rounded-lg">
          <CheckCircle2 size={16} />
          Your CV is looking great and ATS-ready!
        </div>
      )}
    </div>
  );
}
