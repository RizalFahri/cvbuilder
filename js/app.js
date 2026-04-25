// Translations
const translations = {
    en: {
        autosaved: "Autosaved",
        export: "Export PDF",
        st_personal: "Personal Info",
        st_summary: "Summary",
        st_experience: "Experience",
        st_education: "Education",
        st_skills: "Skills",
        st_projects: "Projects",
        personal_info: "Personal Information",
        personal_sub: "Enter your contact details to help HR reach you.",
        label_name: "Full Name",
        ph_name: "John Doe",
        label_title: "Desired Job Title",
        ph_title: "Senior Product Designer",
        summary: "Professional Summary",
        summary_sub: "A short, impactful overview of your career.",
        ai_rewrite: "AI Rewrite",
        ph_summary: "Describe your key achievements and skills...",
        ai_status: "AI is crafting your story...",
        experience: "Work Experience",
        experience_sub: "List your professional journey starting from the most recent.",
        add_work: "Add Work",
        back: "Back",
        next: "Next Step",
        finish: "Finish",
        score_building: "Building your CV...",
        ats_strength: "ATS Strength Index",
        opt_tips: "Optimization Tips",
        tip_start: "Start by filling your personal info.",
        temp_switcher: "Template Switcher",
        job_matcher: "Job Matcher Pro",
        job_matcher_sub: "ATS Match score depends on JD keywords.",
        ph_jd: "Paste Job Description here to analyze...",
        extract_keywords: "Extract Keywords",
        score: "Score",
        label_email: "Email Address",
        ph_email: "john@example.com",
        label_phone: "Phone Number",
        ph_phone: "+62 812...",
        label_linkedin: "LinkedIn URL",
        ph_linkedin: "linkedin.com/in/johndoe",
        label_location: "Location",
        ph_location: "Jakarta, Indonesia",
        label_hard_skills: "Hard Skills (comma separated)",
        ph_hard_skills: "React, Python, Project Management...",
        label_soft_skills: "Soft Skills (comma separated)",
        ph_soft_skills: "Communication, Leadership, Problem Solving...",
        company: "Company",
        ph_company: "Tech Corp",
        role: "Role",
        ph_role: "Backend Developer",
        duration: "Duration",
        ph_duration: "Jan 2020 - Present",
        school: "School",
        ph_school: "Stanford University",
        degree: "Degree",
        ph_degree: "B.S. in Computer Science",
        year: "Year",
        ph_year: "2016 - 2020",
        project_name: "Project Name",
        ph_project: "AI Portfolio",
        link: "Link",
        ph_link: "github.com/me/ai",
        desc: "Description",
        ph_desc: "Optimized database queries...",
        hard_skills_title: "Hard Skills",
        soft_skills_title: "Soft Skills",
        add_edu: "Add Education",
        add_project: "Add Project",
        nav_edit: "Edit",
        nav_preview: "Preview",
        nav_export: "Export",
        score_weak: "Weak CV Strength",
        score_good: "Good Progress",
        score_strong: "Strong CV!",
        score_perfect: "ATS Perfect Match!",
        alert_ai_role: "Please enter a job title first so AI knows your role.",
        alert_ai_skills: "Suggested skills for {role} have been added!",
        alert_share_copy: "Portfolio link copied to clipboard! Anyone with this link can view your progress.",
        alert_share_fail: "Could not generate share link.",
        confirm_load: "Found shared CV data. Do you want to load it? This will overwrite your current progress.",
        found_keywords: "Found Keywords:",
        no_keywords: "No matching keywords found. Try a more detailed JD.",
    },
    id: {
        autosaved: "Tersimpan Otomatis",
        export: "Ekspor PDF",
        st_personal: "Info Pribadi",
        st_summary: "Ringkasan",
        st_experience: "Pengalaman",
        st_education: "Pendidikan",
        st_skills: "Keahlian",
        st_projects: "Proyek",
        personal_info: "Informasi Pribadi",
        personal_sub: "Masukkan detail kontak Anda untuk membantu HR menghubungi Anda.",
        label_name: "Nama Lengkap",
        ph_name: "Budi Santoso",
        label_title: "Jabatan yang Diinginkan",
        ph_title: "Senior Product Designer",
        summary: "Ringkasan Profesional",
        summary_sub: "Gambaran singkat dan berdampak tentang karier Anda.",
        ai_rewrite: "AI Tulis Ulang",
        ph_summary: "Jelaskan pencapaian dan keahlian utama Anda...",
        ai_status: "AI sedang menyusun cerita Anda...",
        experience: "Pengalaman Kerja",
        experience_sub: "Daftar perjalanan profesional Anda mulai dari yang terbaru.",
        add_work: "Tambah Pekerjaan",
        back: "Kembali",
        next: "Lanjut",
        finish: "Selesai",
        score_building: "Menyusun CV Anda...",
        ats_strength: "Indeks Kekuatan ATS",
        opt_tips: "Tips Optimasi",
        tip_start: "Mulai dengan mengisi info pribadi Anda.",
        temp_switcher: "Ganti Template",
        job_matcher: "Job Matcher Pro",
        job_matcher_sub: "Skor kecocokan ATS bergantung pada kata kunci Deskripsi Pekerjaan.",
        ph_jd: "Tempel Deskripsi Pekerjaan di sini untuk dianalisis...",
        extract_keywords: "Ekstrak Kata Kunci",
        score: "Skor",
        label_email: "Alamat Email",
        ph_email: "budi@contoh.com",
        label_phone: "Nomor Telepon",
        ph_phone: "+62 812...",
        label_linkedin: "URL LinkedIn",
        ph_linkedin: "linkedin.com/in/budisantoso",
        label_location: "Lokasi",
        ph_location: "Jakarta, Indonesia",
        label_hard_skills: "Keahlian Teknis (pisahkan dengan koma)",
        ph_hard_skills: "React, Python, Manajemen Proyek...",
        label_soft_skills: "Keahlian Interpersonal (pisahkan dengan koma)",
        ph_soft_skills: "Komunikasi, Kepemimpinan, Problem Solving...",
        company: "Perusahaan",
        ph_company: "PT. Teknologi Maju",
        role: "Peran",
        ph_role: "Backend Developer",
        duration: "Durasi",
        ph_duration: "Jan 2020 - Sekarang",
        school: "Sekolah/Universitas",
        ph_school: "Universitas Indonesia",
        degree: "Gelar/Jurusan",
        ph_degree: "Sarjana Komputer",
        year: "Tahun",
        ph_year: "2016 - 2020",
        project_name: "Nama Proyek",
        ph_project: "Portofolio AI",
        link: "Tautan",
        ph_link: "github.com/saya/ai",
        desc: "Deskripsi",
        ph_desc: "Mengoptimalkan kueri basis data...",
        hard_skills_title: "Keahlian Teknis",
        soft_skills_title: "Keahlian Interpersonal",
        add_edu: "Tambah Pendidikan",
        add_project: "Tambah Proyek",
    }
};

// State Management
const initialState = {
    language: 'en',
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
if (!state.language) state.language = 'en';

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
    setupLanguage();

    // Initial render
    handleSharedData();
    loadFromState();
    updatePreview();
    updateScore();
    updateLanguageText();
};

const setupLanguage = () => {
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            state.language = lang;
            
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            updateLanguageText();
            saveState();
        });

        // Set initial active button
        if (btn.dataset.lang === state.language) {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
    });
};

const updateLanguageText = () => {
    const lang = state.language || 'en';
    const dict = translations[lang];

    // Simple text content update
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    // Placeholder update
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (dict[key]) {
            el.placeholder = dict[key];
        }
    });

    // Title update for wizard steps
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.dataset.i18nTitle;
        if (dict[key]) {
            el.title = dict[key];
        }
    });

    // Update Next/Finish Button specifically because it has icons
    const btnNext = document.getElementById('btnNext');
    if (btnNext) {
        if (currentStep === totalSteps) {
            btnNext.innerHTML = `${dict.finish} <i data-lucide="check"></i>`;
        } else {
            btnNext.innerHTML = `${dict.next} <i data-lucide="chevron-right"></i>`;
        }
        lucide.createIcons();
    }
    
    const btnPrev = document.getElementById('btnPrev');
    if (btnPrev) {
        btnPrev.innerHTML = `<i data-lucide="chevron-left"></i> ${dict.back}`;
        lucide.createIcons();
    }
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
        updateLanguageText(); // This handles Next/Finish text with icons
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

        const lang = state.language || 'en';
        const dict = translations[lang];

        let fieldsHTML = '';
        if (type === 'experience') {
            fieldsHTML = `
                <div class="grid-2">
                    <div class="form-group"><label>${dict.company}</label><input type="text" class="item-input" data-key="company" value="${item.company}" placeholder="${dict.ph_company}"></div>
                    <div class="form-group"><label>${dict.role}</label><input type="text" class="item-input" data-key="role" value="${item.role}" placeholder="${dict.ph_role}"></div>
                </div>
                <div class="form-group"><label>${dict.duration}</label><input type="text" class="item-input" data-key="duration" value="${item.duration}" placeholder="${dict.ph_duration}"></div>
                <div class="form-group">
                    <label>${dict.desc}</label>
                    <textarea class="item-input" data-key="description" rows="3" placeholder="${dict.ph_desc}">${item.description}</textarea>
                </div>
            `;
        } else if (type === 'education') {
            fieldsHTML = `
                <div class="grid-2">
                    <div class="form-group"><label>${dict.school}</label><input type="text" class="item-input" data-key="school" value="${item.school}" placeholder="${dict.ph_school}"></div>
                    <div class="form-group"><label>${dict.degree}</label><input type="text" class="item-input" data-key="degree" value="${item.degree}" placeholder="${dict.ph_degree}"></div>
                </div>
                <div class="form-group"><label>${dict.year}</label><input type="text" class="item-input" data-key="year" value="${item.year}" placeholder="${dict.ph_year}"></div>
            `;
        } else if (type === 'projects') {
            fieldsHTML = `
                <div class="grid-2">
                    <div class="form-group"><label>${dict.project_name}</label><input type="text" class="item-input" data-key="name" value="${item.name}" placeholder="${dict.ph_project}"></div>
                    <div class="form-group"><label>${dict.link}</label><input type="text" class="item-input" data-key="link" value="${item.link}" placeholder="${dict.ph_link}"></div>
                </div>
                <div class="form-group"><label>${dict.desc}</label><textarea class="item-input" data-key="description" rows="2" placeholder="${dict.ph_desc}">${item.description}</textarea></div>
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
    const lang = state.language || 'en';
    const dict = translations[lang];

    if (!hasData) {
        preview.innerHTML = `
            <div class="empty-preview">
                <i data-lucide="file-edit"></i>
                <p>${lang === 'id' ? 'Mulai mengisi detail Anda untuk melihat keajaiban terjadi!' : 'Start filling your details to see the magic happen!'}</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    const experienceHTML = state.experience.map(exp => `
        <div class="cv-item">
            <div class="cv-header">
                <strong>${exp.role || dict.role}</strong>
                <span>${exp.duration || ''}</span>
            </div>
            <div class="cv-sub">${exp.company || dict.company}</div>
            <p class="cv-desc">${exp.description ? exp.description.replace(/\n/g, '<br>') : ''}</p>
        </div>
    `).join('');

    const educationHTML = state.education.map(edu => `
        <div class="cv-item">
            <div class="cv-header">
                <strong>${edu.degree || dict.degree}</strong>
                <span>${edu.year || ''}</span>
            </div>
            <div class="cv-sub">${edu.school || dict.school}</div>
        </div>
    `).join('');

    const projectsHTML = state.projects.map(proj => `
        <div class="cv-item">
            <div class="cv-header">
                <strong>${proj.name || 'Project'}</strong>
                <span>${proj.link || ''}</span>
            </div>
            <p class="cv-desc">${proj.description || ''}</p>
        </div>
    `).join('');

    const cvStyles = `
        <style>
            .cv-paper { 
                font-family: 'Inter', sans-serif; 
                color: #1e293b; 
                line-height: 1.5; 
                font-size: 11px; 
                padding: 24mm 20mm !important;
            }
            .cv-top { 
                border-bottom: 2px solid #0f172a; 
                padding-bottom: 24px; 
                margin-bottom: 28px; 
            }
            .cv-top h1 { 
                font-family: 'Outfit', sans-serif; 
                font-size: 32px; 
                font-weight: 800; 
                margin: 0 0 8px 0; 
                color: #0f172a; 
                line-height: 1; 
                letter-spacing: -0.04em; 
                text-transform: uppercase;
            }
            .cv-contact { 
                display: flex; 
                flex-wrap: wrap; 
                gap: 12px; 
                font-size: 10px; 
                color: #475569; 
                font-weight: 600; 
            }
            .cv-contact span { 
                display: flex; 
                align-items: center; 
                gap: 6px; 
            }
            .cv-contact i {
                width: 12px;
                height: 12px;
            }
            .cv-contact span:not(:last-child)::after { 
                content: "|"; 
                color: #cbd5e1; 
                margin-left: 8px; 
            }
            .cv-title { 
                font-size: 15px; 
                font-weight: 700; 
                color: #4f46e5; 
                margin-top: 4px; 
                text-transform: uppercase; 
                letter-spacing: 0.1em; 
            }
            .cv-section { 
                margin-bottom: 28px; 
            }
            .cv-section-title { 
                font-family: 'Outfit', sans-serif; 
                font-size: 13px; 
                font-weight: 800; 
                color: #0f172a; 
                text-transform: uppercase; 
                border-bottom: 1.5px solid #e2e8f0; 
                padding-bottom: 6px; 
                margin-bottom: 16px; 
                letter-spacing: 0.08em; 
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .cv-item { 
                margin-bottom: 18px; 
            }
            .cv-header { 
                display: flex; 
                justify-content: space-between; 
                align-items: baseline; 
                margin-bottom: 3px; 
            }
            .cv-header strong { 
                font-size: 13px; 
                color: #0f172a; 
                font-weight: 700; 
            }
            .cv-header span { 
                font-size: 10px; 
                color: #64748b; 
                font-weight: 600; 
                font-variant-numeric: tabular-nums;
            }
            .cv-sub { 
                font-size: 12px; 
                font-weight: 600; 
                color: #4f46e5; 
                margin-bottom: 6px; 
            }
            .cv-desc { 
                font-size: 11px; 
                color: #334155; 
                line-height: 1.6; 
                text-align: justify;
            }
            .skill-group { 
                margin-bottom: 12px; 
                font-size: 11px; 
            }
            .skill-group strong { 
                display: block;
                font-size: 9px; 
                color: #64748b; 
                text-transform: uppercase; 
                letter-spacing: 0.1em; 
                margin-bottom: 4px;
            }
            .skill-group p { 
                margin: 0; 
                color: #0f172a; 
                font-weight: 500; 
                line-height: 1.4;
            }
            .cv-grid { 
                display: grid; 
                grid-template-columns: 1fr 1fr; 
                gap: 32px; 
            }
            @media print {
                .cv-paper { box-shadow: none; padding: 20mm; width: 210mm; min-height: 297mm; border-radius: 0; }
                .cv-paper::before { display: none; }
            }
        </style>
    `;

    preview.innerHTML = `
        ${cvStyles}
        <header class="cv-top">
            <h1>${state.personal.fullName || 'Your Name'}</h1>
            <div class="cv-contact">
                ${state.personal.email ? `<span><i data-lucide="mail"></i> ${state.personal.email}</span>` : ''}
                ${state.personal.phone ? `<span><i data-lucide="phone"></i> ${state.personal.phone}</span>` : ''}
                ${state.personal.location ? `<span><i data-lucide="map-pin"></i> ${state.personal.location}</span>` : ''}
                ${state.personal.linkedin ? `<span><i data-lucide="linkedin"></i> ${state.personal.linkedin.replace('https://', '')}</span>` : ''}
            </div>
            <div class="cv-title">${state.personal.jobTitle || ''}</div>
        </header>

        <section class="cv-section">
            <h2 class="cv-section-title">${dict.summary}</h2>
            <p>${state.summary || (lang === 'id' ? 'Tulis gambaran singkat tentang karier dan tujuan Anda.' : 'Write a brief overview of your career and goals.')}</p>
        </section>

        ${state.experience.length > 0 ? `
        <section class="cv-section">
            <h2 class="cv-section-title">${dict.experience}</h2>
            ${experienceHTML}
        </section>` : ''}

        <div class="cv-grid">
            <div class="cv-col">
                ${state.skills.hard.length > 0 || state.skills.soft.length > 0 ? `
                <section class="cv-section">
                    <h2 class="cv-section-title">${dict.st_skills}</h2>
                        <div class="skill-group">
                            <strong>${dict.hard_skills_title}:</strong>
                            <p>${state.skills.hard.join(', ')}</p>
                        </div>
                    <div class="skill-group">
                        <strong>${dict.soft_skills_title}:</strong>
                        <p>${state.skills.soft.join(', ')}</p>
                    </div>
                </section>` : ''}
            </div>
            <div class="cv-col">
                ${state.education.length > 0 ? `
                <section class="cv-section">
                    <h2 class="cv-section-title">${dict.st_education}</h2>
                    ${educationHTML}
                </section>` : ''}
            </div>
        </div>

        ${state.projects.length > 0 ? `
        <section class="cv-section">
            <h2 class="cv-section-title">${dict.st_projects}</h2>
            ${projectsHTML}
        </section>` : ''}
    `;
    lucide.createIcons();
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

    const lang = state.language || 'en';
    const dict = translations[lang];

    scoreText.textContent = score;
    scorePath.setAttribute('stroke-dasharray', `${score}, 100`);
    
    if (score < 40) scoreMessage.textContent = dict.score_weak;
    else if (score < 70) scoreMessage.textContent = dict.score_good;
    else if (score < 90) scoreMessage.textContent = dict.score_strong;
    else scoreMessage.textContent = dict.score_perfect;

    // Render Tips
    const tipsContainer = document.getElementById('tipsList');
    if (tipsContainer) {
        tipsContainer.innerHTML = '';
        tips.slice(0, 3).forEach(tip => {
            const div = document.createElement('div');
            div.className = 'tip-item';
            div.innerHTML = `<i data-lucide="check-circle" style="width:14px; color:#64748b;"></i> <span>${tip}</span>`;
            tipsContainer.appendChild(div);
        });
    }
    lucide.createIcons();
};

const setupAI = () => {
    const aiSummaryBtn = document.getElementById('aiGenerateSummary');
    const aiSkillsBtn = document.getElementById('aiSuggestSkills');
    const status = document.getElementById('aiSummaryStatus');
    const lang = state.language || 'en';
    const dict = translations[lang];

    aiSummaryBtn.addEventListener('click', () => {
        if (!state.personal.jobTitle) {
            alert(dict.alert_ai_role);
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
        alert(dict.alert_ai_skills.replace('{role}', role));
    });
};

const setupJobMatcher = () => {
    const btnMatch = document.getElementById('btnMatchKeywords');
    const jobJD = document.getElementById('jobJD');
    const container = document.getElementById('keywordSuggestions');

    btnMatch.addEventListener('click', () => {
        const text = jobJD.value.toLowerCase();
        if (!text) return;

        const lang = state.language || 'en';
        const dict = translations[lang];

        const commonKeywords = ['react', 'javascript', 'typescript', 'python', 'java', 'aws', 'docker', 'kubernetes', 'rest api', 'sql', 'nosql', 'agile', 'scrum', 'leadership', 'communication', 'management'];
        const found = commonKeywords.filter(k => text.includes(k));

        container.innerHTML = `<strong>${dict.found_keywords}</strong><br>`;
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
            container.innerHTML = `<em>${dict.no_keywords}</em>`;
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
    const btn = document.getElementById('btnShare');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const lang = state.language || 'en';
        const dict = translations[lang];

        try {
            const data = btoa(JSON.stringify(state));
            const url = window.location.origin + window.location.pathname + '#data=' + data;
            navigator.clipboard.writeText(url).then(() => {
                alert(dict.alert_share_copy);
            });
        } catch (e) {
            console.error(e);
            alert(dict.alert_share_fail);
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
    const lang = state.language || 'en';
    const dict = translations[lang];

    if (hash.startsWith('#data=')) {
        try {
            const encoded = hash.split('=')[1];
            const decoded = JSON.parse(atob(encoded));
            if (confirm(dict.confirm_load)) {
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
