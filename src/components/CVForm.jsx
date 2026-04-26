import { useState } from 'react';
import { User, FileText, Briefcase, GraduationCap, Code, FolderGit2, ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';

const FormSection = ({ title, icon: Icon, isOpen, onToggle, children }) => {
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button 
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isOpen ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'} transition-colors`}>
            <Icon size={18} />
          </div>
          <h3 className="font-semibold text-gray-800">{title}</h3>
        </div>
        {isOpen ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
      </button>
      
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-5 pt-0 border-t border-transparent space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
};

const Input = ({ label, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">{label}</label>
    <input 
      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
      {...props}
    />
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider flex justify-between">
      {label}
      {props.helper && <span className="text-gray-400 italic normal-case tracking-normal">{props.helper}</span>}
    </label>
    <textarea 
      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400 resize-y min-h-[100px]"
      {...props}
    />
  </div>
);

export default function CVForm({ data, updateData, updateSection }) {
  const [openSection, setOpenSection] = useState('personal');

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? '' : section);
  };

  const handlePersonalInfo = (e) => {
    updateData('personalInfo', e.target.name, e.target.value);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateData('personalInfo', 'photo', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    updateData('personalInfo', 'photo', '');
  };

  // Generic add item
  const addItem = (section, template) => {
    const newItems = [...data[section], { id: Date.now().toString(), ...template }];
    updateSection(section, newItems);
  };

  // Generic update item
  const updateItem = (section, id, field, value) => {
    const newItems = data[section].map(item => item.id === id ? { ...item, [field]: value } : item);
    updateSection(section, newItems);
  };

  // Generic remove item
  const removeItem = (section, id) => {
    const newItems = data[section].filter(item => item.id !== id);
    updateSection(section, newItems);
  };

  return (
    <div className="h-full flex flex-col">
      <FormSection 
        title="Personal Details" 
        icon={User} 
        isOpen={openSection === 'personal'} 
        onToggle={() => toggleSection('personal')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Full Name" name="fullName" value={data.personalInfo.fullName} onChange={handlePersonalInfo} placeholder="John Doe" />
          <Input label="Job Title" name="jobTitle" value={data.personalInfo.jobTitle} onChange={handlePersonalInfo} placeholder="Software Engineer" />
          <Input label="Email" type="email" name="email" value={data.personalInfo.email} onChange={handlePersonalInfo} placeholder="john@example.com" />
          <Input label="Phone" type="tel" name="phone" value={data.personalInfo.phone} onChange={handlePersonalInfo} placeholder="+1 234 567 890" />
          <Input label="Location" name="location" value={data.personalInfo.location} onChange={handlePersonalInfo} placeholder="New York, USA" />
          <Input label="LinkedIn / Website" name="linkedin" value={data.personalInfo.linkedin} onChange={handlePersonalInfo} placeholder="linkedin.com/in/johndoe" />
        </div>
        <div className="mt-4">
          <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider block mb-1.5">Profile Photo (Optional)</label>
          <div className="flex items-center gap-4">
            {data.personalInfo.photo ? (
              <div className="flex flex-col items-center gap-2">
                <img src={data.personalInfo.photo} alt="Profile" className="w-16 h-16 rounded-full object-cover border border-gray-200 shadow-sm" />
                <button onClick={removePhoto} className="text-xs text-red-500 font-medium hover:underline">Remove Photo</button>
              </div>
            ) : (
              <div className="relative overflow-hidden">
                <button className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
                  Upload Photo
                </button>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handlePhotoUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
            )}
          </div>
        </div>
      </FormSection>

      <FormSection 
        title="Professional Summary" 
        icon={FileText} 
        isOpen={openSection === 'summary'} 
        onToggle={() => toggleSection('summary')}
      >
        <Textarea 
          label="Summary" 
          helper="Keep it 3-4 lines"
          value={data.summary} 
          onChange={(e) => updateSection('summary', e.target.value)} 
          placeholder="Experienced software engineer with a track record of building scalable web applications..." 
        />
      </FormSection>

      <FormSection 
        title="Work Experience" 
        icon={Briefcase} 
        isOpen={openSection === 'experience'} 
        onToggle={() => toggleSection('experience')}
      >
        <div className="space-y-6">
          {data.experience.map((exp, index) => (
            <div key={exp.id} className="relative p-4 bg-gray-50 rounded-xl border border-gray-100 group">
              <button 
                onClick={() => removeItem('experience', exp.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                title="Remove"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <Input label="Job Title" value={exp.position} onChange={(e) => updateItem('experience', exp.id, 'position', e.target.value)} placeholder="Senior Developer" />
                <Input label="Company" value={exp.company} onChange={(e) => updateItem('experience', exp.id, 'company', e.target.value)} placeholder="Tech Corp" />
                <Input label="Start Date" value={exp.startDate} onChange={(e) => updateItem('experience', exp.id, 'startDate', e.target.value)} placeholder="Jan 2020" />
                <Input label="End Date" value={exp.endDate} onChange={(e) => updateItem('experience', exp.id, 'endDate', e.target.value)} placeholder="Present" />
              </div>
              <Textarea 
                label="Description" 
                helper="Use bullet points (-)"
                value={exp.description} 
                onChange={(e) => updateItem('experience', exp.id, 'description', e.target.value)} 
                placeholder="- Developed new features that increased user retention by 20%&#10;- Led a team of 5 developers" 
              />
            </div>
          ))}
          <button 
            onClick={() => addItem('experience', { company: '', position: '', startDate: '', endDate: '', description: '' })}
            className="w-full py-3 flex items-center justify-center gap-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors border border-blue-100 border-dashed"
          >
            <Plus size={16} /> Add Experience
          </button>
        </div>
      </FormSection>

      <FormSection 
        title="Education" 
        icon={GraduationCap} 
        isOpen={openSection === 'education'} 
        onToggle={() => toggleSection('education')}
      >
        <div className="space-y-6">
          {data.education.map((edu, index) => (
            <div key={edu.id} className="relative p-4 bg-gray-50 rounded-xl border border-gray-100 group">
              <button 
                onClick={() => removeItem('education', edu.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Degree / Program" value={edu.degree} onChange={(e) => updateItem('education', edu.id, 'degree', e.target.value)} placeholder="B.S. in Computer Science" />
                <Input label="School / University" value={edu.school} onChange={(e) => updateItem('education', edu.id, 'school', e.target.value)} placeholder="University of Technology" />
                <Input label="Start Date" value={edu.startDate} onChange={(e) => updateItem('education', edu.id, 'startDate', e.target.value)} placeholder="Sep 2015" />
                <Input label="End Date" value={edu.endDate} onChange={(e) => updateItem('education', edu.id, 'endDate', e.target.value)} placeholder="May 2019" />
              </div>
            </div>
          ))}
          <button 
            onClick={() => addItem('education', { school: '', degree: '', startDate: '', endDate: '', description: '' })}
            className="w-full py-3 flex items-center justify-center gap-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors border border-blue-100 border-dashed"
          >
            <Plus size={16} /> Add Education
          </button>
        </div>
      </FormSection>

      <FormSection 
        title="Skills" 
        icon={Code} 
        isOpen={openSection === 'skills'} 
        onToggle={() => toggleSection('skills')}
      >
        <Textarea 
          label="Skills List" 
          helper="Separate with commas"
          value={data.skills} 
          onChange={(e) => updateSection('skills', e.target.value)} 
          placeholder="JavaScript, React, Node.js, Python, SQL, Git..." 
        />
      </FormSection>
      
      <FormSection 
        title="Projects" 
        icon={FolderGit2} 
        isOpen={openSection === 'projects'} 
        onToggle={() => toggleSection('projects')}
      >
        <div className="space-y-6">
          {data.projects.map((proj, index) => (
            <div key={proj.id} className="relative p-4 bg-gray-50 rounded-xl border border-gray-100 group">
              <button 
                onClick={() => removeItem('projects', proj.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <Input label="Project Name" value={proj.name} onChange={(e) => updateItem('projects', proj.id, 'name', e.target.value)} placeholder="E-commerce App" />
                <Input label="Link" value={proj.link} onChange={(e) => updateItem('projects', proj.id, 'link', e.target.value)} placeholder="github.com/..." />
              </div>
              <Textarea 
                label="Description" 
                value={proj.description} 
                onChange={(e) => updateItem('projects', proj.id, 'description', e.target.value)} 
                placeholder="Briefly describe the project and technologies used." 
              />
            </div>
          ))}
          <button 
            onClick={() => addItem('projects', { name: '', link: '', description: '' })}
            className="w-full py-3 flex items-center justify-center gap-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors border border-blue-100 border-dashed"
          >
            <Plus size={16} /> Add Project
          </button>
        </div>
      </FormSection>
    </div>
  );
}
