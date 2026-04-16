/**
 * mokémoké — main.js
 * ====================
 * Centralisation de tous les scripts présents sur les pages.
 *
 * Architecture :
 *  - Utilitaires partagés  : disponibles sur toutes les pages
 *  - Module Landing Page   : simulateur de crédit public (auto-activé si #amountRange présent)
 *  - Module App Dashboard  : login, navigation SPA, rendu des vues (auto-activé si #login-page présent)
 *
 * Chaque module vérifie l'existence de ses éléments DOM avant de s'initialiser,
 * ce qui permet de charger un seul fichier sur toutes les pages sans conflit.
 */

/* ════════════════════════════════════════════════════════════════════════════
   UTILITAIRES PARTAGÉS
   ════════════════════════════════════════════════════════════════════════════ */

/**
 * Affiche le loader global pendant 800 ms puis exécute le callback.
 * Si aucun loader n'est trouvé dans la page, le callback est exécuté directement.
 */
function showLoading(callback) {
    const loader = document.getElementById('loader');
    if (!loader) {
        if (callback) callback();
        return;
    }
    loader.style.display = 'flex';
    setTimeout(() => {
        loader.style.display = 'none';
        if (callback) callback();
    }, 800);
}


/* ════════════════════════════════════════════════════════════════════════════
   MODULE : LANDING PAGE — SIMULATEUR DE CRÉDIT PUBLIC
   Utilisé sur : mokemoke_newsite-04.html
   ════════════════════════════════════════════════════════════════════════════ */

// État du simulateur landing
let _landingDuration = 6;
const _TAEG_LANDING    = 0.13;
const _FEE_RATE_LANDING = 0.05;

/**
 * Recalcule et met à jour les chiffres du simulateur de la landing page.
 * Appelée sur chaque modification du slider.
 */
function calculate() {
    const amountRange = document.getElementById('amountRange');
    if (!amountRange) return;

    const amount  = parseFloat(amountRange.value);
    const fees    = amount * _FEE_RATE_LANDING;
    const totalInterest = amount * _TAEG_LANDING * (_landingDuration / 12);
    const totalToPay    = amount + totalInterest + fees;
    const monthly       = totalToPay / _landingDuration;

    document.getElementById('amountDisplay').innerText  = amount.toLocaleString()     + ' $';
    document.getElementById('monthlyResult').innerText  = monthly.toFixed(2)          + ' $';
    document.getElementById('feesResult').innerText     = fees.toFixed(2)             + ' $';
    document.getElementById('totalResult').innerText    = totalToPay.toFixed(2)       + ' $';
}

/**
 * Sélectionne la durée de remboursement dans le simulateur landing.
 * @param {number} m   - Nombre de mois
 * @param {Element} btn - Bouton cliqué (pour le style actif)
 */
function setMonths(m, btn) {
    _landingDuration = m;
    document.querySelectorAll('.dur-btn').forEach(b => {
        b.classList.remove('bg-primary', 'text-white', 'border-primary');
        b.classList.add('border-gray-100');
    });
    btn.classList.add('bg-primary', 'text-white', 'border-primary');
    calculate();
}


/* ════════════════════════════════════════════════════════════════════════════
   MODULE : APP DASHBOARD — LOGIN & NAVIGATION SPA
   Utilisé sur : Login_AppMokemoke_V1.html, Design_BO.html
   ════════════════════════════════════════════════════════════════════════════ */

let currentUserRole = '';

// ─── Authentification ────────────────────────────────────────────────────────

/**
 * Met en évidence le bouton de rôle sélectionné.
 * @param {string} role - 'moke' | 'partenaire' | 'banque'
 */
function selectRole(role) {
    currentUserRole = role;
    const roleSelect = document.getElementById('role-select');
    if (roleSelect) roleSelect.value = role;
    document.querySelectorAll('.role-btn').forEach(btn =>
        btn.classList.remove('border-moke', 'bg-indigo-50')
    );
    const activeBtn = document.getElementById(`btn-${role}`);
    if (activeBtn) activeBtn.classList.add('border-moke', 'bg-indigo-50');
}

/**
 * Gère la soumission du formulaire de connexion.
 * @param {Event} e
 */
function doLogin(e) {
    e.preventDefault();
    const role = document.getElementById('role-select').value;
    currentUserRole = role;

    showLoading(() => {
        // Redirige vers le back office principal après connexion
        window.location.href = 'backoffice.html';
    });
}

/**
 * Déconnecte l'utilisateur en rechargant la page.
 */
function logout() {
    location.reload();
}

// ─── Navigation SPA ──────────────────────────────────────────────────────────

/**
 * Navigue vers une vue et met à jour le contenu principal.
 * @param {string} view - Identifiant de la vue
 */
function navigate(view) {
    showLoading(() => {
        const container = document.getElementById('page-container');
        const title     = document.getElementById('current-view-title');

        document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
        const activeLink = document.getElementById(`nav-${view}`);
        if (activeLink) activeLink.classList.add('active');

        if (container) container.innerHTML = getPageView(view);
        if (title) title.innerText = view.replace(/-/g, ' ');

        if (view === 'nouveau-dossier') initFinancingLogic();
    });
}

/**
 * Retourne le HTML d'une vue selon son identifiant.
 * @param {string} view
 * @returns {string} HTML de la vue
 */
function getPageView(view) {
    switch (view) {
        case 'dashboard':            return renderDashboard();
        case 'nouveau-dossier':      return renderNouveauDossier();
        case 'creer-partenaire-fin': return renderFormPartnerFin();
        case 'creer-partenaire-ent': return renderFormPartnerEnt();
        case 'creer-agent':          return renderFormAgent();
        case 'liste-partenaire-fin': return renderTable('finance');
        case 'liste-partenaire-ent': return renderTable('entreprise');
        case 'liste-agent':          return renderTable('agent');
        case 'liste-dossier':        return renderTable('dossier');
        case 'editer-mandat':        return renderMandatEditor();
        case 'parametres':           return renderSettings();
        default:
            return `<div class="p-20 text-center italic text-slate-400">Page en cours de développement...</div>`;
    }
}

// ─── Menu Sidebar ─────────────────────────────────────────────────────────────

/**
 * Génère le menu latéral en fonction du rôle connecté.
 */
function renderMenu() {
    const menu = document.getElementById('menu-items');
    if (!menu) return;

    const menuConfig = {
        moke: [
            { id: 'dashboard',            icon: 'fa-chart-pie',      label: 'Dashboard Admin' },
            { id: 'creer-partenaire-fin', icon: 'fa-university',     label: 'Créer Partenaire Fin' },
            { id: 'creer-partenaire-ent', icon: 'fa-building',       label: 'Créer Partenaire Ent' },
            { id: 'creer-agent',          icon: 'fa-user-plus',      label: 'Créer Agent' },
            { id: 'liste-partenaire-fin', icon: 'fa-list-check',     label: 'Liste Partenaires Fin' },
            { id: 'liste-partenaire-ent', icon: 'fa-list-ul',        label: 'Liste Partenaires Ent' },
            { id: 'liste-agent',          icon: 'fa-users-gear',     label: 'Liste Agents' },
            { id: 'nouveau-dossier',      icon: 'fa-file-medical',   label: 'Nouveau Dossier' },
            { id: 'parametres',           icon: 'fa-cog',            label: 'Paramètres' }
        ],
        partenaire: [
            { id: 'dashboard',       icon: 'fa-chart-line',       label: 'Dashboard Business' },
            { id: 'creer-agent',     icon: 'fa-user-plus',        label: 'Créer Agent' },
            { id: 'liste-agent',     icon: 'fa-users',            label: 'Liste Agents' },
            { id: 'nouveau-dossier', icon: 'fa-file-circle-plus', label: 'Nouveau Dossier' },
            { id: 'liste-dossier',   icon: 'fa-folder-tree',      label: 'Liste Dossiers' },
            { id: 'editer-mandat',   icon: 'fa-file-signature',   label: 'Editer Mandat' },
            { id: 'parametres',      icon: 'fa-cog',              label: 'Paramètres' }
        ],
        banque: [
            { id: 'dashboard',   icon: 'fa-university',  label: 'Dashboard Banque' },
            { id: 'liste-dossier', icon: 'fa-folder-open', label: 'Liste Dossiers' },
            { id: 'creer-agent', icon: 'fa-user-shield', label: 'Créer Agent' },
            { id: 'liste-agent', icon: 'fa-users-gear',  label: 'Liste Agents' },
            { id: 'parametres',  icon: 'fa-cog',         label: 'Paramètres' }
        ]
    };

    menu.innerHTML = menuConfig[currentUserRole].map(item => `
        <div id="nav-${item.id}" onclick="navigate('${item.id}')" class="sidebar-link">
            <i class="fas ${item.icon} w-6 text-center mr-3"></i>
            <span class="text-xs uppercase tracking-tighter">${item.label}</span>
        </div>`
    ).join('');
}

// ─── Rendu des vues (Dashboard) ───────────────────────────────────────────────

function renderDashboard() {
    let kpi = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div class="bg-white p-6 rounded-2xl shadow-sm border-b-4 border-slate-300">
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Nombre de dossier</p>
                <p class="text-2xl font-bold">1,284</p>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border-b-4 border-green-500">
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Dossier accepté</p>
                <p class="text-2xl font-bold text-green-600">856</p>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border-b-4 border-orange-400">
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Dossier en attente</p>
                <p class="text-2xl font-bold text-orange-400">312</p>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border-b-4 border-red-500">
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Dossier refusé</p>
                <p class="text-2xl font-bold text-red-600">116</p>
            </div>
        </div>`;

    if (currentUserRole === 'moke' || currentUserRole === 'partenaire') {
        kpi += `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div class="bg-moke text-white p-8 rounded-3xl shadow-lg flex justify-between items-center">
                <div>
                    <p class="text-xs opacity-70 uppercase tracking-widest mb-2 font-bold">Chiffre d'affaire total crédit</p>
                    <p class="text-4xl font-bold tracking-tighter">452,000,000 <span class="text-sm font-normal">CFA</span></p>
                </div>
                <i class="fas fa-sack-dollar text-5xl opacity-20"></i>
            </div>
            ${currentUserRole === 'moke' ? `
            <div class="bg-white p-8 rounded-3xl border border-indigo-100 flex justify-between items-center shadow-sm">
                <div>
                    <p class="text-xs text-indigo-400 uppercase tracking-widest mb-2 font-bold">Commissions MokéMoké</p>
                    <p class="text-4xl font-bold text-moke tracking-tighter">67,800,000 <span class="text-sm font-normal">CFA</span></p>
                </div>
                <i class="fas fa-percent text-5xl text-indigo-100"></i>
            </div>` : `
            <div class="bg-white p-8 rounded-3xl border flex flex-col justify-center">
                <p class="text-xs text-slate-400 uppercase font-bold mb-4">Derniers dossiers acceptés</p>
                <div class="space-y-3">
                    <div class="flex justify-between text-xs font-bold border-b pb-1"><span>Jean Dupont</span> <span class="text-moke">1,200,000 CFA</span></div>
                    <div class="flex justify-between text-xs font-bold border-b pb-1"><span>Marie Kone</span> <span class="text-moke">450,000 CFA</span></div>
                </div>
            </div>`}
        </div>`;
    }

    return kpi + `
        <div class="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <div class="p-5 border-b font-bold text-xs uppercase tracking-widest text-slate-500">Activités récentes & Classements</div>
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b text-[10px] uppercase font-black text-slate-400">
                        <tr><th class="p-4">Partenaire / Banque</th><th class="p-4">Dossiers</th><th class="p-4">Volume</th><th class="p-4">Status</th></tr>
                    </thead>
                    <tbody class="text-xs font-bold divide-y divide-slate-100">
                        <tr><td class="p-4">AssurSwap</td><td class="p-4">124</td><td class="p-4">45,000,000 CFA</td><td class="p-4 text-green-500"><i class="fas fa-check-circle mr-1"></i>Actif</td></tr>
                        <tr><td class="p-4">BGFI Bank</td><td class="p-4">89</td><td class="p-4">32,400,000 CFA</td><td class="p-4 text-blue-500"><i class="fas fa-check-circle mr-1"></i>Actif</td></tr>
                    </tbody>
                </table>
            </div>
        </div>`;
}

// ─── Rendu des vues (Formulaires) ─────────────────────────────────────────────

function renderNouveauDossier() {
    return `
    <div class="max-w-5xl mx-auto space-y-8 pb-20">
        <div class="bg-white p-8 rounded-3xl shadow-sm border-l-8 border-moke relative overflow-hidden">
            <div class="absolute top-0 right-0 p-4 opacity-5 text-moke"><i class="fas fa-store fa-5x"></i></div>
            <h4 class="font-bold text-moke mb-6 text-xs uppercase italic tracking-widest border-b pb-2">1. Identification du commerçant</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Nom / Enseigne</label><input type="text" placeholder="Ex: Samsung Store"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Contact (Vendeur)</label><input type="text"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Ville / Quartier</label><input type="text"></div>
                <div class="md:col-span-2"><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Adresse Physique</label><input type="text"></div>
                <div class="md:col-span-2"><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">RIB du Commerçant</label>
                    <div class="grid grid-cols-4 gap-2">
                        <input type="text" placeholder="Banque" maxlength="5">
                        <input type="text" placeholder="Guichet" maxlength="5">
                        <input type="text" placeholder="Compte" maxlength="11">
                        <input type="text" placeholder="Clé" maxlength="2">
                    </div>
                </div>
            </div>
        </div>

        <div class="bg-white p-8 rounded-3xl shadow-sm border-l-8 border-slate-300">
            <h4 class="font-bold text-slate-500 mb-6 text-xs uppercase italic tracking-widest border-b pb-2">2. KYC Client (Connaissance Client)</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="md:col-span-2"><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Nom & Prénom</label><input type="text"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Date & Lieu de naissance</label><input type="text"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Nature Pièce</label>
                    <div class="flex gap-4 p-2 bg-slate-50 rounded-lg">
                        <label class="text-[10px] flex items-center gap-1 font-bold"><input type="checkbox"> CNI</label>
                        <label class="text-[10px] flex items-center gap-1 font-bold"><input type="checkbox"> PASSEPORT</label>
                        <label class="text-[10px] flex items-center gap-1 font-bold"><input type="checkbox"> SÉJOUR</label>
                    </div>
                </div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">N° de la Pièce</label><input type="text"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Expire le</label><input type="date"></div>
                <div class="md:col-span-2"><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Adresse Résidentielle</label><input type="text"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Employeur</label><input type="text"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Profession</label><input type="text"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Revenu Mensuel Net</label><input type="number"></div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Ancienneté</label><input type="text"></div>
            </div>
        </div>

        <div class="bg-white p-8 rounded-3xl shadow-sm border-l-8 border-indigo-400">
            <h4 class="font-bold text-indigo-500 mb-6 text-xs uppercase italic tracking-widest border-b pb-2">3. Coordonnées Bancaires Client</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Banque / EMF</label>
                    <select><option>BGFI Bank</option><option>Equity BDCD</option><option>FirstBank</option><option>Rawbank</option><option>Ecobank</option></select>
                </div>
                <div><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Agence</label><input type="text"></div>
                <div class="md:col-span-2"><label class="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Numéro de Compte (RIB)</label>
                    <div class="grid grid-cols-4 gap-2">
                        <input type="text" placeholder="Banque" maxlength="5">
                        <input type="text" placeholder="Guichet" maxlength="5">
                        <input type="text" placeholder="Compte" maxlength="11">
                        <input type="text" placeholder="Clé" maxlength="2">
                    </div>
                </div>
            </div>
        </div>

        <div class="bg-indigo-50 p-8 rounded-3xl shadow-inner border-2 border-indigo-100">
            <h4 class="font-bold text-moke mb-6 text-xs uppercase italic tracking-widest border-b border-indigo-200 pb-2">4. Détails du financement (Simulateur TAEG 13%)</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div class="md:col-span-2"><label class="block text-[10px] font-bold text-indigo-400 mb-1 uppercase tracking-widest">Objet de l'achat</label><input type="text" id="sim-objet" class="bg-white"></div>
                <div><label class="block text-[10px] font-bold text-indigo-400 mb-1 uppercase tracking-widest">Montant Facture Proforma</label><input type="number" id="sim-facture" class="bg-white font-bold text-lg" oninput="updateSimulation()"></div>
                <div><label class="block text-[10px] font-bold text-indigo-400 mb-1 uppercase tracking-widest">Apport Personnel</label><input type="number" id="sim-apport" class="bg-white font-bold text-lg" value="0" oninput="updateSimulation()"></div>
                <div><label class="block text-[10px] font-bold text-indigo-400 mb-1 uppercase tracking-widest">Durée (Mois)</label><select id="sim-duree" onchange="updateSimulation()" class="bg-white font-bold"><option value="6">6 Mois</option><option value="12" selected>12 Mois</option><option value="24">24 Mois</option></select></div>
                <div class="flex items-center gap-4 text-xs font-bold text-moke">
                    <span>Assurance (1%) :</span>
                    <p id="res-assurance" class="font-black">0 CFA</p>
                </div>
                <div class="bg-moke text-white p-4 rounded-2xl flex flex-col items-center col-span-2">
                    <span class="text-[9px] uppercase font-bold opacity-60">Crédit Net à Financer</span>
                    <p id="res-credit-total" class="text-3xl font-black">0 CFA</p>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl overflow-hidden shadow-sm">
                <p class="text-[10px] font-black uppercase text-slate-400 mb-4 tracking-widest">Tableau d'amortissement estimatif</p>
                <div class="overflow-x-auto">
                    <table class="w-full amort-table">
                        <thead class="bg-slate-50"><tr><th>Mois</th><th>Mensualité</th><th>Principal</th><th>Intérêts</th><th>Restant</th></tr></thead>
                        <tbody id="amort-tbody" class="text-[10px] font-medium">
                            <tr><td colspan="5" class="p-8 text-center text-slate-300 italic">Saisissez un montant pour générer le tableau</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="bg-white p-8 rounded-3xl shadow-sm border-2 border-dashed border-slate-300">
            <h4 class="font-bold text-slate-400 mb-6 text-xs uppercase tracking-widest">5. Pièces Jointes (Upload PDF)</h4>
            <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl border"><span>Pièce d'Identité</span><input type="file" class="w-auto text-xs"></div>
                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl border"><span>Facture Proforma</span><input type="file" class="w-auto text-xs"></div>
                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl border"><span>Mandat signé par le client</span><input type="file" class="w-auto text-xs"></div>
                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl border"><span>RIB Client</span><input type="file" class="w-auto text-xs"></div>
            </div>
            <button class="mt-6 bg-red-500 text-white px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest shadow-lg hover:bg-red-600 transition">
                <i class="fas fa-file-pdf mr-2"></i>Télécharger Mandat PDF pour signature
            </button>
        </div>

        <div class="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl">
            <h4 class="font-bold text-moke mb-6 text-xs uppercase italic tracking-widest border-b border-slate-700 pb-2">6. Réservé à l'administration MokéMoké</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Vérifié par</label><input type="text" class="bg-slate-800 border-none text-white"></div>
                <div><label class="block text-[10px] font-bold text-slate-500 mb-1">Date</label><input type="text" value="29 / 03 / 2026" class="bg-slate-800 border-none text-white"></div>
                <div class="md:col-span-2">
                    <label class="block text-[10px] font-bold text-slate-500 mb-2">Statut Dossier</label>
                    <div class="flex gap-6">
                        <label class="flex items-center gap-2 text-xs font-bold"><input type="radio" name="st" checked> COMPLET</label>
                        <label class="flex items-center gap-2 text-xs font-bold"><input type="radio" name="st"> INCOMPLET</label>
                    </div>
                </div>
                <div class="md:col-span-2"><label class="block text-[10px] font-bold text-slate-500 mb-1">Motif si incomplet</label><textarea class="bg-slate-800 border-none text-white"></textarea></div>
            </div>
        </div>

        <button class="w-full bg-moke text-white py-5 rounded-3xl font-bold shadow-2xl hover:scale-[1.01] transition-all uppercase tracking-[0.2em] text-sm">
            Transmettre le dossier à la banque
        </button>
    </div>`;
}

function renderMandatEditor() {
    return `
    <div class="max-w-4xl mx-auto bg-white p-12 rounded shadow-sm border text-[11px] leading-relaxed text-slate-700">
        <h2 class="text-center font-bold text-lg mb-8 uppercase underline">Mandat de Recherche de Financement</h2>
        <p class="mb-4">ENTRE LES SOUSSIGNÉS :</p>
        <div class="space-y-4">
            <p><span class="font-bold uppercase">Le Mandant (Le Client) :</span> <input type="text" class="border-b border-t-0 border-x-0 rounded-none w-1/2 p-0 focus:ring-0" placeholder="Nom complet..."></p>
            <p><span class="font-bold uppercase">Adresse :</span> <input type="text" class="border-b border-t-0 border-x-0 rounded-none w-3/4 p-0 focus:ring-0"></p>
            <p><span class="font-bold uppercase">Banque :</span> <input type="text" class="border-b border-t-0 border-x-0 rounded-none w-1/4 p-0 focus:ring-0"> <span class="font-bold uppercase ml-4">Compte :</span> <input type="text" class="border-b border-t-0 border-x-0 rounded-none w-1/4 p-0 focus:ring-0"></p>
        </div>
        <div class="mt-8 border-2 border-indigo-50 p-6 bg-indigo-50/20 rounded-xl">
            <h4 class="font-bold text-moke mb-4 uppercase">Objet du Mandat</h4>
            <p class="mb-2">Désignation : <input type="text" class="w-3/4 bg-transparent border-b"></p>
            <p class="mb-2">Facture TTC : <input type="text" class="w-1/4 bg-transparent border-b"> | Financement sollicité : <input type="text" class="w-1/4 bg-transparent border-b"></p>
        </div>
        <div class="mt-10">
            <p class="font-bold uppercase underline mb-2">Article 3 : Décaissement des fonds</p>
            <p>Le Mandant reconnaît et accepte que le déblocage des fonds s'effectuera par virement direct sur le compte du commerçant.</p>
        </div>
        <div class="mt-20 flex justify-between italic">
            <div class="w-48 h-20 border border-dashed flex items-center justify-center">Signature Mandant <br> (Bon pour mandat)</div>
            <div class="w-48 h-20 border border-dashed flex items-center justify-center font-moke text-xl">mokémoké</div>
        </div>
        <button class="mt-10 bg-red-500 text-white px-6 py-2 rounded-lg font-bold uppercase text-[10px] shadow-lg">
            <i class="fas fa-file-pdf mr-2"></i>Télécharger en PDF
        </button>
    </div>`;
}

function renderTable(type) {
    const headersMap = {
        finance:    ['ID', 'Type', 'Nom', 'Pays', 'Ville', 'Contact', 'Actions'],
        entreprise: ['ID', 'Enseigne', 'Secteur', 'Pays', 'Ville', 'Actions'],
        agent:      ['ID', 'Username', 'Rôle', 'Nom', 'Prénom', 'Actions'],
        dossier:    ['Client', 'Objet', 'Montant', 'Banque', 'Statut', 'Action']
    };
    const headers = headersMap[type] || [];

    return `
    <div class="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b font-black text-slate-400 uppercase">
                <tr>${headers.map(h => `<th class="p-4">${h}</th>`).join('')}</tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-bold">
                <tr class="hover:bg-slate-50/50">
                    <td class="p-4">PAR-001</td><td class="p-4">Banque</td>
                    <td class="p-4 text-moke">BGFI Bank</td><td class="p-4 text-slate-400">Gabon</td>
                    <td class="p-4">Libreville</td><td class="p-4">241...</td>
                    <td class="p-4 flex gap-2">
                        <button class="text-blue-500"><i class="fas fa-edit"></i></button>
                        <button class="text-red-400"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>`;
}

function renderFormPartnerFin() {
    return `
    <div class="card max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border">
        <h3 class="font-bold text-moke mb-6 uppercase text-xs tracking-widest border-b pb-2">Création Partenaire Financier</h3>
        <form class="grid grid-cols-2 gap-4">
            <div><label class="text-[10px] font-bold text-slate-400">ID Partenaire</label><input type="text" value="FIN-2026-01" disabled class="bg-slate-50"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Profil</label><input type="text" value="SuperAdmin" disabled class="bg-slate-50"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Nom Enseigne</label><input type="text"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Type</label><select><option>Banque</option><option>Microfinance</option></select></div>
            <button class="col-span-2 bg-moke text-white py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest mt-4">Enregistrer Partenaire</button>
        </form>
    </div>`;
}

function renderFormPartnerEnt() {
    return `
    <div class="card max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border">
        <h3 class="font-bold text-moke mb-6 uppercase text-xs tracking-widest border-b pb-2">Création Partenaire Entreprise</h3>
        <form class="grid grid-cols-2 gap-4">
            <div><label class="text-[10px] font-bold text-slate-400">ID Partenaire</label><input type="text" value="ENT-2026-01" disabled class="bg-slate-50"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Profil</label><input type="text" value="SuperAdmin" disabled class="bg-slate-50"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Nom / Enseigne</label><input type="text" placeholder="Nom officiel de l'entreprise"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Secteur d'activité</label>
                <select><option>Commerce de détail</option><option>Électronique</option><option>Automobile</option><option>Énergie / Solaire</option></select>
            </div>
            <div><label class="text-[10px] font-bold text-slate-400">Pays</label><input type="text" placeholder="Ex: RDC"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Ville</label><input type="text" placeholder="Ex: Kinshasa"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Contact</label><input type="tel" placeholder="+243..."></div>
            <div><label class="text-[10px] font-bold text-slate-400">Email</label><input type="email" placeholder="contact@entreprise.com"></div>
            <button class="col-span-2 bg-moke text-white py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest mt-4">Enregistrer Partenaire</button>
        </form>
    </div>`;
}

function renderFormAgent() {
    return `
    <div class="card max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border">
        <h3 class="font-bold text-moke mb-6 uppercase text-xs tracking-widest border-b pb-2">Créer un Agent</h3>
        <form class="grid grid-cols-2 gap-4">
            <div><label class="text-[10px] font-bold text-slate-400">ID Agent</label><input type="text" value="AGT-2026-01" disabled class="bg-slate-50"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Rôle</label>
                <select><option>Agent Terrain</option><option>Agent Validation</option><option>Superviseur</option></select>
            </div>
            <div><label class="text-[10px] font-bold text-slate-400">Nom</label><input type="text" placeholder="Nom de famille"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Prénom</label><input type="text" placeholder="Prénom"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Username</label><input type="text" placeholder="identifiant unique"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Mot de passe</label><input type="password" placeholder="••••••••"></div>
            <button class="col-span-2 bg-moke text-white py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest mt-4">Créer l'agent</button>
        </form>
    </div>`;
}

function renderSettings() {
    return `
    <div class="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-sm border">
        <h3 class="font-bold text-slate-700 mb-6 uppercase text-xs tracking-widest border-b pb-2">Paramètres de sécurité</h3>
        <div class="space-y-4">
            <div><label class="text-[10px] font-bold text-slate-400">Username</label><input type="text" placeholder="Modifier l'identifiant"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Ancien mot de passe</label><input type="password"></div>
            <div><label class="text-[10px] font-bold text-slate-400">Nouveau mot de passe</label><input type="password"></div>
            <button class="w-full bg-slate-800 text-white py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest mt-4">Sauvegarder</button>
        </div>
    </div>`;
}

// ─── Simulateur App (tableau d'amortissement) ─────────────────────────────────

/**
 * Stub — réservé à une future initialisation du simulateur dans l'app.
 */
function initFinancingLogic() {
    // Initialisation si nécessaire
}

/**
 * Calcule et affiche le tableau d'amortissement dans la vue "Nouveau Dossier".
 * Appelée via oninput/onchange des champs du simulateur interne.
 */
function updateSimulation() {
    const facture = parseFloat(document.getElementById('sim-facture').value) || 0;
    const apport  = parseFloat(document.getElementById('sim-apport').value)  || 0;
    const duree   = parseInt(document.getElementById('sim-duree').value);
    const taeg    = 0.13;

    const assurance   = facture * 0.01;
    const creditTotal = (facture - apport) + assurance;

    document.getElementById('res-assurance').innerText   = Math.round(assurance).toLocaleString()   + ' CFA';
    document.getElementById('res-credit-total').innerText = Math.round(creditTotal).toLocaleString() + ' CFA';

    if (creditTotal > 0) {
        const i     = taeg / 12;
        const mensu = (creditTotal * i) / (1 - Math.pow(1 + i, -duree));
        let html    = '';
        let reste   = creditTotal;

        for (let m = 1; m <= duree; m++) {
            const interetMois    = reste * i;
            const principalMois  = mensu - interetMois;
            reste               -= principalMois;
            if (m === duree) reste = 0;

            html += `<tr>
                <td>${m}</td>
                <td class="font-bold">${Math.round(mensu).toLocaleString()}</td>
                <td>${Math.round(principalMois).toLocaleString()}</td>
                <td class="text-red-400">${Math.round(interetMois).toLocaleString()}</td>
                <td class="text-moke font-bold">${Math.round(Math.abs(reste)).toLocaleString()}</td>
            </tr>`;
        }
        document.getElementById('amort-tbody').innerHTML = html;
    }
}


/* ════════════════════════════════════════════════════════════════════════════
   INITIALISATION — auto-détection de la page courante
   ════════════════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {

    // ── Landing page ─────────────────────────────────────────────────────────
    const amountRange = document.getElementById('amountRange');
    if (amountRange) {
        amountRange.addEventListener('input', calculate);
        calculate(); // Calcul initial
    }

    // ── App Dashboard (Login + SPA) ──────────────────────────────────────────
    if (document.getElementById('login-page')) {
        selectRole('moke'); // Rôle par défaut à l'ouverture
    }
});
