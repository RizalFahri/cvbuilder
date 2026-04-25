// ProCV - Simple Logic
let state = {
    personal: { fullName: '', jobTitle: '', email: '', phone: '', location: '' },
    summary: '',
    experience: [],
    education: [],
    skills: { hard: [], soft: [] },
    projects: [],
    language: 'en'
};

const translations = {
    en: {
        step: "Step",
        personal: "Personal Details",
        summary: "Profile Summary",
        experience: "Work History",
        education: "Education",
        skills: "Core Skills",
        projects: "Key Projects",
        next: "Next",
        back: "Back",
        placeholder_summary: "A passionate professional with...",
    },
    id: {
        step: "Langkah",
        personal: "Data Pribadi",
        summary: "Ringkasan Profil",
        experience: "Riwayat Kerja",
        education: "Pendidikan",
        skills: "Keahlian Utama",
        projects: "Proyek Utama",
        next: "Lanjut",
        back: "Kembali",
        placeholder_summary: "Profesional yang berdedikasi dengan...",
    }
};

let currentStep = 1;

const init = () => {
    loadPersistence();
    setupListeners();
    renderStep();
    updatePreview();
};

const loadPersistence = () => {
    const saved = localStorage.getItem('procv_v3');
    if (saved) state = { ...state, ...JSON.parse(saved) };
};

const savePersistence = () => {
    localStorage.setItem('procv_v3', JSON.stringify(state));
};

const setupListeners = () => {
    // Basic Input mapping
    const fields = ['fullName', 'jobTitle', 'email', 'phone', 'location'];
    fields.forEach(f => {
        const el = document.getElementById(f);
        if (el) {
            el.value = state.personal[f] || '';
            el.addEventListener('input', (e) => {
                state.personal[f] = e.target.value;
                savePersistence();
                updatePreview();
            });
        }
    });

    // Navigation
    document.getElementById('nextBtn').addEventListener('click', () => {
        if (currentStep < 6) {
            currentStep++;
            renderStep();
        }
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            renderStep();
        }
    });

    // Language Toggle
    document.getElementById('langToggle').addEventListener('click', () => {
        state.language = state.language === 'en' ? 'id' : 'en';
        savePersistence();
        renderStep();
        updatePreview();
    });

    // Export
    document.getElementById('exportBtn').addEventListener('click', () => {
        const element = document.getElementById('cvPreview');
        const opt = {
            margin: 0,
            filename: `ArtapageCV_${state.personal.fullName || 'User'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().from(element).set(opt).save();
    });
};

const renderStep = () => {
    const lang = state.language;
    const dict = translations[lang];
    const indicator = document.getElementById('stepIndicator');
    const title = document.getElementById('currentStepTitle');
    
    indicator.textContent = `${dict.step} ${currentStep} of 6`;
    
    const steps = [
        { title: dict.personal, paneId: 'pane1' },
        { title: dict.summary, paneId: 'pane2' },
        { title: dict.experience, paneId: 'pane3' },
        { title: dict.education, paneId: 'pane4' },
        { title: dict.skills, paneId: 'pane5' },
        { title: dict.projects, paneId: 'pane6' },
    ];

    title.textContent = steps[currentStep-1].title;
    
    // Switch Content (for now, Step 1 is the focus, we can grow others)
    const container = document.getElementById('wizardContainer');
    if (currentStep === 2) {
        container.innerHTML = `
            <div class="mb-4">
                <label class="form-label">${dict.summary}</label>
                <textarea id="summary" class="form-control" rows="10" placeholder="${dict.placeholder_summary}">${state.summary || ''}</textarea>
            </div>
        `;
        document.getElementById('summary').addEventListener('input', (e) => {
            state.summary = e.target.value;
            savePersistence();
            updatePreview();
        });
    } else if (currentStep === 1) {
        container.innerHTML = `
            <div class="mb-4">
                <label class="form-label">Full Name</label>
                <input type="text" id="fullName" class="form-control" value="${state.personal.fullName || ''}">
            </div>
            <div class="mb-4">
                <label class="form-label">Professional Title</label>
                <input type="text" id="jobTitle" class="form-control" value="${state.personal.jobTitle || ''}">
            </div>
            <div class="row">
                <div class="col-md-6 mb-4">
                    <label class="form-label">Email</label>
                    <input type="email" id="email" class="form-control" value="${state.personal.email || ''}">
                </div>
                <div class="col-md-6 mb-4">
                    <label class="form-label">Phone</label>
                    <input type="text" id="phone" class="form-control" value="${state.personal.phone || ''}">
                </div>
            </div>
            <div class="mb-4">
                <label class="form-label">Address / Location</label>
                <input type="text" id="location" class="form-control" value="${state.personal.location || ''}">
            </div>
        `;
        // Re-attach listeners for Step 1
        const fields = ['fullName', 'jobTitle', 'email', 'phone', 'location'];
        fields.forEach(f => {
            document.getElementById(f).addEventListener('input', (e) => {
                state.personal[f] = e.target.value;
                savePersistence();
                updatePreview();
            });
        });
    } else {
        container.innerHTML = `<div class="text-center py-5 text-muted">Feature coming soon in this minimalist version.</div>`;
    }
    
    lucide.createIcons();
};

const updatePreview = () => {
    const preview = document.getElementById('cvPreview');
    const lang = state.language;
    
    // Modern Zen Template
    preview.innerHTML = `
        <div style="font-family: 'Inter', sans-serif; color: #1e293b;">
            <header style="margin-bottom: 35px; border-bottom: 2px solid #6366f1; padding-bottom: 20px;">
                <h1 style="font-family: 'Plus Jakarta Sans'; font-weight: 800; font-size: 34px; color: #0f172a; text-transform: uppercase; margin: 0;">${state.personal.fullName || 'YOUR NAME'}</h1>
                <p style="color: #6366f1; font-weight: 700; font-size: 16px; margin: 5px 0 15px 0; letter-spacing: 1px;">${state.personal.jobTitle || 'PROFESSIONAL TITLE'}</p>
                <div style="display: flex; flex-wrap: wrap; gap: 15px; font-size: 12px; color: #64748b;">
                    ${state.personal.email ? `<span><i data-lucide="mail" style="width:12px; height:12px; vertical-align: middle;"></i> ${state.personal.email}</span>` : ''}
                    ${state.personal.phone ? `<span><i data-lucide="phone" style="width:12px; height:12px; vertical-align: middle;"></i> ${state.personal.phone}</span>` : ''}
                    ${state.personal.location ? `<span><i data-lucide="map-pin" style="width:12px; height:12px; vertical-align: middle;"></i> ${state.personal.location}</span>` : ''}
                </div>
            </header>

            <section style="margin-bottom: 25px;">
                <h3 style="font-family: 'Plus Jakarta Sans'; font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; color: #0f172a; border-bottom: 1px solid #f1f5f9; padding-bottom: 5px; margin-bottom: 12px;">Profile</h3>
                <p style="font-size: 13px; line-height: 1.6; color: #475569; text-align: justify;">${state.summary || 'Describe your career goals and key strengths here...'}</p>
            </section>

            ${renderExperienceList()}
            ${renderEducationList()}
            ${renderSkillsGrid()}
        </div>
    `;
    lucide.createIcons();
};

const renderExperienceList = () => {
    if (!state.experience || state.experience.length === 0) return '';
    return `
        <section style="margin-bottom: 25px;">
            <h3 style="font-family: 'Plus Jakarta Sans'; font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; color: #0f172a; border-bottom: 1px solid #f1f5f9; padding-bottom: 5px; margin-bottom: 12px;">Experience</h3>
            ${state.experience.map(exp => `
                <div style="margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; align-items: baseline;">
                        <strong style="font-size: 14px; color: #0f172a;">${exp.role || 'Role'}</strong>
                        <span style="font-size: 11px; color: #94a3b8;">${exp.duration || ''}</span>
                    </div>
                    <div style="font-size: 12px; color: #6366f1; font-weight: 600; margin-bottom: 6px;">${exp.company || 'Company Name'}</div>
                    <p style="font-size: 12px; line-height: 1.5; color: #475569; margin: 0;">${exp.description || ''}</p>
                </div>
            `).join('')}
        </section>
    `;
};

const renderEducationList = () => {
    if (!state.education || state.education.length === 0) return '';
    return `
        <section style="margin-bottom: 25px;">
            <h3 style="font-family: 'Plus Jakarta Sans'; font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; color: #0f172a; border-bottom: 1px solid #f1f5f9; padding-bottom: 5px; margin-bottom: 12px;">Education</h3>
            ${state.education.map(edu => `
                <div style="margin-bottom: 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: baseline;">
                        <strong style="font-size: 13px; color: #0f172a;">${edu.degree || 'Degree'}</strong>
                        <span style="font-size: 11px; color: #94a3b8;">${edu.year || ''}</span>
                    </div>
                    <div style="font-size: 12px; color: #64748b;">${edu.school || 'School'}</div>
                </div>
            `).join('')}
        </section>
    `;
};

const renderSkillsGrid = () => {
    if (state.skills.hard.length === 0 && state.skills.soft.length === 0) return '';
    return `
        <section>
            <h3 style="font-family: 'Plus Jakarta Sans'; font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; color: #0f172a; border-bottom: 1px solid #f1f5f9; padding-bottom: 5px; margin-bottom: 12px;">Expertise</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div>
                    <h4 style="font-size: 11px; text-transform: uppercase; color: #94a3b8; margin-bottom: 8px;">Technical</h4>
                    <p style="font-size: 12px; color: #475569; line-height: 1.6;">${state.skills.hard.join(', ') || 'N/A'}</p>
                </div>
                <div>
                    <h4 style="font-size: 11px; text-transform: uppercase; color: #94a3b8; margin-bottom: 8px;">Soft Skills</h4>
                    <p style="font-size: 12px; color: #475569; line-height: 1.6;">${state.skills.soft.join(', ') || 'N/A'}</p>
                </div>
            </div>
        </section>
    `;
};

document.addEventListener('DOMContentLoaded', init);
