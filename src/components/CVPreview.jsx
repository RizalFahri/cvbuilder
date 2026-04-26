import { forwardRef } from 'react';

const CVPreview = forwardRef(({ data, template }, ref) => {
  const { personalInfo, summary, experience, education, skills, projects } = data;

  const fontStyle = template === 'classic' ? 'font-serif' : 'font-sans';
  const hasContactInfo = personalInfo.email || personalInfo.phone || personalInfo.location || personalInfo.linkedin;

  const renderBullets = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return null;
      if (trimmed.startsWith('-')) {
        return <li key={i} className="ml-4 list-disc pl-1 mb-1">{trimmed.substring(1).trim()}</li>;
      }
      return <p key={i} className="mb-1">{trimmed}</p>;
    });
  };

  return (
    <div 
      ref={ref} 
      className={`bg-white w-[210mm] min-h-[297mm] p-[20mm] mx-auto text-gray-[900] text-[11pt] leading-normal shadow-sm ${fontStyle} break-words`}
      style={{ boxSizing: 'border-box' }}
    >
      {/* Header Section */}
      <div className={`mb-6 flex gap-6 ${template === 'classic' ? 'flex-col items-center text-center' : 'flex-row items-center justify-between border-b-2 border-gray-900 pb-4'}`}>
        {personalInfo.photo && template === 'classic' && (
          <img src={personalInfo.photo} alt="Profile" className="w-[80px] h-[80px] rounded-full object-cover border border-gray-300" />
        )}
        <div className={`flex-1 ${template === 'classic' ? '' : 'text-left'}`}>
          <h1 className="text-[24pt] font-bold mb-1 tracking-tight text-gray-900 uppercase">
            {personalInfo.fullName || "YOUR NAME"}
          </h1>
          {personalInfo.jobTitle && (
            <h2 className="text-[14pt] text-gray-700 font-medium mb-2 uppercase tracking-widest">
              {personalInfo.jobTitle}
            </h2>
          )}
          
          {hasContactInfo && (
            <div className={`text-[10pt] text-gray-600 flex flex-wrap gap-x-4 gap-y-1 ${template === 'classic' ? 'justify-center' : 'justify-start mt-2'}`}>
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>• {personalInfo.phone}</span>}
              {personalInfo.location && <span>• {personalInfo.location}</span>}
              {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
            </div>
          )}
        </div>
        {personalInfo.photo && template === 'modern' && (
          <img src={personalInfo.photo} alt="Profile" className="w-[80px] h-[80px] rounded-full object-cover border-2 border-gray-900" />
        )}
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          {template === 'modern' ? (
            <h3 className="text-[12pt] font-bold uppercase tracking-wider mb-2 text-gray-800">Professional Summary</h3>
          ) : (
            <h3 className="text-[12pt] font-bold uppercase border-b border-gray-400 mb-2 pb-1 text-gray-800">Professional Summary</h3>
          )}
          <p className="text-justify text-gray-800 text-[10.5pt]">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          {template === 'modern' ? (
            <h3 className="text-[12pt] font-bold uppercase tracking-wider mb-3 text-gray-800">Work Experience</h3>
          ) : (
            <h3 className="text-[12pt] font-bold uppercase border-b border-gray-400 mb-3 pb-1 text-gray-800">Experience</h3>
          )}
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-0.5">
                  <h4 className="font-bold text-gray-900">{exp.position}</h4>
                  <span className="text-[10pt] text-gray-600 font-medium whitespace-nowrap">
                    {exp.startDate} {exp.startDate && exp.endDate && '–'} {exp.endDate}
                  </span>
                </div>
                <div className="font-medium italic text-gray-800 mb-2 text-[10.5pt]">
                  {exp.company}
                </div>
                <div className="text-[10.5pt] text-gray-800 mt-1">
                  <ul className="list-outside">
                    {renderBullets(exp.description)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          {template === 'modern' ? (
            <h3 className="text-[12pt] font-bold uppercase tracking-wider mb-3 text-gray-800">Education</h3>
          ) : (
            <h3 className="text-[12pt] font-bold uppercase border-b border-gray-400 mb-3 pb-1 text-gray-800">Education</h3>
          )}
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-0.5">
                  <h4 className="font-bold text-gray-900">{edu.school}</h4>
                  <span className="text-[10pt] text-gray-600 font-medium whitespace-nowrap">
                    {edu.startDate} {edu.startDate && edu.endDate && '–'} {edu.endDate}
                  </span>
                </div>
                <div className="text-[10.5pt] text-gray-800">
                  {edu.degree}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && (
        <div className="mb-6">
          {template === 'modern' ? (
            <h3 className="text-[12pt] font-bold uppercase tracking-wider mb-2 text-gray-800">Skills</h3>
          ) : (
            <h3 className="text-[12pt] font-bold uppercase border-b border-gray-400 mb-2 pb-1 text-gray-800">Skills</h3>
          )}
          <p className="text-[10.5pt] text-gray-800 leading-relaxed">
            {skills.split(',').map(s => s.trim()).filter(Boolean).join(' • ')}
          </p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-6">
          {template === 'modern' ? (
            <h3 className="text-[12pt] font-bold uppercase tracking-wider mb-3 text-gray-800">Projects</h3>
          ) : (
            <h3 className="text-[12pt] font-bold uppercase border-b border-gray-400 mb-3 pb-1 text-gray-800">Projects & Open Source</h3>
          )}
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex items-baseline gap-2 mb-0.5">
                  <h4 className="font-bold text-gray-900">{proj.name}</h4>
                  {proj.link && <span className="text-[9pt] text-gray-500 italic">({proj.link})</span>}
                </div>
                {proj.description && (
                  <p className="text-[10.5pt] text-gray-800 mt-1">
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});

CVPreview.displayName = 'CVPreview';

export default CVPreview;
