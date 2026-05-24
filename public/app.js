// ================= DATA =================
const questionnaire = [
    { 
        id: 'step_info', title: 'Informations', 
        fields: [
            { id: 'c_name', label: 'Nom RP', type: 'text' },
            { id: 'c_age', label: 'Âge RP', type: 'number' },
            { id: 'c_url', label: 'URL Photo Skin (Optionnel)', type: 'text' }
        ] 
    },
    {
        id: 'step_pres', title: 'Présentation',
        questions: [
            { q: "Merci de vous présenter rapidement : nom, âge RP et parcours.", expected: "Évaluer la cohérence du personnage et l'élocution." },
            { q: "Pourquoi souhaitez-vous rejoindre le SASP ?", expected: "Le candidat doit démontrer une réelle motivation pour le rôle." },
            { q: "Que représente le rôle d’un officier pour vous ?", expected: "Service public, protection, impartialité." },
            { q: "Avez-vous déjà eu une expérience dans les forces de l'ordre ?", expected: "Vérifier le passif RP du joueur." },
            { q: "Que signifie pour vous le respect de la hiérarchie ?", expected: "Obéissance aux ordres, chaîne de commandement." },
            { q: "Donnez-nous une qualité et un défaut.", expected: "Honnêteté et recul sur soi-même." }
        ]
    },
    {
        id: 'step_comp', title: 'Comportement',
        questions: [
            { q: "Comment réagissez-vous face à une personne agressive verbalement ?", expected: "Le candidat doit expliquer qu’il garde son calme, reste professionnel, évite la provocation et tente de désamorcer verbalement la situation avant toute escalade." },
            { q: "Comment gérez-vous le stress en intervention ?", expected: "Le candidat doit montrer qu’il sait réfléchir sous pression, respirer, analyser la situation rapidement et communiquer correctement avec ses collègues." },
            { q: "Que faites-vous si un collègue ne respecte pas les procédures ?", expected: "Le candidat doit privilégier le respect de la hiérarchie, rappeler calmement les procédures et remonter le problème si nécessaire." },
            { q: "Comment réagiriez-vous face à une provocation pendant un contrôle ?", expected: "Le candidat doit ignorer les provocations, rester calme et continuer le contrôle de manière professionnelle." },
            { q: "Préférez-vous agir rapidement ou analyser avant d’intervenir ? Pourquoi ?", expected: "Le candidat doit privilégier l’analyse de la situation avant d’agir afin d’éviter les erreurs et limiter les risques." },
            { q: "Que faites-vous si vous commettez une erreur en service ?", expected: "Reconnaître son erreur, prévenir la hiérarchie et corriger la situation de manière professionnelle." },
            { q: "Comment réagissez-vous sous pression lors d’une situation tendue ?", expected: "Le candidat doit montrer qu’il garde son sang-froid et reste concentré sur les priorités." },
            { q: "Êtes-vous capable de garder votre calme face à plusieurs individus ?", expected: "Oui, en gardant une communication claire, en demandant du renfort et en sécurisant la situation." },
            { q: "Que représente le professionnalisme pour vous ?", expected: "Respect, discipline, sérieux, neutralité et respect des procédures." },
            { q: "Comment réagiriez-vous si un supérieur vous donne un ordre discutable ?", expected: "Le candidat doit montrer qu’il respecte la hiérarchie tout en restant capable de signaler calmement un problème si l’ordre est réellement dangereux ou illégal." }
        ]
    },
    {
        id: 'step_us', title: 'Culture US',
        questions: [
            { q: "Quelle est la capitale des États-Unis ?", expected: "Washington D.C." },
            { q: "Qui est le président des États-Unis actuellement ?", expected: "Le président actuel des États-Unis." },
            { q: "Quel est le rôle d’un gouverneur aux USA ?", expected: "Diriger un État américain et appliquer les lois au niveau de l’État." },
            { q: "Quelle est la différence entre le Sheriff Department et le SASP ?", expected: "Le Sheriff opère principalement dans les comtés tandis que le SASP agit au niveau de l’État." },
            { q: "À quoi sert le 911 ?", expected: "Le 911 est le numéro d’urgence utilisé pour contacter la police, les pompiers ou les secours." },
            { q: "Que représente la Constitution américaine ?", expected: "Le texte fondamental définissant les droits des citoyens et le fonctionnement du gouvernement américain." },
            { q: "Pouvez-vous citer un amendement connu de la Constitution ?", expected: "Exemple : le 1er amendement (liberté d’expression) ou le 2e amendement (port d’armes)." },
            { q: "Quelle est la monnaie officielle des États-Unis ?", expected: "Le dollar américain." },
            { q: "Quel est le rôle de la Cour Suprême américaine ?", expected: "Vérifier que les lois respectent la Constitution américaine." },
            { q: "Quelle est la différence entre un État et une ville aux USA ?", expected: "Un État possède son propre gouvernement tandis qu’une ville dépend de l’État dans lequel elle se situe." }
        ]
    },
    {
        id: 'step_sasp', title: 'SASP',
        questions: [
            { q: "Quel est le rôle principal du SASP ?", expected: "Assurer la sécurité publique, faire respecter la loi et intervenir sur l’ensemble de l’État." },
            { q: "Pourquoi la radio est-elle essentielle en intervention ?", expected: "Pour communiquer avec les unités, transmettre les informations et coordonner les interventions." },
            { q: "À quoi sert un rapport d’intervention ?", expected: "Documenter les faits, garder une trace des événements et assurer le suivi administratif/judiciaire." },
            { q: "Qu’est-ce qu’un trafic stop ?", expected: "Un contrôle routier effectué sur un véhicule suspect ou pour une infraction." },
            { q: "Quelle est la priorité lors d’une poursuite ?", expected: "La sécurité des civils, des unités et le contrôle de la situation avant l’interpellation." },
            { q: "Quand un officier peut-il utiliser la force ?", expected: "Uniquement lorsque cela est nécessaire, proportionnel et justifié par la situation." },
            { q: "Que faites-vous avant de sortir votre arme ?", expected: "Évaluer la menace, analyser les risques et privilégier les alternatives si possible." },
            { q: "Pourquoi les procédures sont-elles importantes ?", expected: "Elles garantissent la sécurité, le professionnalisme et la cohérence des interventions." },
            { q: "Comment sécuriser une scène de crime ?", expected: "Établir un périmètre, sécuriser les civils et préserver les preuves." },
            { q: "Quel comportement doit avoir un officier en service ?", expected: "Professionnel, calme, respectueux, discipliné et exemplaire." }
        ]
    },
    {
        id: 'step_sit', title: 'Mise en situation',
        questions: [
            { q: "Un véhicule refuse de s’arrêter après un contrôle, que faites-vous ?", expected: "Annoncer le refus d'obtempérer en radio, donner position et direction, ne pas se mettre en danger inutilement." },
            { q: "Vous arrivez sur une scène avec plusieurs individus armés, quelle est votre priorité ?", expected: "Se mettre à couvert immédiatement, demander du renfort lourd (SWAT/SRU), sécuriser un périmètre." },
            { q: "Votre collègue est blessé en intervention, que faites-vous ?", expected: "Neutraliser la menace d'abord, puis appliquer les premiers soins (TCCC) et appeler les EMS." }
        ]
    }
];

// ================= APP LOGIC =================
const app = {
    state: {
        sessions: [
            { id: 1, name: "Session #41 - Alpha", date: "2026-05-10", recruiter: "Lt. Cmdr", status: "active", candidates: [] }
        ],
        currentSessionId: null,
        evalStepIndex: 0,
        currentCandidateData: {}
    },

    async init() {
        document.getElementById('ns-date').valueAsDate = new Date();
        
        try {
            // Demande au serveur si on est connecté
            const res = await fetch('/api/user');
            
            if (res.ok) {
                const data = await res.json();
                if (data.authenticated) {
                    // Mettre à jour le profil avec les infos Discord
                    document.querySelector('.user-profile').innerHTML = `
                        <div style="text-align: right;">
                            <div style="font-weight: 500; font-size: 13px; color: #fff;">${data.user.username}</div>
                            <div class="text-muted" style="font-size: 11px;">Officier SASP</div>
                        </div>
                        <img class="avatar" src="${data.user.avatar}" alt="Avatar">
                    `;
                    
                    // Cacher le login et afficher l'app
                    document.getElementById('login-view').classList.add('hidden');
                    document.getElementById('main-view').classList.remove('hidden');
                    this.updateDashboard();
                }
            }
        } catch (err) {
            console.error("Non authentifié ou erreur de serveur.");
        }
    },

    login() {
        document.getElementById('login-view').classList.add('hidden');
        document.getElementById('main-view').classList.remove('hidden');
        window.location.href = '/auth/discord';
    },

    navigate(page) {
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        const navLinks = { 'dashboard': 0, 'sessions': 1, 'candidates': 2 };
        if (navLinks[page] !== undefined) {
            document.querySelectorAll('.nav-item')[navLinks[page]].classList.add('active');
        }

        document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
        
        if (page === 'dashboard') {
            this.updateDashboard();
            document.getElementById('page-dashboard').classList.add('active');
        } else if (page === 'sessions') {
            this.renderSessions();
            document.getElementById('page-sessions').classList.add('active');
        } else if (page === 'session-detail') {
            this.renderSessionDetail();
            document.getElementById('page-session-detail').classList.add('active');
        } else if (page === 'evaluation') {
            document.getElementById('page-evaluation').classList.add('active');
        } else if (page === 'result') {
            document.getElementById('page-result').classList.add('active');
        }
    },

    openNewSessionModal() { document.getElementById('modal-new-session').classList.add('active'); },
    
    closeModals() { 
        document.getElementById('modal-new-session').classList.remove('active'); 
        document.getElementById('modal-close-session').classList.remove('active'); 
    },

    createSession() {
        const name = document.getElementById('ns-name').value;
        const date = document.getElementById('ns-date').value;
        if (!name) return alert("Le nom de la session est requis.");
        
        this.state.sessions.push({
            id: Date.now(),
            name: name,
            date: date,
            recruiter: "Lt. Cmdr",
            status: "active",
            candidates: []
        });
        
        document.getElementById('ns-name').value = '';
        this.closeModals();
        this.navigate('sessions');
    },

    updateDashboard() {
        const totalCands = this.state.sessions.reduce((acc, s) => acc + s.candidates.length, 0);
        const acceptedCands = this.state.sessions.reduce((acc, s) => acc + s.candidates.filter(c => c.status === 'Accepté').length, 0);
        
        document.getElementById('dash-total').innerText = totalCands;
        document.getElementById('dash-rate').innerText = totalCands ? Math.round((acceptedCands / totalCands) * 100) + '%' : '0%';
        document.getElementById('dash-sessions').innerText = this.state.sessions.length;

        const allCands = [];
        this.state.sessions.forEach(s => {
            s.candidates.forEach(c => allCands.push({...c, sessionName: s.name}))
        });
        
        const tbody = document.getElementById('dash-activity-tbody');
        tbody.innerHTML = allCands.reverse().slice(0, 5).map(c => `
            <tr onclick="app.viewCandidateResult(${c.id})">
                <td style="font-weight: 500; color: #fff;">${c.name}</td>
                <td class="text-muted">${c.sessionName}</td>
                <td>${this.getBadgeHTML(c.status)}</td>
                <td class="text-muted">Récent</td>
            </tr>
        `).join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center;">Aucune activité récente</td></tr>`;
    },

    renderSessions() {
        const tbody = document.getElementById('sessions-tbody');
        tbody.innerHTML = '';
        
        this.state.sessions.forEach(session => {
            const acc = session.candidates.filter(c => c.status === 'Accepté').length;
            const ref = session.candidates.filter(c => c.status === 'Refusé' || c.status === 'Supervision').length;
            
            const statusBadge = session.status === 'closed' 
                ? `<span class="badge" style="background: rgba(255,255,255,0.05); color: #94a3b8; border: 1px solid rgba(255,255,255,0.1);">Clôturée</span>`
                : `<span class="badge" style="background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3);">En cours</span>`;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight: 500; color: #fff;">
                    <div class="flex items-center gap-2">${session.name} ${statusBadge}</div>
                </td>
                <td class="text-muted">${session.date}</td>
                <td>${acc}</td>
                <td>${ref}</td>
                <td>${session.recruiter}</td>
            `;
            tr.onclick = () => {
                this.state.currentSessionId = session.id;
                this.navigate('session-detail');
            };
            tbody.appendChild(tr);
        });
    },

    renderSessionDetail() {
        const session = this.state.sessions.find(s => s.id === this.state.currentSessionId);
        if (!session) return;
        
        document.getElementById('sd-title').innerText = session.name;
        
        const statusBadge = document.getElementById('sd-status-badge');
        const actionsDiv = document.getElementById('sd-actions');

        if (session.status === 'closed') {
            statusBadge.innerHTML = `<span class="badge" style="background: rgba(255,255,255,0.05); color: #94a3b8; border: 1px solid rgba(255,255,255,0.1);">Session Clôturée</span>`;
            actionsDiv.innerHTML = ``; 
        } else {
            statusBadge.innerHTML = `<span class="badge" style="background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3);">En cours</span>`;
            actionsDiv.innerHTML = `
                <button class="btn btn-secondary" style="color: #f87171; border-color: rgba(239, 68, 68, 0.3); background: rgba(239, 68, 68, 0.05);" onclick="app.closeActiveSession()">Clôturer la session</button>
                <button class="btn btn-primary" onclick="app.startEvaluation()">Ajouter un Candidat</button>
            `;
        }

        const tbody = document.getElementById('sd-candidates-tbody');
        tbody.innerHTML = session.candidates.map(c => `
            <tr onclick="app.viewCandidateResult(${c.id})">
                <td style="font-weight:500; color: #fff;">${c.name}</td>
                <td>${c.score} / ${c.maxScore}</td>
                <td>${this.getBadgeHTML(c.status)}</td>
                <td class="text-muted text-sm" style="color: var(--accent-primary);">Voir détails →</td>
            </tr>
        `).join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center; padding: 48px 0;">Aucun candidat dans cette session.</td></tr>`;
    },

    closeActiveSession() {
        const session = this.state.sessions.find(s => s.id === this.state.currentSessionId);
        if (!session) return;
        
        session.status = 'closed';
        
        const accepted = session.candidates.filter(c => c.status === 'Accepté').length;
        const refused = session.candidates.filter(c => c.status === 'Refusé' || c.status === 'Supervision').length;
        
        document.getElementById('cs-session-name').innerText = session.name;
        document.getElementById('cs-accepted').innerText = accepted;
        document.getElementById('cs-refused').innerText = refused;
        
        this.renderSessionDetail();
        document.getElementById('modal-close-session').classList.add('active');
    },

    getBadgeHTML(status) {
        const cls = status === 'Accepté' ? 'accepted' : status === 'Refusé' ? 'refused' : 'supervision';
        return `<span class="badge ${cls}">${status}</span>`;
    },

    startEvaluation() {
        this.state.evalStepIndex = 0;
        this.state.currentCandidateData = { answers: {} };
        this.navigate('evaluation');
        this.renderEvalStep();
    },

    renderEvalStep() {
        const step = questionnaire[this.state.evalStepIndex];
        
        const sidebar = document.getElementById('eval-sidebar');
        sidebar.innerHTML = questionnaire.map((q, idx) => `
            <div class="eval-step-nav ${idx === this.state.evalStepIndex ? 'active' : ''}">
                ${idx + 1}. ${q.title}
            </div>
        `).join('');

        const content = document.getElementById('eval-content');
        let html = ``;

        if (step.id === 'step_info') {
            html = step.fields.map(f => `
                <div class="question-block">
                    <label class="form-label mb-2" style="display:block;">${f.label}</label>
                    <input type="${f.type}" id="${f.id}" class="form-input" style="width: 100%;" autocomplete="off">
                </div>
            `).join('');
        } else {
            html = step.questions.map((qObj, qIndex) => `
                <div class="question-block">
                    <div class="q-title">${qObj.q}</div>
                    
                    <div class="expected-hint">
                        <span class="expected-hint-label">Critère d'évaluation</span>
                        ${qObj.expected}
                    </div>

                    <textarea class="q-textarea" placeholder="Notez la réponse du candidat ici..." id="ans_${this.state.evalStepIndex}_${qIndex}"></textarea>
                    <div class="flex gap-4 mt-4 items-center">
                        <input type="number" class="form-input" style="width: 100px; text-align: center;" placeholder="Note /5" id="score_${this.state.evalStepIndex}_${qIndex}" min="0" max="5">
                        <input type="text" class="form-input" style="flex:1" placeholder="Commentaire recruteur (optionnel)" id="com_${this.state.evalStepIndex}_${qIndex}">
                    </div>
                </div>
            `).join('');
        }

        content.innerHTML = html;

        const btn = document.getElementById('eval-next-btn');
        if (this.state.evalStepIndex === questionnaire.length - 1) {
            btn.innerText = "Terminer & Calculer";
            btn.className = "btn btn-primary";
        } else {
            btn.innerText = "Étape Suivante →";
            btn.className = "btn btn-secondary";
        }
    },

    saveCurrentStepData() {
        const step = questionnaire[this.state.evalStepIndex];
        if (step.id === 'step_info') {
            this.state.currentCandidateData.name = document.getElementById('c_name').value || 'Inconnu';
            this.state.currentCandidateData.age = document.getElementById('c_age').value || '?';
        } else {
            step.questions.forEach((qObj, qIndex) => {
                this.state.currentCandidateData.answers[`${this.state.evalStepIndex}_${qIndex}`] = {
                    question: qObj.q,
                    text: document.getElementById(`ans_${this.state.evalStepIndex}_${qIndex}`).value,
                    score: parseInt(document.getElementById(`score_${this.state.evalStepIndex}_${qIndex}`).value) || 0,
                    comment: document.getElementById(`com_${this.state.evalStepIndex}_${qIndex}`).value
                };
            });
        }
    },

    nextEvalStep() {
        this.saveCurrentStepData();
        
        if (this.state.evalStepIndex < questionnaire.length - 1) {
            this.state.evalStepIndex++;
            this.renderEvalStep();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            this.finishEvaluation();
        }
    },

    finishEvaluation() {
        const cand = this.state.currentCandidateData;
        let totalScore = 0;
        let maxPossible = 0;
        
        Object.values(cand.answers).forEach(ans => {
            totalScore += ans.score;
            maxPossible += 5;
        });

        cand.id = Date.now();
        cand.score = totalScore;
        cand.maxScore = maxPossible;
        
        const percentage = (totalScore / maxPossible) * 100;
        if (percentage >= 75) cand.status = "Accepté";
        else if (percentage >= 50) cand.status = "Supervision";
        else cand.status = "Refusé";

        const session = this.state.sessions.find(s => s.id === this.state.currentSessionId);
        session.candidates.push(cand);

        this.viewCandidateResult(cand.id);
    },

    viewCandidateResult(candidateId) {
        let cand = null;
        this.state.sessions.forEach(s => {
            const found = s.candidates.find(c => c.id === candidateId);
            if (found) cand = found;
        });
        
        if (!cand) return;

        document.getElementById('result-score-val').innerText = `${cand.score} / ${cand.maxScore}`;
        document.getElementById('result-badge').innerHTML = this.getBadgeHTML(cand.status);
        
        const hero = document.getElementById('result-hero');
        hero.style.borderColor = cand.status === 'Accepté' ? 'rgba(16, 185, 129, 0.3)' : (cand.status === 'Refusé' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(245, 158, 11, 0.3)');
        hero.style.background = cand.status === 'Accepté' ? 'rgba(16, 185, 129, 0.05)' : (cand.status === 'Refusé' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(245, 158, 11, 0.05)');

        let detailsHTML = `<h3 class="mb-4" style="color: #fff; font-size: 18px;">${cand.name} <span class="text-muted" style="font-weight: 400; font-size: 14px;">(Âge RP: ${cand.age})</span></h3>`;
        detailsHTML += `<div style="margin-top: 24px; display: flex; flex-direction: column; gap: 24px;">`;
        
        Object.values(cand.answers).forEach(ans => {
            detailsHTML += `
                <div style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 24px;">
                    <div class="text-muted text-sm mb-2" style="font-weight: 500;">${ans.question}</div>
                    <div style="margin-bottom: 12px; color: #fff; font-size: 14px; line-height: 1.6;">"${ans.text || 'Pas de réponse'}"</div>
                    <div class="flex gap-4 items-center">
                        <span class="badge" style="background: rgba(59, 130, 246, 0.1); color: var(--accent-primary); border-color: rgba(59, 130, 246, 0.2);">Note: ${ans.score}/5</span>
                        ${ans.comment ? `<span class="text-muted text-sm" style="font-style: italic;">Recruteur: ${ans.comment}</span>` : ''}
                    </div>
                </div>
            `;
        });
        detailsHTML += `</div>`;

        document.getElementById('result-details').innerHTML = detailsHTML;
        window.scrollTo(0,0);
        this.navigate('result');
    }
};

window.onload = () => app.init();