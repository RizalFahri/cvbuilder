// State Management
const initialState = {
    personal: {
        fullName: '',
        jobTitle: '',
        email: '',
        phone: '',
        linkedin: '',
        location: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: {
        hard: [],
        soft: []
    },
    projects: []
};

let state = JSON.parse(localStorage.getItem('procv_data')) || initialState;

const saveState = () => {
    localStorage.setItem('procv_data', JSON.stringify(state));
    updatePreview();
    updateScore();
    showSaveStatus();
};

const showSaveStatus = () => {
    const status = document.getElementById('saveStatus');
    status.classList.add('saving');
    setTimeout(() => {
        status.classList.remove('saving');
    }, 1500);
};

// UI Logic
let currentStep = 1;
const totalSteps = 6;

const init = () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Setup Event Listeners
    setupWizard();
    setupInputs();
    setupDynamicLists();
    setupAI();
    setupJobMatcher();
    setupExport();
    setupDarkMode();
    setupShare();
    setupZoom();
    setupMobileNav();

    // Initial render
    handleSharedData();
    loadFromState();
    updatePreview();
    updateScore();
};

const setupWizard = () => {
    const btnNext = document.getElementById('btnNext');
    const btnPrev = document.getElementById('btnPrev');
    const steps = document.querySelectorAll('.step');
    const panes = document.querySelectorAll('.wizard-pane');
    const progressBar = document.getElementById('progressBar');

    const updateWizard = () => {
        panes.forEach(pane => pane.classList.remove('active'));
        document.querySelector(`.wizard-pane[data-pane="${currentStep}"]`).classList.add('active');

        steps.forEach((step, idx) => {
            if (idx + 1 === currentStep) step.classList.add('active');
            else step.classList.remove('active');
            
            if (idx + 1 < currentStep) step.classList.add('completed');
            else step.classList.remove('completed');
        });

        progressBar.style.width = `${(currentStep / totalSteps) * 100}%`;

        btnPrev.disabled = currentStep === 1;
        if (currentStep === totalSteps) {
            btnNext.innerHTML = 'Finish <i data-lucide="check"></i>';
            lucide.createIcons();
        } else {
            btnNext.innerHTML = 'Next Step <i data-lucide="chevron-right"></i>';
            lucide.createIcons();
        }
    };

    btnNext.addEventListener('click', () => {
        if (currentStep < totalSteps) {
            currentStep++;
            updateWizard();
        }
    });

    btnPrev.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            updateWizard();
        }
    });

    steps.forEach(step => {
        step.addEventListener('click', () => {
            currentStep = parseInt(step.dataset.step);
            updateWizard();
        });
    });
};

const setupInputs = () => {
    // Personal Info binding
    const personalFields = ['fullName', 'jobTitle', 'email', 'phone', 'linkedin', 'location'];
    personalFields.forEach(field => {
        const input = document.getElementById(field);
        input.addEventListener('input', (e) => {
            state.personal[field] = e.target.value;
            saveState();
        });
    });

    // Summary binding
    const summaryInput = document.getElementById('summary');
    summaryInput.addEventListener('input', (e) => {
        state.summary = e.target.value;
        saveState();
    });

    // Skills binding
    const hardSkills = document.getElementById('hardSkills');
    const softSkills = document.getElementById('softSkills');

    hardSkills.addEventListener('input', (e) => {
        state.skills.hard = e.target.value.split(',').map(s => s.trim()).filter(s => s);
        saveState();
    });

    softSkills.addEventListener('input', (e) => {
        state.skills.soft = e.target.value.split(',').map(s => s.trim()).filter(s => s);
        saveState();
    });
};

const loadFromState = () => {
    // Personal
    Object.keys(state.personal).forEach(key => {
        const input = document.getElementById(key);
        if (input) input.value = state.personal[key];
    });

    // Summary
    document.getElementById('summary').value = state.summary;

    // Skills
    document.getElementById('hardSkills').value = state.skills.hard.join(', ');
    document.getElementById('softSkills').value = state.skills.soft.join(', ');

    // Dynamic Lists
    renderList('experience', state.experience);
    renderList('education', state.education);
    renderList('projects', state.projects);
};

const setupDynamicLists = () => {
    document.getElementById('addExperience').addEventListener('click', () => {
        const newItem = {
            id: Date.now(),
            company: '',
            role: '',
            duration: '',
            description: ''
        };
        state.experience.unshift(newItem);
        renderList('experience', state.experience);
        saveState();
    });

    document.getElementById('addEducation').addEventListener('click', () => {
        const newItem = {
            id: Date.now(),
            school: '',
            degree: '',
            year: ''
        };
        state.education.unshift(newItem);
        renderList('education', state.education);
        saveState();
    });

    document.getElementById('addProject').addEventListener('click', () => {
        const newItem = {
            id: Date.now(),
            name: '',
            link: '',
            description: ''
        };
        state.projects.unshift(newItem);
        renderList('projects', state.projects);
        saveState();
    });
};

const renderList = (type, data) => {
    const container = document.getElementById(`${type}List`);
    container.innerHTML = '';

    data.forEach(item => {
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.dataset.id = item.id;

        let fieldsHTML = '';
        if (type === 'experience') {
            fieldsHTML = `
                <div class="grid-2">
                    <div class="form-group"><label>Company</label><input type="text" class="item-input" data-key="company" value="${item.company}" placeholder="Tech Corp"></div>
                    <div class="form-group"><label>Role</label><input type="text" class="item-input" data-key="role" value="${item.role}" placeholder="Backend Developer"></div>
                </div>
                <div class="form-group"><label>Duration</label><input type="text" class="item-input" data-key="duration" value="${item.duration}" placeholder="Jan 2020 - Present"></div>
                <div class="form-group">
                    <label>Job Description</label>
                    <textarea class="item-input" data-key="description" rows="3" placeholder="Optimized database queries...">${item.description}</textarea>
                </div>
            `;
        } else if (type === 'education') {
            fieldsHTML = `
                <div class="grid-2">
                    <div class="form-group"><label>School</label><input type="text" class="item-input" data-key="school" value="${item.school}" placeholder="Stanford University"></div>
                    <div class="form-group"><label>Degree</label><input type="text" class="item-input" data-key="degree" value="${item.degree}" placeholder="B.S. in Computer Science"></div>
                </div>
                <div class="form-group"><label>Year</label><input type="text" class="item-input" data-key="year" value="${item.year}" placeholder="2016 - 2020"></div>
            `;
        } else if (type === 'projects') {
            fieldsHTML = `
                <div class="grid-2">
                    <div class="form-group"><label>Project Name</label><input type="text" class="item-input" data-key="name" value="${item.name}" placeholder="AI Portfolio"></div>
                    <div class="form-group"><label>Link</label><input type="text" class="item-input" data-key="link" value="${item.link}" placeholder="github.com/me/ai"></div>
                </div>
                <div class="form-group"><label>Description</label><textarea class="item-input" data-key="description" rows="2" placeholder="Fullstack app with React and Node...">${item.description}</textarea></div>
            `;
        }

        div.innerHTML = `
            <button class="item-remove" title="Remove"><i data-lucide="trash-2"></i></button>
            ${fieldsHTML}
        `;

        // Event for inputs
        div.querySelectorAll('.item-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const key = e.target.dataset.key;
                const val = e.target.value;
                const index = state[type].findIndex(i => i.id == item.id);
                state[type][index][key] = val;
                saveState();
            });
        });

        // Event for remove
        div.querySelector('.item-remove').addEventListener('click', () => {
            state[type] = state[type].filter(i => i.id != item.id);
            renderList(type, state[type]);
            saveState();
        });

        container.appendChild(div);
    });
    lucide.createIcons();
};

const updatePreview = () => {
    const preview = document.getElementById('cvPreview');
    const hasData = state.personal.fullName || state.experience.length > 0;

    if (!hasData) {
        preview.innerHTML = `
            <div class="empty-state">
                <i data-lucide="file-edit"></i>
                <p>Start filling your details to see the magic happen!</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    let experienceHTML = state.experience.map(exp => `
        <div class="cv-item">
            <div class="cv-header">
                <strong>${exp.role || 'Role'}</strong>
                <span>${exp.duration || ''}</span>
            </div>
            <div class="cv-sub">${exp.company || 'Company'}</div>
            <p class="cv-desc">${exp.description ? exp.description.replace(/\n/g, '<br>') : ''}</p>
        </div>
    `).join('');

    let educationHTML = state.education.map(edu => `
        <div class="cv-item">
            <div class="cv-header">
                <strong>${edu.degree || 'Degree'}</strong>
                <span>${edu.year || ''}</span>
            </div>
            <div class="cv-sub">${edu.school || 'School'}</div>
        </div>
    `).join('');

    let projectsHTML = state.projects.map(proj => `
        <div class="cv-item">
            <div class="cv-header">
                <strong>${proj.name || 'Project'}</strong>
                <span>${proj.link || ''}</span>
            </div>
            <p class="cv-desc">${proj.description || ''}</p>
        </div>
    `).join('');

    preview.innerHTML = `
        <header class="cv-top">
            <h1>${state.personal.fullName || 'YOUR NAME'}</h1>
            <div class="cv-contact">
                ${state.personal.location ? `<span>${state.personal.location}</span>` : ''}
                ${state.personal.phone ? `<span>${state.personal.phone}</span>` : ''}
                ${state.personal.email ? `<span>${state.personal.email}</span>` : ''}
                ${state.personal.linkedin ? `<span>${state.personal.linkedin}</span>` : ''}
            </div>
            <div class="cv-title">${state.personal.jobTitle || ''}</div>
        </header>

        <section class="cv-section">
            <h2 class="cv-section-title">Professional Summary</h2>
            <p>${state.summary || 'Write a brief overview of your career and goals.'}</p>
        </section>

        ${state.experience.length > 0 ? `
        <section class="cv-section">
            <h2 class="cv-section-title">Work Experience</h2>
            ${experienceHTML}
        </section>` : ''}

        <div class="cv-grid">
            <div class="cv-col">
                ${state.skills.hard.length > 0 || state.skills.soft.length > 0 ? `
                <section class="cv-section">
                    <h2 class="cv-section-title">Skills</h2>
                    <div class="skill-group">
                        <strong>Hard Skills:</strong>
                        <p>${state.skills.hard.join(', ')}</p>
                    </div>
                    <div class="skill-group">
                        <strong>Soft Skills:</strong>
                        <p>${state.skills.soft.join(', ')}</p>
                    </div>
                </section>` : ''}
            </div>
            <div class="cv-col">
                ${state.education.length > 0 ? `
                <section class="cv-section">
                    <h2 class="cv-section-title">Education</h2>
                    ${educationHTML}
                </section>` : ''}
            </div>
        </div>

        ${state.projects.length > 0 ? `
        <section class="cv-section">
            <h2 class="cv-section-title">Projects</h2>
            ${projectsHTML}
        </section>` : ''}
    `;

    // Inject CV Styles directly into preview for better PDF export
    const cvStyles = `
        <style>
            .cv-paper { font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.6; }
            .cv-top { text-align: left; border-bottom: 3px solid #0f172a; padding-bottom: 24px; margin-bottom: 32px; display: flex; flex-direction: column; gap: 8px; }
            .cv-top h1 { font-family: 'Outfit', sans-serif; font-size: 36px; font-weight: 800; margin: 0; color: #0f172a; line-height: 1.1; letter-spacing: -0.02em; }
            .cv-contact { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; color: #475569; font-weight: 500; }
            .cv-contact span { display: flex; align-items: center; gap: 4px; }
            .cv-contact span:not(:last-child)::after { content: "|"; color: #cbd5e1; margin-left: 12px; }
            .cv-title { font-size: 18px; font-weight: 600; color: #4f46e5; margin: 0; }
            .cv-section { margin-bottom: 28px; }
            .cv-section-title { font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 800; color: #0f172a; text-transform: uppercase; border-bottom: 2px solid #f1f5f9; padding-bottom: 6px; margin-bottom: 16px; letter-spacing: 0.1em; }
            .cv-item { margin-bottom: 20px; }
            .cv-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2px; }
            .cv-header strong { font-size: 15px; color: #0f172a; font-weight: 700; }
            .cv-header span { font-size: 12px; color: #64748b; font-weight: 600; text-transform: uppercase; }
            .cv-sub { font-size: 14px; font-weight: 600; color: #4f46e5; margin-bottom: 6px; }
            .cv-desc { font-size: 13.5px; color: #334155; }
            .skill-group { margin-bottom: 12px; font-size: 13.5px; display: grid; grid-template-columns: 100px 1fr; gap: 12px; }
            .skill-group strong { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 2px; }
            .skill-group p { margin: 0; color: #0f172a; font-weight: 500; }
            @media print {
                .cv-paper { box-shadow: none; padding: 0; }
            }
        </style>
    `;
    preview.insertAdjacentHTML('afterbegin', cvStyles);
};

const updateScore = () => {
    let score = 0;
    const tips = [];

    // Personal Info
    if (state.personal.fullName) score += 10;
    else tips.push("Add your full name.");
    
    if (state.personal.email && state.personal.phone) score += 10;
    else tips.push("Missing contact information.");

    if (state.personal.linkedin) score += 5;
    else tips.push("Adding LinkedIn increases trust.");

    // Summary
    if (state.summary.length > 50) score += 15;
    else if (state.summary.length > 0) score += 5;
    else tips.push("Professional summary is important for ATS.");

    // Experience
    if (state.experience.length > 0) {
        score += 20;
        const hasDesc = state.experience.every(e => e.description.length > 30);
        if (hasDesc) score += 10;
        else tips.push("Add detailed descriptions to your work experience.");
    } else {
        tips.push("Work experience is the core of your CV.");
    }

    // Education
    if (state.education.length > 0) score += 15;
    else tips.push("Add your education details.");

    // Skills
    if (state.skills.hard.length >= 3) score += 10;
    else tips.push("List at least 3 technical skills.");

    if (state.skills.soft.length >= 2) score += 5;

    // Apply score to UI
    const scoreText = document.getElementById('scoreText');
    const scorePath = document.getElementById('scorePath');
    const scoreMessage = document.getElementById('scoreMessage');

    scoreText.textContent = score;
    scorePath.setAttribute('stroke-dasharray', `${score}, 100`);
    
    if (score < 40) scoreMessage.textContent = "Weak CV Strength";
    else if (score < 70) scoreMessage.textContent = "Good Progress";
    else if (score < 90) scoreMessage.textContent = "Strong CV!";
    else scoreMessage.textContent = "ATS Perfect Match!";

    // Render Tips
    const tipsContainer = document.getElementById('tipsList');
    tipsContainer.innerHTML = '<h3>Optimization Tips</h3>';
    tips.slice(0, 3).forEach(tip => {
        const div = document.createElement('div');
        div.className = 'tip-item';
        div.innerHTML = `<i data-lucide="check-circle" style="width:14px; color:#64748b;"></i> ${tip}`;
        tipsContainer.appendChild(div);
    });
    lucide.createIcons();
};

const setupAI = () => {
    const aiSummaryBtn = document.getElementById('aiGenerateSummary');
    const aiSkillsBtn = document.getElementById('aiSuggestSkills');
    const status = document.getElementById('aiSummaryStatus');

    aiSummaryBtn.addEventListener('click', () => {
        if (!state.personal.jobTitle) {
            alert("Please enter a job title first so AI knows your role.");
            return;
        }

        status.classList.remove('hidden');
        aiSummaryBtn.disabled = true;

        const role = state.personal.jobTitle;
        const suggestions = [
            `Accomplished ${role} with a proven track record of architecting scalable solutions and leading high-performance teams. Expertise in cross-functional collaboration and strategic planning to drive business growth.`,
            `Dynamic ${role} specialized in streamlining operations and enhancing user engagement through data-driven strategies. Adept at leveraging modern technologies to solve complex architectural challenges.`,
            `Strategic ${role} with extensive experience in full-lifecycle development and stakeholder management. Committed to delivering innovative solutions that align with core business objectives and user needs.`
        ];
        
        const text = suggestions[Math.floor(Math.random() * suggestions.length)];
        let index = 0;
        const summaryInput = document.getElementById('summary');
        summaryInput.value = '';

        const type = () => {
            if (index < text.length) {
                summaryInput.value += text.charAt(index);
                index++;
                setTimeout(type, 15);
            } else {
                status.classList.add('hidden');
                aiSummaryBtn.disabled = false;
                state.summary = text;
                saveState();
            }
        };

        setTimeout(type, 800);
    });

    aiSkillsBtn.addEventListener('click', () => {
        const role = state.personal.jobTitle || 'Professional';
        const skillSets = {
            'Developer': ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'System Design', 'Git', 'Agile'],
            'Designer': ['Figma', 'Adobe XD', 'UI Design', 'UX Research', 'Prototyping', 'Typography', 'Protopie'],
            'Manager': ['Project Management', 'Agile/Scrum', 'Risk Management', 'Stakeholder Management', 'Budgeting'],
            'default': ['Communication', 'Leadership', 'Problem Solving', 'Strategic Thinking', 'Collaboration']
        };

        let suggested = skillSets['default'];
        for (let key in skillSets) {
            if (role.toLowerCase().includes(key.toLowerCase())) {
                suggested = [...skillSets[key], ...skillSets['default']];
            }
        }

        document.getElementById('hardSkills').value = suggested.slice(0, 5).join(', ');
        document.getElementById('softSkills').value = suggested.slice(5).join(', ');
        state.skills.hard = suggested.slice(0, 5);
        state.skills.soft = suggested.slice(5);
        saveState();
        alert(`Suggested skills for ${role} have been added!`);
    });
};

const setupJobMatcher = () => {
    const btnMatch = document.getElementById('btnMatchKeywords');
    const jobJD = document.getElementById('jobJD');
    const container = document.getElementById('keywordSuggestions');

    btnMatch.addEventListener('click', () => {
        const text = jobJD.value.toLowerCase();
        if (!text) return;

        const commonKeywords = ['react', 'javascript', 'typescript', 'python', 'java', 'aws', 'docker', 'kubernetes', 'rest api', 'sql', 'nosql', 'agile', 'scrum', 'leadership', 'communication', 'management'];
        const found = commonKeywords.filter(k => text.includes(k));

        container.innerHTML = '<strong>Found Keywords:</strong><br>';
        container.classList.remove('hidden');

        found.forEach(k => {
            const span = document.createElement('span');
            span.className = 'keyword-tag';
            span.textContent = k;
            span.onclick = () => {
                const input = document.getElementById('hardSkills');
                if (!input.value.toLowerCase().includes(k)) {
                    input.value += (input.value ? ', ' : '') + k;
                    state.skills.hard.push(k);
                    saveState();
                }
            };
            container.appendChild(span);
        });

        if (found.length === 0) {
            container.innerHTML = '<em>No matching keywords found. Try a more detailed JD.</em>';
        }
    });
};

const setupExport = () => {
    document.getElementById('btnExport').addEventListener('click', () => {
        const element = document.getElementById('cvPreview');
        const opt = {
            margin: 0,
            filename: `${state.personal.fullName.replace(/\s+/g, '_')}_CV.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
        // Temporarily prepare for export (remove shadow etc)
        const originalStyle = element.getAttribute('style');
        element.style.boxShadow = 'none';
        element.style.transform = 'none';

        html2pdf().from(element).set(opt).save().then(() => {
            element.setAttribute('style', originalStyle || '');
        });
    });
};

const setupDarkMode = () => {
    const btn = document.getElementById('toggleDarkMode');
    const body = document.body;
    
    // Check local storage
    if (localStorage.getItem('procv_darkmode') === 'true') {
        body.classList.add('dark-mode');
        btn.innerHTML = '<i data-lucide="sun"></i>';
    }

    btn.addEventListener('click', () => {
        const isDark = body.classList.toggle('dark-mode');
        localStorage.setItem('procv_darkmode', isDark);
        btn.innerHTML = isDark ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
        lucide.createIcons();
    });
};

const setupShare = () => {
    document.getElementById('btnShare').addEventListener('click', () => {
        try {
            const data = btoa(JSON.stringify(state));
            const url = window.location.origin + window.location.pathname + '#data=' + data;
            navigator.clipboard.writeText(url).then(() => {
                alert("Portfolio link copied to clipboard! Anyone with this link can view your progress.");
            });
        } catch (e) {
            console.error(e);
            alert("Could not generate share link.");
        }
    });
};

const setupZoom = () => {
    const zoomSlider = document.getElementById('zoomSlider');
    const cvPreview = document.getElementById('cvPreview');
    
    if (!zoomSlider) return;
    
    zoomSlider.addEventListener('input', (e) => {
        const scale = e.target.value;
        cvPreview.style.transform = `scale(${scale / 100})`;
    });
};

const setupMobileNav = () => {
    const navEdit = document.getElementById('navEdit');
    const navPreview = document.getElementById('navPreview');
    const navExport = document.getElementById('navExport');
    const app = document.getElementById('app');

    navEdit.addEventListener('click', () => {
        app.classList.remove('mobile-preview-active');
        navEdit.classList.add('active');
        navPreview.classList.remove('active');
    });

    navPreview.addEventListener('click', () => {
        app.classList.add('mobile-preview-active');
        navPreview.classList.add('active');
        navEdit.classList.remove('active');
    });

    navExport.addEventListener('click', () => {
        document.getElementById('btnExport').click();
    });
};

const handleSharedData = () => {
    const hash = window.location.hash;
    if (hash.startsWith('#data=')) {
        try {
            const encoded = hash.split('=')[1];
            const decoded = JSON.parse(atob(encoded));
            if (confirm("Found shared CV data. Do you want to load it? This will overwrite your current progress.")) {
                state = decoded;
                saveState();
                loadFromState();
            }
            window.location.hash = '';
        } catch (e) {
            console.error("Invalid share link", e);
        }
    }
};

// Start the app
window.addEventListener('DOMContentLoaded', init);
