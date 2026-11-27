/* ==========================================================================
   JURISDRAFT IDE - CORE ENGINE AND INTELLIGENCE UTILITIES
   ========================================================================== */

// --- Legal Boilerplate Templates ---
const CONTRACT_TEMPLATES = {
  nda: `MUTUAL NON-DISCLOSURE AGREEMENT

This Mutual Non-Disclosure Agreement (the "Agreement") is entered into by and between the under-signed parties, hereinafter referred to as "Disclosing Party" and "Receiving Party" respectively, dated as of this 26th day of May, 2026 (the "Effective Date").

WITNESSETH:

WHEREAS, in connection with a potential business relationship, the parties hereto wish to share certain proprietary and Confidential Information; and

WHEREAS, for and in consideration of the mutual covenants hereinafter contained, the parties hereto covenant and agree as follows:

1. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" shall mean all proprietary information, trade secrets, and corporate data disclosed by Disclosing Party to Receiving Party, whether in oral, written, or electronic format. In the event that information is disclosed orally, it shall have the right to be marked as confidential within thirty (30) days of disclosure.

2. COVENANTS OF RECEIVING PARTY
Receiving Party agrees to protect Confidential Information using the same degree of care it uses for its own data, but in no event less than reasonable care. Receiving Party shall not disclose, publish, or disseminate Confidential Information to any third party.

3. TERM AND TERMINATION
The obligations under-signed herein shall survive for a period of five (5) years from the Effective Date, provided always that trade secrets shall remain confidential for the duration of their secrecy under applicable law.

4. INDEMNIFY AND HOLD HARMLESS
Receiving Party agrees to indemnify and hold harmless Disclosing Party against any and all losses, damages, or liabilities arising by virtue of a breach of this Agreement. Any unauthorized disclosure shall render this Agreement null and void at the election of Disclosing Party.

5. GOVERNING LAW
This Agreement shall be governed by and construed in accordance with the laws of the State of Delaware, without giving effect to conflict of laws principles.

IN WITNESS WHEREOF, the parties hereto have executed this Mutual Non-Disclosure Agreement as of the Effective Date.

DISCLOSING PARTY:
By: ___________________________
Name: _________________________
Title: ________________________

RECEIVING PARTY:
By: ___________________________
Name: _________________________
Title: ________________________`,

  consulting: `INDEPENDENT CONTRACTOR AGREEMENT

This Independent Contractor Agreement (the "Agreement") is entered into by and between Apex Software LLC, hereinafter referred to as "Company", and Sarah Jenkins, an individual, hereinafter referred to as "Contractor", dated as of the Effective Date.

WITNESSETH:

WHEREAS, Company desires to retain Contractor to perform certain consulting services, and Contractor agrees to covenant and agree to perform such Services;

NOW, THEREFORE, for and in consideration of the mutual promises hereinabove, the parties hereto agree as follows:

1. SCOPE OF SERVICES
Contractor shall perform the services set forth in Exhibit A (the "Services"). Contractor shall have the right to determine the method, details, and means of performing the Services.

2. COMPENSATION
Company agrees to pay Contractor a fee of One Hundred Dollars ($100.00) per hour. In the event that Contractor completes milestone deliverables, payment shall be processed within fifteen (15) days.

3. INTELLECTUAL PROPERTY
All work product developed by Contractor in performance of the Services shall be deemed a "work-made-for-hire" under-signed and shall belong exclusively to Company.

4. INDEMNITY
Contractor agrees to indemnify and hold harmless Company from any third-party claims arising from Contractor's gross negligence. If Contractor is sued by a third party, Contractor shall notify Company immediately, and this clause shall render any liability null and void.

5. GOVERNING LAW
This Agreement shall be governed by the laws of the State of California, and any litigation shall occur in the County of San Francisco.

IN WITNESS WHEREOF, the parties hereto have executed this Agreement.

COMPANY: APEX SOFTWARE LLC
By: ___________________________
Name: John Doe
Title: CEO

CONTRACTOR:
By: ___________________________
Name: Sarah Jenkins
Title: Principal consultant`,

  termsheet: `SEED STAGE TERM SHEET

This Term Sheet summarizes the principal terms of the Series Seed Preferred Stock financing of Nebula Robotics Inc., hereinafter referred to as the "Company", by Orion Ventures LLC, hereinafter referred to as "Investor".

1. CAPITALIZATION
The Company shall issue Series Seed Preferred Stock at a pre-money valuation of Five Million Dollars ($5,000,000.00). Investor intends to purchase stock for an aggregate consideration of One Million Dollars ($1,000,000.00).

2. BOARD OF DIRECTORS
Upon closing, the Board of Directors shall consist of three (3) members. Investor shall have the right to designate one (1) director.

3. GOVERNING LAW
This Term Sheet shall be governed by and construed in accordance with the laws of the State of New York.

IN WITNESS WHEREOF, the parties hereto have executed this non-binding Term Sheet.

COMPANY: NEBULA ROBOTICS INC.
By: ___________________________
Name: Alice Vance
Title: Founder & CEO

INVESTOR: ORION VENTURES LLC
By: ___________________________
Name: Bob Stern
Title: Managing Partner`,

  blank: `LEGAL DEED OF CONTRACT

This Agreement is entered into by and between ____________________ and ____________________.

1. COVENANTS
The parties hereto agree as follows:

IN WITNESS WHEREOF, the parties have executed this Agreement.

By: ___________________________
By: ___________________________`
};

// --- Legalese Matching Dictionary ---
const LEGALESE_DICTIONARY = [
  { regex: /\bwitnesseth\b/gi, replacement: "agrees", term: "witnesseth", desc: "Archaic recital heading. Replace with 'Agrees' or omit entirely for modern drafting standards." },
  { regex: /\bheretofore\b/gi, replacement: "previously", term: "heretofore", desc: "Archaic adverb meaning 'before this time'. Substitute with 'previously' or 'before now'." },
  { regex: /\bhereinabove\b/gi, replacement: "above", term: "hereinabove", desc: "Clunky legal pointer. Replace with 'above' or reference the specific section number." },
  { regex: /\bhereinafter referred to as\b/gi, replacement: "called", term: "hereinafter referred to as", desc: "Wordy definition hook. Use simple parentheses instead: e.g. '(the \"Company\")'." },
  { regex: /\bnull and void\b/gi, replacement: "void", term: "null and void", desc: "Double redundancy. If a contract is void, it is null. A single 'void' is legally identical." },
  { regex: /\bindemnify and hold harmless\b/gi, replacement: "indemnify", term: "indemnify and hold harmless", desc: "Legally redundant synonomous pairing. In standard contract law, 'indemnify' covers losses." },
  { regex: /\bfor and in consideration of\b/gi, replacement: "for", term: "for and in consideration of", desc: "Archaic preamble consideration tag. In modern contract law, stating 'the parties agree' is sufficient." },
  { regex: /\bin the event that\b/gi, replacement: "if", term: "in the event that", desc: "Wordy conditional phrase. Can be replaced with a single, clear 'if'." },
  { regex: /\bshall have the right to\b/gi, replacement: "may", term: "shall have the right to", desc: "Wordy discretionary verb. Replace with 'may' to grant permission clearly." },
  { regex: /\bprovided always that\b/gi, replacement: "except that", term: "provided always that", desc: "Clunky conditional phrasing. 'But' or 'except that' is clearer." },
  { regex: /\bunder-signed\b/gi, replacement: "parties", term: "under-signed", desc: "Archaic legal jargon self-reference. Use 'the parties' or direct corporate names." },
  { regex: /\bcovenant and agree\b/gi, replacement: "agree", term: "covenant and agree", desc: "Synonymous pairing. 'Agree' carries the entire legal weight of obligation." },
  { regex: /\bby and between\b/gi, replacement: "between", term: "by and between", desc: "Redundant prepositions. A contract is simply 'between' parties." },
  { regex: /\bfor the duration of\b/gi, replacement: "during", term: "for the duration of", desc: "Wordy preposition. Can be simplified to 'during'." },
  { regex: /\bby virtue of\b/gi, replacement: "because of", term: "by virtue of", desc: "Clunky, indirect preposition. Substitute with 'because of' or 'due to'." },
  { regex: /\bnow, therefore, in consideration of the mutual covenants hereinafter contained\b/gi, replacement: "the parties agree as follows", term: "now, therefore...", desc: "Archaic transition. Modern drafts prefer 'The parties agree as follows:'." }
];

// --- High Risk Hidden Traps Dictionary ---
const CRUSHER_TRAPS = [
  {
    id: "trap-ip-unilateral",
    title: "Unilateral IP Transfer Trap",
    regex: /All work product developed by Contractor in performance of the Services shall be deemed a "work-made-for-hire" under-signed and shall belong exclusively to Company\./gi,
    targetString: 'All work product developed by Contractor in performance of the Services shall be deemed a "work-made-for-hire" under-signed and shall belong exclusively to Company.',
    desc: "The Company unilaterally takes complete ownership of all code and work product. You cannot reuse pre-existing software tools, frameworks, or code blocks that you created prior to this agreement. This restricts your professional utility.",
    safeReplacement: `3. INTELLECTUAL PROPERTY\nAll work product developed by Contractor in performance of the Services shall belong exclusively to Company; provided, however, that Contractor retains all right, title, and interest in and to any pre-existing code, libraries, utilities, and tools developed by Contractor prior to or independent of this Agreement ("Contractor IP"). Contractor hereby grants Company a non-exclusive, perpetual, royalty-free, worldwide license to use Contractor IP embedded in the work product.`,
    proposalExplanation: "We modified the Intellectual Property clause (Section 3) to protect my pre-existing libraries and tools. I've granted Company a perpetual license to use them embedded in the deliverables, while retaining my source ownership."
  },
  {
    id: "trap-uncapped-indemnity",
    title: "Uncapped Indemnity & Voiding Trap",
    regex: /Receiving Party agrees to indemnify and hold harmless Disclosing Party against any and all losses, damages, or liabilities arising by virtue of a breach of this Agreement\. Any unauthorized disclosure shall render this Agreement null and void at the election of Disclosing Party\./gi,
    targetString: 'Receiving Party agrees to indemnify and hold harmless Disclosing Party against any and all losses, damages, or liabilities arising by virtue of a breach of this Agreement. Any unauthorized disclosure shall render this Agreement null and void at the election of Disclosing Party.',
    desc: "Forces you to pay unlimited losses/damages with no liability caps, even if the breach was minor or accidental. Also grants the client unilateral rights to terminate all their obligations while still keeping you locked into confidentiality constraints.",
    safeReplacement: `4. INDEMNITY & LIMITATION OF LIABILITY\nNotwithstanding anything to the contrary contained herein, the aggregate liability of either party for any and all claims, losses, or liabilities arising out of or related to this Agreement shall be strictly limited to direct damages and shall not exceed Ten Thousand Dollars ($10,000.00). In no event shall either party be liable for any consequential, special, or indirect damages.`,
    proposalExplanation: "We added a standard Limitation of Liability cap ($10,000.00) in Section 4 to keep the contract risk balanced and protect against consequential or unlimited damages."
  },
  {
    id: "trap-infinite-secrecy",
    title: "Infinite Secrecy Duration Trap",
    regex: /survive for a period of five \(5\) years from the Effective Date, provided always that trade secrets shall remain confidential for the duration of their secrecy under applicable law\./gi,
    targetString: 'survive for a period of five (5) years from the Effective Date, provided always that trade secrets shall remain confidential for the duration of their secrecy under applicable law.',
    desc: "Infinite secrecy lock-in. Forces you to keep trade secrets confidential forever under ambiguous 'duration of secrecy' limits. Standard compliance timelines should be set to 2-3 years to ensure clean contract closure.",
    safeReplacement: `survive for a period of three (3) years from the Effective Date, at which time all Receiving Party obligations of confidentiality and secrecy shall automatically expire and terminate.`,
    proposalExplanation: "We set a clear, standard three (3) year confidentiality duration limit in Section 3 to ensure final contract closure and streamline corporate compliance."
  },
  {
    id: "trap-unilateral-void",
    title: "Unilateral Contract Voiding Trap",
    regex: /If Contractor is sued by a third party, Contractor shall notify Company immediately, and this clause shall render any liability null and void\./gi,
    targetString: 'If Contractor is sued by a third party, Contractor shall notify Company immediately, and this clause shall render any liability null and void.',
    desc: "Unilateral liability relief. Company is fully released from all contract liabilities the moment a third-party claim occurs, forcing you to shoulder legal disputes entirely alone.",
    safeReplacement: `If Contractor is sued by a third party in connection with services rendered hereunder, Contractor shall notify Company immediately, and both parties shall cooperate in good faith to resolve the dispute, with liabilities apportioned relative to respective faults.`,
    proposalExplanation: "We revised the liability clause in Section 4 to ensure mutually shared responsibility and joint defense cooperation in the event of a third-party dispute."
  }
];

// --- App State ---
const state = {
  activePane: "drafting-canvas",
  activeView: "rendered",
  activeSubTab: "defined",
  activeSidebarTab: "auditor", // 'auditor' or 'crusher'
  legaleseIssues: []
};

// --- DOM References ---
const selectTemplate = document.getElementById("template-selector");
const btnCopyLatex = document.getElementById("btn-copy-latex");
const btnDownloadTex = document.getElementById("btn-download-tex");
const editor = document.getElementById("legal-editor");
const totalLinesBadge = document.getElementById("editor-total-lines");
const paperLineNumbers = document.getElementById("paper-line-numbers");
const wordCountText = document.getElementById("word-count");
const scoreValue = document.getElementById("score-value");
const scoreLevel = document.getElementById("score-level");
const gaugeFill = document.getElementById("gauge-fill");

const tabEditor = document.getElementById("tab-editor");
const tabClauses = document.getElementById("tab-clauses");
const tabRendered = document.getElementById("preview-tab-rendered");
const tabLatex = document.getElementById("preview-tab-latex");

const paneDrafting = document.getElementById("pane-drafting-canvas");
const paneClauses = document.getElementById("pane-clause-library");
const viewRendered = document.getElementById("view-rendered-document");
const viewLatex = document.getElementById("view-latex-code");

// Intelligence Sidebar pane refs
const sidebarTabAuditor = document.getElementById("sidebar-tab-auditor");
const sidebarTabCrusher = document.getElementById("sidebar-tab-crusher");
const panelAuditor = document.getElementById("auditor-widgets-panel");
const panelCrusher = document.getElementById("crusher-widgets-panel");

// Auditor Sub-tabs
const subTabDefined = document.getElementById("sub-tab-defined");
const subTabIssues = document.getElementById("sub-tab-issues");
const viewDefinedList = document.getElementById("defined-terms-list");
const viewWarningsList = document.getElementById("terms-warnings-list");

const listClauses = document.getElementById("clause-items-list");
const inputClauseSearch = document.getElementById("clause-search");

const renderedTitle = document.getElementById("rendered-doc-title");
const renderedBody = document.getElementById("rendered-doc-body");
const latexOutput = document.getElementById("latex-output-code");

const countLegalese = document.getElementById("legalese-issues-count");
const bodyLegalese = document.getElementById("legalese-translator-body");

const countDefinedTerms = document.getElementById("defined-terms-count");
const bodyDefinedTerms = document.getElementById("terms-grid-body");
const countTermsIssues = document.getElementById("terms-issues-count");
const bodyTermsWarnings = document.getElementById("terms-warnings-body");

const progressChecklist = document.getElementById("checklist-progress");

// Crusher sidebar elements
const crusherSummaryText = document.getElementById("crusher-summary-text");
const crusherTrapsCount = document.getElementById("crusher-traps-count");
const crusherTrapsBody = document.getElementById("crusher-traps-body");
const crusherDeadlinesCount = document.getElementById("crusher-deadlines-count");
const crusherTimelineBody = document.getElementById("crusher-timeline-body");
const proposalMailHeaders = document.getElementById("proposal-mail-headers");
const proposalMailText = document.getElementById("proposal-mail-text");
const btnCopyProposal = document.getElementById("btn-copy-proposal");

// Dictation & Plain English Reader References
const btnDictate = document.getElementById("btn-dictate");
const tabPlain = document.getElementById("preview-tab-plain");
const viewPlain = document.getElementById("view-plain-document");
const plainReaderBody = document.getElementById("plain-reader-body");
let speechRecognitionInstance = null;
let isRecordingSpeech = false;

// --- Pre-defined Clause Boilerplate Bank ---
const CLAUSE_BANK = [
  {
    id: "preamble",
    title: "Standard Preamble Block",
    category: "Structure",
    text: 'This AGREEMENT is entered into on this ____ day of ____________, 2026, by and between [Party A Name], a corporation under the laws of the State of Delaware (hereinafter "Disclosing Party"), and [Party B Name], a corporation under the laws of the State of California (hereinafter "Receiving Party").'
  },
  {
    id: "confidentiality",
    title: "Mutual Confidentiality Clause",
    category: "Covenants",
    text: '1. CONFIDENTIAL INFORMATION. The Receiving Party agrees to maintain all proprietary tech, software sources, and financial metrics in absolute confidence, and shall not disclose such "Confidential Information" to any third party without express written consent from the Disclosing Party.'
  },
  {
    id: "governing",
    title: "Governing Law (Delaware)",
    category: "Boilerplate",
    text: "This Agreement shall be governed by, and construed in accordance with, the laws of the State of Delaware, without giving effect to any rules of conflict of laws. Any dispute arising under this contract shall fall under the exclusive jurisdiction of the state or federal courts located in Wilmington, Delaware."
  },
  {
    id: "severability",
    title: "Severability Clause",
    category: "Boilerplate",
    text: "If any provision of this Agreement is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions of the Agreement shall continue in full force and effect, and such invalid provision shall be amended to fulfill its original intent to the maximum extent permitted by law."
  },
  {
    id: "indemnity",
    title: "General Indemnity Clause",
    category: "Covenants",
    text: "Sarah Jenkins agrees to indemnify and defend Nebula Robotics against any and all claims, liabilities, damages, or costs (including reasonable legal fees) arising from Sarah Jenkins's performance of services or breach of any covenant hereunder."
  },
  {
    id: "signatures",
    title: "Standard Signature Blocks",
    category: "Structure",
    text: `IN WITNESS WHEREOF, the parties hereto have executed this Agreement by their authorized representatives.

DISCLOSING PARTY:
By: ___________________________
Name: _________________________
Title: ________________________

RECEIVING PARTY:
By: ___________________________
Name: _________________________
Title: ________________________`
  }
];

/* ==========================================================================
   INITIALIZER & SYSTEM SETUP
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Load Default NDA Template
  loadContractTemplate("nda");
  
  // Set up Event Listeners
  setupEventListeners();
  
  // Render Clause Library Drawer
  renderClauseLibrary(CLAUSE_BANK);
});

// Setup All Interactive Listeners
function setupEventListeners() {
  // Template Select
  selectTemplate.addEventListener("change", (e) => {
    loadContractTemplate(e.target.value);
  });
  
  // Editor Key & Focus Listeners
  editor.addEventListener("input", debouncedAnalyze);
  editor.addEventListener("scroll", syncLineNumbersScroll);
  
  // Action triggers
  btnCopyLatex.addEventListener("click", copyLatexToClipboard);
  btnDownloadTex.addEventListener("click", downloadTexFile);
  btnCopyProposal.addEventListener("click", copyProposalEmail);
  
  // Left Column Tabs (Editor / Clause Library)
  tabEditor.addEventListener("click", () => switchLeftPane("drafting-canvas"));
  tabClauses.addEventListener("click", () => switchLeftPane("clause-library"));
  
  // Center Column Tabs (Visual Preview / LaTeX Output)
  tabRendered.addEventListener("click", () => switchPreviewTab("rendered"));
  if (tabPlain) {
    tabPlain.addEventListener("click", () => switchPreviewTab("plain"));
  }
  tabLatex.addEventListener("click", () => switchPreviewTab("latex"));
  
  // Voice Dictation trigger
  if (btnDictate) {
    btnDictate.addEventListener("click", toggleDictation);
  }
  
  // Sidebar Mode Selector (Auditor / Paperwork Crusher)
  sidebarTabAuditor.addEventListener("click", () => switchSidebarMode("auditor"));
  sidebarTabCrusher.addEventListener("click", () => switchSidebarMode("crusher"));
  
  // Defined Terms sub-tabs
  subTabDefined.addEventListener("click", () => switchSubTab("defined"));
  subTabIssues.addEventListener("click", () => switchSubTab("issues"));
  
  // Search Clauses
  inputClauseSearch.addEventListener("input", filterClauses);
}

/* ==========================================================================
   TEMPLATES & NAVIGATION CONTROLS
   ========================================================================== */

function loadContractTemplate(key) {
  const content = CONTRACT_TEMPLATES[key];
  if (content !== undefined) {
    editor.innerText = content;
    analyzeDocument();
    
    // Scroll editor to top
    editor.parentElement.scrollTop = 0;
  }
}

function switchLeftPane(paneId) {
  state.activePane = paneId;
  tabEditor.classList.toggle("active", paneId === "drafting-canvas");
  tabClauses.classList.toggle("active", paneId === "clause-library");
  
  paneDrafting.classList.toggle("active", paneId === "drafting-canvas");
  paneClauses.classList.toggle("active", paneId === "clause-library");
}

function switchPreviewTab(viewId) {
  state.activeView = viewId;
  tabRendered.classList.toggle("active", viewId === "rendered");
  if (tabPlain) tabPlain.classList.toggle("active", viewId === "plain");
  tabLatex.classList.toggle("active", viewId === "latex");
  
  viewRendered.classList.toggle("active", viewId === "rendered");
  if (viewPlain) viewPlain.classList.toggle("active", viewId === "plain");
  viewLatex.classList.toggle("active", viewId === "latex");
}

function switchSidebarMode(mode) {
  state.activeSidebarMode = mode;
  sidebarTabAuditor.classList.toggle("active", mode === "auditor");
  sidebarTabCrusher.classList.toggle("active", mode === "crusher");
  
  panelAuditor.classList.toggle("active", mode === "auditor");
  panelCrusher.classList.toggle("active", mode === "crusher");
}

function switchSubTab(subTabId) {
  state.activeSubTab = subTabId;
  subTabDefined.classList.toggle("active", subTabId === "defined");
  subTabIssues.classList.toggle("active", subTabId === "issues");
  
  viewDefinedList.classList.toggle("active", subTabId === "defined");
  viewWarningsList.classList.toggle("active", subTabId === "issues");
}

/* ==========================================================================
   CLAUSE DRAWER LOGIC
   ========================================================================== */

function renderClauseLibrary(clauses) {
  listClauses.innerHTML = "";
  
  if (clauses.length === 0) {
    listClauses.innerHTML = `<div class="empty-state">No matching clauses found.</div>`;
    return;
  }
  
  clauses.forEach(clause => {
    const card = document.createElement("div");
    card.className = "clause-card";
    
    card.innerHTML = `
      <div class="clause-card-header">
        <h4>${clause.title}</h4>
        <button class="btn-add-clause btn-primary" data-id="${clause.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="12" height="12">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Insert
        </button>
      </div>
      <div class="clause-card-body">
        <p class="clause-preview-text">${clause.text}</p>
        <div class="clause-meta-tags">
          <span class="tag-badge">${clause.category}</span>
        </div>
      </div>
    `;
    
    // Add Click listener to the insert button
    const insertBtn = card.querySelector(".btn-add-clause");
    insertBtn.addEventListener("click", () => {
      insertClauseAtCursor(clause.text);
    });
    
    listClauses.appendChild(card);
  });
}

function filterClauses() {
  const query = inputClauseSearch.value.toLowerCase().trim();
  if (query === "") {
    renderClauseLibrary(CLAUSE_BANK);
    return;
  }
  
  const filtered = CLAUSE_BANK.filter(clause => 
    clause.title.toLowerCase().includes(query) || 
    clause.text.toLowerCase().includes(query) || 
    clause.category.toLowerCase().includes(query)
  );
  
  renderClauseLibrary(filtered);
}

function insertClauseAtCursor(text) {
  editor.focus();
  
  // Simple clean insertion at the end of the text if no selection is present
  const selection = window.getSelection();
  if (!selection.rangeCount) {
    editor.innerText += "\n\n" + text;
    analyzeDocument();
    return;
  }
  
  const range = selection.getRangeAt(0);
  
  // Make sure cursor is within editor boundary
  if (!editor.contains(range.commonAncestorContainer)) {
    editor.innerText += "\n\n" + text;
    analyzeDocument();
    return;
  }
  
  range.deleteContents();
  const textNode = document.createTextNode("\n" + text + "\n");
  range.insertNode(textNode);
  
  // Reset selection cursor to just after inserted text
  range.setStartAfter(textNode);
  range.setEndAfter(textNode);
  selection.removeAllRanges();
  selection.addRange(range);
  
  analyzeDocument();
  switchLeftPane("drafting-canvas");
}

/* ==========================================================================
   LIVE ANALYSIS CONTROLLERS (DEBOUNCED)
   ========================================================================== */

let analysisTimeout = null;
function debouncedAnalyze() {
  clearTimeout(analysisTimeout);
  analysisTimeout = setTimeout(() => {
    analyzeDocument();
  }, 400); // 400ms debounce during editing prevents lag
}

function syncLineNumbersScroll() {
  paperLineNumbers.scrollTop = editor.parentElement.scrollTop;
}

// core auditing function
function analyzeDocument() {
  const text = editor.innerText;
  
  // 1. Line Numbers sync
  syncLineNumbers(text);
  
  // 2. Word Count calculation
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  wordCountText.textContent = words;
  
  // 3. Legalese Translation Analysis
  const legaleseIssues = findLegalese(text);
  state.legaleseIssues = legaleseIssues;
  renderLegaleseWidget(legaleseIssues);
  
  // 4. Complexity Gauge Update
  updateComplexityGauge(legaleseIssues, words);
  
  // 5. Defined Terms Auditor
  const auditReport = auditDefinedTerms(text);
  renderDefinedTermsWidget(auditReport);
  
  // 6. Completeness Checklist Validation
  const checklistCount = validateCompleteness(text);
  
  // 7. PAPERWORK CRUSHER: Summary, Traps, Deadlines, and Responder Email
  runPaperworkCrusher(text);
  
  // 8. Sync Live LaTeX Preview & Document Print view
  syncLaTeXPreview(text);
  syncVisualDocument(text, legaleseIssues, auditReport.definedTerms);
  
  // 9. Sync Plain English Reader mode
  compilePlainEnglishReader(text);
}

// Syncing line numbers visually
function syncLineNumbers(text) {
  // Rough visual line height count inside standard contenteditable
  const editorHeight = editor.scrollHeight;
  const computedLineHeight = 32; // Sync with CSS: 2 * 16px font-size
  
  let lineCount = Math.max(1, Math.ceil(editorHeight / computedLineHeight));
  
  // Let's create pleading line list elements
  let linesHtml = "";
  for (let i = 1; i <= lineCount; i++) {
    linesHtml += `<span>${i}</span>`;
  }
  paperLineNumbers.innerHTML = linesHtml;
  totalLinesBadge.textContent = `Lines: ${lineCount}`;
}

/* ==========================================================================
   LEGALESE SCANNER & TRANSLATION ENGINE
   ========================================================================== */

function findLegalese(text) {
  const issues = [];
  
  LEGALESE_DICTIONARY.forEach((dictItem, index) => {
    let match;
    // reset regex pointer
    dictItem.regex.lastIndex = 0;
    
    while ((match = dictItem.regex.exec(text)) !== null) {
      issues.push({
        id: `legalese-${index}-${match.index}`,
        term: match[0],
        dictionaryTerm: dictItem.term,
        index: match.index,
        length: match[0].length,
        replacement: dictItem.replacement,
        desc: dictItem.desc
      });
    }
  });
  
  // Sort issues by index order
  return issues.sort((a, b) => a.index - b.index);
}

function renderLegaleseWidget(issues) {
  countLegalese.textContent = issues.length;
  countLegalese.className = `widget-count-badge ${issues.length > 5 ? 'badge-error' : issues.length > 0 ? 'badge-warning' : 'badge-info'}`;
  
  bodyLegalese.innerHTML = "";
  
  if (issues.length === 0) {
    bodyLegalese.innerHTML = `
      <div class="empty-state success-text">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24" style="margin: 0 auto 8px; display:block;">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        Your document contains no heavy legalese warnings. Excellent modern drafting!
      </div>
    `;
    return;
  }
  
  issues.forEach(issue => {
    const card = document.createElement("div");
    card.className = "legalese-issue-card";
    
    card.innerHTML = `
      <div class="issue-word">"${issue.term}"</div>
      <div class="issue-suggestion">
        Plain English: <strong>${issue.replacement}</strong>
        <p style="margin-top: 4px; color: var(--text-muted); font-size: 0.72rem;">${issue.desc}</p>
      </div>
      <button class="btn-autofix" data-issue-id="${issue.id}">Auto-Fix</button>
    `;
    
    // Add Click listener to the auto-fix button
    const fixBtn = card.querySelector(".btn-autofix");
    fixBtn.addEventListener("click", () => {
      autoFixLegalese(issue);
    });
    
    bodyLegalese.appendChild(card);
  });
}

function autoFixLegalese(issue) {
  const currentText = editor.innerText;
  
  // Construct replacement slice
  const prefix = currentText.slice(0, issue.index);
  const suffix = currentText.slice(issue.index + issue.length);
  const updatedText = prefix + issue.replacement + suffix;
  
  // Update Visual Editor and trigger re-analyze
  editor.innerText = updatedText;
  
  // Keep focus on the editor
  editor.focus();
  
  analyzeDocument();
}

function updateComplexityGauge(issues, wordCount) {
  if (wordCount === 0) {
    scoreValue.textContent = "0";
    scoreLevel.textContent = "Empty Document";
    scoreLevel.className = "metric-status status-good";
    gaugeFill.setAttribute("stroke-dasharray", "0, 100");
    return;
  }
  
  // Legalese density index calculation: 
  // issues relative to total word density weight
  const scaleFactor = 150; // controls scaling sensitivity
  let score = Math.min(100, Math.round((issues.length * scaleFactor) / wordCount));
  
  scoreValue.textContent = score;
  
  // Set stroke-dasharray (length of circle arc is 100 dash array coordinates)
  gaugeFill.setAttribute("stroke-dasharray", `${score}, 100`);
  
  // Set color accent & level details
  if (score < 15) {
    scoreLevel.textContent = "Clear Modern Draft";
    scoreLevel.className = "metric-status status-good";
    gaugeFill.style.stroke = "var(--color-success)";
  } else if (score < 35) {
    scoreLevel.textContent = "Moderate Legalese";
    scoreLevel.className = "metric-status status-warn";
    gaugeFill.style.stroke = "var(--color-warning)";
  } else {
    scoreLevel.textContent = "Dense Archaic Style";
    scoreLevel.className = "metric-status status-danger";
    gaugeFill.style.stroke = "var(--color-error)";
  }
}

/* ==========================================================================
   DEFINED TERMS AUDITOR ENGINE
   ========================================================================== */

function auditDefinedTerms(text) {
  const definedTerms = [];
  const warnings = [];
  
  // 1. Extract definitions matching words in quotes: e.g. "Effective Date" or "Agreement"
  const defRegex = /"([A-Z][a-zA-Z]*(\s+[A-Z][a-zA-Z]*)*)"/g;
  let match;
  while ((match = defRegex.exec(text)) !== null) {
    const term = match[1];
    if (!definedTerms.some(t => t.term === term)) {
      definedTerms.push({
        term: term,
        count: 0,
        index: match.index
      });
    }
  }
  
  // 2. Count term frequencies across the document body
  // Clean up punctuation to match exact words
  const cleanBodyText = text.replace(/["'.,\/#!$%\^&\*;:{}=\-_`~()]/g, " ");
  
  definedTerms.forEach(item => {
    // Escape term for regex safety
    const escaped = item.term.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const termRegex = new RegExp(`\\b${escaped}\\b`, 'g');
    const matches = cleanBodyText.match(termRegex);
    item.count = matches ? matches.length : 0;
  });
  
  // 3. Scan for "Unused definition" warning: occurs only once (inside the quotes defining it)
  definedTerms.forEach(item => {
    if (item.count <= 1) {
      warnings.push({
        type: "unused",
        term: item.term,
        desc: `Defined term <strong>"${item.term}"</strong> is established in quotes, but never referred to in the body of the agreement.`
      });
    }
  });
  
  // 4. Scan for capitalized nouns that look like defined terms but are NOT defined
  // Extract word sequences starting with uppercase letters, skipping standard prepositions & first word of lines
  const capitalizedRegex = /\b([A-Z][a-zA-Z]{3,}(?:\s+[A-Z][a-zA-Z]{3,})*)\b/g;
  const capMatches = [];
  
  // Set of common non-capitalized words and legal prepositions to skip
  const stopWords = new Set(["WITNESSETH", "WHEREAS", "NOW", "THEREFORE", "IN", "WITNESS", "WHEREOF", "Agreement", "DISCLOSING", "PARTY", "RECEIVING", "COMPANY", "CONTRACTOR", "INVESTOR", "EXHIBIT", "By", "Name", "Title", "Date", "CEO", "Sarah", "Jenkins", "Nebula", "Apex", "Software", "Delaware", "California", "New", "York", "Orion", "Ventures", "August", "September", "October", "November", "December", "January", "February", "March", "April", "May", "June", "July"]);
  
  while ((match = capitalizedRegex.exec(text)) !== null) {
    const capTerm = match[1];
    
    // Check if it is a defined term, is in our list, is a duplicate, or is a standard word
    const isDefined = definedTerms.some(t => t.term === capTerm || capTerm.includes(t.term) || t.term.includes(capTerm));
    const isStopWord = stopWords.has(capTerm) || capTerm.split(/\s+/).some(w => stopWords.has(w));
    
    if (!isDefined && !isStopWord && capTerm.length > 3) {
      if (!capMatches.some(m => m.term === capTerm)) {
        capMatches.push({
          term: capTerm,
          index: match.index
        });
      }
    }
  }
  
  // Audit warnings for capitalized terms that are never defined
  capMatches.forEach(item => {
    // Only warn if they appear multiple times, which indicates intention of a term
    const escaped = item.term.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const termRegex = new RegExp(`\\b${escaped}\\b`, 'g');
    const matchesCount = (cleanBodyText.match(termRegex) || []).length;
    
    if (matchesCount > 1) {
      warnings.push({
        type: "undefined",
        term: item.term,
        desc: `Capitalized phrase <strong>"${item.term}"</strong> is used ${matchesCount} times, suggesting a Defined Term, but it is never defined in quotation marks.`
      });
    }
  });
  
  return {
    definedTerms,
    warnings
  };
}

function renderDefinedTermsWidget(report) {
  // Update Badge counter
  countDefinedTerms.textContent = report.definedTerms.length;
  countTermsIssues.textContent = report.warnings.length;
  countTermsIssues.className = `widget-count-badge ${report.warnings.length > 0 ? 'badge-error' : 'badge-info'}`;
  
  // Render Defined Terms Grid
  bodyDefinedTerms.innerHTML = "";
  if (report.definedTerms.length === 0) {
    bodyDefinedTerms.innerHTML = `<div class="empty-state-small">No defined terms identified yet. Use quotes like "Effective Date" to define terms.</div>`;
  } else {
    report.definedTerms.forEach(item => {
      const pill = document.createElement("span");
      const isUnused = item.count <= 1;
      pill.className = `term-pill ${isUnused ? 'unused' : 'valid'}`;
      pill.title = isUnused ? "Defined but unused" : `Used ${item.count} times`;
      
      pill.innerHTML = `
        ${item.term} 
        <span style="font-weight:700; opacity:0.8;">(${item.count})</span>
        ${isUnused ? '⚠️' : '✓'}
      `;
      bodyDefinedTerms.appendChild(pill);
    });
  }
  
  // Render Auditor Warnings list
  bodyTermsWarnings.innerHTML = "";
  if (report.warnings.length === 0) {
    bodyTermsWarnings.innerHTML = `
      <div class="empty-state-small success-text">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14" style="display:inline; vertical-align:middle; margin-right:4px;">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        All terms are defined and used consistently!
      </div>
    `;
  } else {
    report.warnings.forEach(warning => {
      const card = document.createElement("div");
      card.className = `audit-warning-card ${warning.type === 'undefined' ? 'err' : 'warn'}`;
      
      card.innerHTML = `
        <div class="warning-icon ${warning.type === 'undefined' ? 'err' : 'warn'}">
          ${warning.type === 'undefined' ? '🚨' : '⚠️'}
        </div>
        <div class="warning-card-text">
          <strong>${warning.type === 'undefined' ? 'Undefined Term' : 'Unused Definition'}</strong>
          <p>${warning.desc}</p>
        </div>
      `;
      bodyTermsWarnings.appendChild(card);
    });
  }
}

/* ==========================================================================
   CONTRACT COMPLETENESS CHECKLIST SYSTEM
   ========================================================================== */

function validateCompleteness(text) {
  let count = 0;
  
  // 1. Preamble & Parties Check
  const hasPreamble = /\b(agreement|contract)\b/i.test(text) && /\b(between|by and between|by and among)\b/i.test(text);
  toggleChecklistRow("check-preamble", hasPreamble);
  if (hasPreamble) count++;
  
  // 2. Effective Date Check
  const hasEffective = /\b(effective date|entered into on|dated as of)\b/i.test(text);
  toggleChecklistRow("check-effective", hasEffective);
  if (hasEffective) count++;
  
  // 3. Core Covenants ("shall" / "agree to")
  const hasCovenants = /\b(shall|agree to|covenants|undertakes)\b/i.test(text);
  toggleChecklistRow("check-covenants", hasCovenants);
  if (hasCovenants) count++;
  
  // 4. Governing Law Check
  const hasGoverning = /\b(governed by|governing law|laws of the state|jurisdiction)\b/i.test(text);
  toggleChecklistRow("check-governing", hasGoverning);
  if (hasGoverning) count++;
  
  // 5. Signatures Check
  const hasSignatures = /\b(witness whereof|by:|signatures|signed)\b/i.test(text);
  toggleChecklistRow("check-signatures", hasSignatures);
  if (hasSignatures) count++;
  
  progressChecklist.textContent = `${count}/5`;
  progressChecklist.className = `widget-count-badge ${count === 5 ? 'badge-info' : 'badge-warning'}`;
  
  return count;
}

function toggleChecklistRow(elementId, isValid) {
  const row = document.getElementById(elementId);
  if (row) {
    row.classList.toggle("checked", isValid);
  }
}

/* ==========================================================================
   💥 PAPERWORK CRUSHER SUITE ENGINE
   ========================================================================== */

function runPaperworkCrusher(text) {
  // 1. Generate Plain-English Executive Summary
  const docType = identifyContractType(text);
  crusherSummaryText.innerHTML = generateCrusherSummary(docType, text);
  
  // 2. Scan for Hidden Traps
  const foundTraps = findHiddenTraps(text);
  renderTrapsWidget(foundTraps);
  
  // 3. Extract Timeline Dates & Deadlines
  const timelineDates = extractTimelineDeadlines(text);
  renderTimelineWidget(timelineDates);
  
  // 4. Synthesize Counter-Proposal Email
  generateCounterProposalEmail(docType, foundTraps);
}

function identifyContractType(text) {
  if (/\bMUTUAL NON-DISCLOSURE AGREEMENT\b/i.test(text) || /\bNDA\b/i.test(text)) {
    return "nda";
  } else if (/\bINDEPENDENT CONTRACTOR AGREEMENT\b/i.test(text) || /\bCONSULTING\b/i.test(text)) {
    return "consulting";
  } else if (/\bTERM SHEET\b/i.test(text)) {
    return "termsheet";
  }
  return "blank";
}

function generateCrusherSummary(type, text) {
  if (type === "nda") {
    return `<strong>Preamble Intent</strong>: Mutual Non-Disclosure Agreement established to share sensitive corporate metrics and intellectual structures.<br>
            <strong>🔒 Core Duty</strong>: Restricts both signatories from leaking or commercializing "Confidential Information" shared in negotiation.<br>
            <strong>⚠️ Hidden Traps</strong>: Contains a dangerous infinite lock-in timeline for trade secrets (Section 3) and holds you completely liable for uncapped damages (Section 4).`;
  } else if (type === "consulting") {
    return `<strong>Preamble Intent</strong>: Master Independent Contractor Service Agreement retained by APEX to purchase consulting services.<br>
            <strong>⚙️ Core Duty</strong>: SARAH JENKINS must perform technical scopes for a fee of $100/hr.<br>
            <strong>⚠️ Hidden Traps</strong>: Section 3 forces a unilateral IP assignment (you lose ownership of all code without exceptions), and Section 4 contains an uncapped indemnity clause that triggers if a third party sues.`;
  } else if (type === "termsheet") {
    return `<strong>Preamble Intent</strong>: Venture investment Term Sheet mapping an proposed Series Seed financing round by Orion.<br>
            <strong>📈 Core Duty</strong>: Nebula Robotics issues preferred stock at a valuation of $5,000,000 in exchange for $1,000,000 in investment cash.<br>
            <strong>💡 Risk Level</strong>: Moderate. While mostly non-binding boilerplate, it forces a board designation seat to the Investor.`;
  }
  
  return `<strong>Objective</strong>: Standard customized contract draft.<br>
          <strong>Covenants</strong>: The parties have outlined active promises. Review traps and deadlines on the sidebar tabs.`;
}

function findHiddenTraps(text) {
  const activeTraps = [];
  
  CRUSHER_TRAPS.forEach(trap => {
    trap.regex.lastIndex = 0;
    if (trap.regex.test(text)) {
      activeTraps.push(trap);
    }
  });
  
  return activeTraps;
}

function renderTrapsWidget(traps) {
  crusherTrapsCount.textContent = traps.length;
  crusherTrapsCount.className = `widget-count-badge ${traps.length > 0 ? 'badge-error' : 'badge-info'}`;
  
  crusherTrapsBody.innerHTML = "";
  
  if (traps.length === 0) {
    crusherTrapsBody.innerHTML = `
      <div class="empty-state success-text" style="padding: 10px 0;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="24" height="24" style="margin: 0 auto 6px; display:block;">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        No hidden traps detected! This contract complies with modern protective guidelines.
      </div>
    `;
    return;
  }
  
  traps.forEach(trap => {
    const card = document.createElement("div");
    card.className = "trap-risk-card";
    
    card.innerHTML = `
      <div class="trap-risk-title">
        <span style="font-size:1.1rem; vertical-align:middle;">🚨</span> 
        ${trap.title}
      </div>
      <div class="trap-risk-desc">
        ${trap.desc}
      </div>
      <button class="btn-crush-action" data-trap-id="${trap.id}">Offer Safe Counter-Clause</button>
    `;
    
    // Bind swap replacement logic
    const swapBtn = card.querySelector(".btn-crush-action");
    swapBtn.addEventListener("click", () => {
      crushContractTrap(trap);
    });
    
    crusherTrapsBody.appendChild(card);
  });
}

function crushContractTrap(trap) {
  const currentText = editor.innerText;
  
  // Regex search and replace
  trap.regex.lastIndex = 0;
  const updatedText = currentText.replace(trap.regex, trap.safeReplacement);
  
  editor.innerText = updatedText;
  editor.focus();
  
  // Re-run audits
  analyzeDocument();
}

function extractTimelineDeadlines(text) {
  const deadlines = [];
  
  // 1. Payment schedule extraction
  const payRegex = /payment\s+shall\s+be\s+processed\s+within\s+([a-z\-]+)\s*\((\d+)\)\s*(days|weeks|months)/gi;
  let match;
  while ((match = payRegex.exec(text)) !== null) {
    deadlines.push({
      title: "Invoice Settlement Deadline",
      desc: `Payment obligations must be fulfilled within ${match[2]} ${match[3]} of milestone completion.`,
      icon: "💰"
    });
  }
  
  // 2. Oral Confidentiality marking timeline
  const oralRegex = /marked\s+as\s+confidential\s+within\s+([a-z\-]+)\s*\((\d+)\)\s*(days|weeks)/gi;
  while ((match = oralRegex.exec(text)) !== null) {
    deadlines.push({
      title: "Oral Disclosure Marking Limit",
      desc: `Oral disclosures must be documented and marked as confidential in writing within ${match[2]} ${match[3]}.`,
      icon: "⏳"
    });
  }
  
  // 3. Obligations survival limits
  const surviveRegex = /survive\s+for\s+a\s+period\s+of\s+([a-z\-]+)\s*\((\d+)\)\s*(years|months)/gi;
  while ((match = surviveRegex.exec(text)) !== null) {
    deadlines.push({
      title: "Confidentiality Survival Period",
      desc: `Signatory confidentiality constraints survive for a period of ${match[2]} ${match[3]} post-termination.`,
      icon: "🛡️"
    });
  }
  
  return deadlines;
}

function renderTimelineWidget(deadlines) {
  crusherDeadlinesCount.textContent = deadlines.length;
  
  crusherTimelineBody.innerHTML = "";
  
  if (deadlines.length === 0) {
    crusherTimelineBody.innerHTML = `<div class="empty-state-small">No time-bound milestones identified in this draft.</div>`;
    return;
  }
  
  const timelineGrid = document.createElement("div");
  timelineGrid.className = "timeline-container";
  
  deadlines.forEach(item => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "timeline-item";
    
    itemDiv.innerHTML = `
      <div class="timeline-bullet" title="Active Milestone"></div>
      <div class="timeline-title">${item.icon} ${item.title}</div>
      <div class="timeline-desc">${item.desc}</div>
    `;
    
    timelineGrid.appendChild(itemDiv);
  });
  
  crusherTimelineBody.appendChild(timelineGrid);
}

function generateCounterProposalEmail(docType, traps) {
  let recipient = "APEX CEO / Contract Owner";
  let subject = "Proposed Revisions - Mutual Agreement";
  
  if (docType === "nda") {
    recipient = "Counterparty Legal Counsel";
    subject = "Proposed Revisions - Mutual Non-Disclosure Agreement";
  } else if (docType === "consulting") {
    recipient = "John Doe (CEO, Apex Software LLC)";
    subject = "Proposed Revisions - Independent Contractor Agreement";
  } else if (docType === "termsheet") {
    recipient = "Bob Stern (Managing Partner, Orion Ventures)";
    subject = "Series Seed Term Sheet - Comments";
  }
  
  // Re-generate Mail Headers UI
  proposalMailHeaders.innerHTML = `
    <div><strong>To:</strong> ${recipient}</div>
    <div><strong>Subject:</strong> ${subject}</div>
  `;
  
  // Draft mail body based on active traps
  let mailBody = `Dear ${docType === 'consulting' ? 'John' : 'Team'},\n\n`;
  mailBody += `Thank you for sharing the proposed draft. I have reviewed the terms and would like to suggest a few minor, balanced revisions to align the contract with standard industry guidelines:\n\n`;
  
  if (traps.length === 0) {
    mailBody += `Upon review, the terms look perfectly structured and balanced. I am ready to sign the document as currently drafted. Let me know if you would like me to compile and execute the signature pages!\n\n`;
  } else {
    traps.forEach((trap, idx) => {
      mailBody += `${idx + 1}. ${trap.title}: ${trap.proposalExplanation}\n\n`;
    });
    mailBody += `I have updated these clauses inside my workspace using JurisDraft's standard protection modules to generate a revised LaTeX and Visual draft. I believe these balanced revisions protect both of our corporate interests and limit unneeded liabilities.\n\n`;
    mailBody += `Let me know if these terms are acceptable so we can proceed with execution!\n\n`;
  }
  
  mailBody += `Best regards,\n`;
  mailBody += docType === 'consulting' ? `Sarah Jenkins` : `Drafting Party`;
  
  proposalMailText.value = mailBody;
}

function copyProposalEmail() {
  const mailText = proposalMailText.value;
  navigator.clipboard.writeText(mailText).then(() => {
    const originalText = btnCopyProposal.innerHTML;
    btnCopyProposal.innerHTML = `Copied!`;
    btnCopyProposal.style.color = "var(--color-success)";
    
    setTimeout(() => {
      btnCopyProposal.innerHTML = originalText;
      btnCopyProposal.style.color = "var(--accent-color)";
    }, 1500);
  });
}

/* ==========================================================================
   LATEX COMPILER ENGINE & SYNTAX GENERATOR
   ========================================================================== */

function syncLaTeXPreview(text) {
  const latexCode = convertTextToLaTeX(text);
  latexOutput.textContent = latexCode;
}

// Convert core legal drafting elements directly to pdflatex compatible source
function convertTextToLaTeX(text) {
  // Extract Preamble Title or first line
  const lines = text.split("\n");
  let title = "LEGAL AGREEMENT";
  
  // Search for the first uppercase line as a title
  for (let i = 0; i < Math.min(10, lines.length); i++) {
    if (lines[i].trim() === lines[i].trim().toUpperCase() && lines[i].trim().length > 3) {
      title = lines[i].trim();
      break;
    }
  }
  
  // Base LaTeX Configuration Header Block
  let latex = `% ==========================================================================
% JURISDRAFT AUTOMATIC LATEX EXPORT - pdflatex Compliant
% Generated on: ${new Date().toLocaleDateString()}
% ==========================================================================

\\documentclass[11pt,letterpaper]{article}

% --- Margins & Typography Config ---
\\usepackage[utf8]{inputenc}
\\usepackage{geometry}
\\geometry{verbose,tmargin=1.2in,bmargin=1.2in,lmargin=1.25in,rmargin=1.25in}
\\usepackage{setspace}
\\doublespacing % Traditional double-spaced legal layout

% --- Packages ---
\\usepackage{indentfirst}
\\usepackage{tabularx}
\\setlength{\\parindent}{0.5in}
\\setlength{\\parskip}{6pt}

\\title{\\textbf{${escapeLaTeX(title)}}}
\\author{Drafted via JurisDraft IDE}
\\date{\\today}

\\begin{document}
\\maketitle
\\thispagestyle{empty}
\\newpage
\\pagenumbering{arabic}

`;

  // Start Parsing Body Content
  let inSignatureBlock = false;
  let linesBuffer = [];
  
  // Skip the title line from body parser to avoid duplication
  let startIndex = 0;
  if (lines[0].trim().toUpperCase() === title) {
    startIndex = 1;
  }
  
  for (let i = startIndex; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (line === "") {
      if (linesBuffer.length > 0) {
        latex += flushParagraphBuffer(linesBuffer) + "\n\n";
        linesBuffer = [];
      }
      continue;
    }
    
    // Detect Signature triggers (e.g. COMPANY:, CONTRACTOR:, DISCLOSING PARTY:)
    if (line.endsWith(":") && (line.includes("PARTY") || line.includes("COMPANY") || line.includes("CONTRACTOR") || line.includes("INVESTOR") || line.includes("SIGNATORY"))) {
      if (!inSignatureBlock) {
        // Flush remaining paragraphs before building signatures block
        if (linesBuffer.length > 0) {
          latex += flushParagraphBuffer(linesBuffer) + "\n\n";
          linesBuffer = [];
        }
        latex += "\\vspace{1.5cm}\n\\noindent\n\\begin{tabularx}{\\textwidth}{XX}\n";
        inSignatureBlock = true;
      }
      
      // Parse signatures columns nicely
      latex += `\\textbf{${escapeLaTeX(line)}} & `;
      
      // Look ahead for signatures detail matching
      let col2Line = "";
      let j = i + 1;
      while (j < lines.length && !lines[j].trim().endsWith(":")) {
        const nextLine = lines[j].trim();
        if (nextLine.startsWith("By:") || nextLine.startsWith("Name:") || nextLine.startsWith("Title:") || nextLine.startsWith("Date:")) {
          col2Line += escapeLaTeX(nextLine) + " \\\\ \n";
          lines[j] = ""; // clear so we don't process it in outer loop
        } else if (nextLine.includes("___")) {
          col2Line += "By: \\underline{\\hspace{5cm}} \\\\ \n";
          lines[j] = "";
        }
        j++;
      }
      
      latex += `\\textbf{SIGNATORY:} \\\\ \n`;
      latex += ` & ${col2Line !== "" ? col2Line : "By: \\underline{\\hspace{5cm}} \\\\ \n"} \n`;
      
      // Check if we have another signature block immediately or close
      let hasNextSig = false;
      for (let k = j; k < Math.min(j + 3, lines.length); k++) {
        if (lines[k].trim().endsWith(":") && (lines[k].includes("PARTY") || lines[k].includes("RECEIVING") || lines[k].includes("CONTRACTOR") || lines[k].includes("INVESTOR"))) {
          hasNextSig = true;
          break;
        }
      }
      
      if (!hasNextSig) {
        latex += "\\end{tabularx}\n\n";
        inSignatureBlock = false;
      }
      continue;
    }
    
    // Normal lines pushed into buffer
    linesBuffer.push(line);
  }
  
  // Flush any left-over paragraphs
  if (linesBuffer.length > 0) {
    latex += flushParagraphBuffer(linesBuffer) + "\n";
  }
  
  // Check if we left signature tabular unclosed
  if (inSignatureBlock) {
    latex += "\\end{tabularx}\n";
  }
  
  latex += "\n\\end{document}\n";
  return latex;
}

function flushParagraphBuffer(buffer) {
  const paragraph = buffer.join(" ");
  
  // Detect Section Headers (e.g. 1. DEFINITION OF CONFIDENTIAL INFORMATION)
  const sectionMatch = paragraph.match(/^([0-9]+|[A-Z]+)\.\s+([A-Z\s]+)$/);
  if (sectionMatch) {
    return `\\section*{${escapeLaTeX(paragraph)}}`;
  }
  
  // Detect Preamble Title Recitals WITNESSETH / WHEREAS
  if (paragraph === "WITNESSETH:" || paragraph === "WITNESSETH") {
    return `\\begin{center}\n\\textbf{WITNESSETH}\n\\end{center}`;
  }
  
  if (paragraph.startsWith("WHEREAS")) {
    return `\\noindent \\textbf{${paragraph.slice(0, 7)}} ${escapeLaTeX(paragraph.slice(7))}`;
  }
  
  return escapeLaTeX(paragraph);
}

function escapeLaTeX(text) {
  if (!text) return "";
  return text
    .replace(/\\/g, "\\textbackslash ")
    .replace(/&/g, "\\&")
    .replace(/%/g, "\\%")
    .replace(/\$/g, "\\$")
    .replace(/_/g, "\\_")
    .replace(/#/g, "\\#")
    .replace(/{/g, "\\{")
    .replace(/}/g, "\\}")
    .replace(/~/g, "\\textasciitilde ")
    .replace(/\^/g, "\\textasciicircum ");
}

/* ==========================================================================
   REAL-TIME DRAFTED PAPER SYNCER
   ========================================================================== */

function syncVisualDocument(text, legaleseIssues, definedTerms) {
  // Sync the Visual Title Pane
  const lines = text.split("\n");
  let firstLine = lines[0].trim();
  
  if (firstLine === "") {
    renderedTitle.textContent = "LEGAL AGREEMENT";
  } else {
    renderedTitle.textContent = firstLine.toUpperCase();
  }
  
  // Build and style HTML for preview paper
  let bodyHtml = "";
  let paragraphBuffer = [];
  
  const processParagraph = (linesArr) => {
    const fullText = linesArr.join(" ");
    
    // Check if it is Section Header
    const sectionMatch = fullText.match(/^([0-9]+|[A-Z]+)\.\s+([A-Z\s]+)$/);
    if (sectionMatch) {
      return `<h2>${fullText}</h2>`;
    }
    
    // Check if WITNESSETH
    if (fullText.trim() === "WITNESSETH:" || fullText.trim() === "WITNESSETH") {
      return `<p style="text-align: center; font-weight:700; text-indent:0; margin-top:20px;">WITNESSETH:</p>`;
    }
    
    // Highlight Legalese & Defined Terms inside preview paper
    let highlightedText = escapeHtml(fullText);
    
    // 1. Highlight Defined Terms in double quotes
    definedTerms.forEach(item => {
      const termRegex = new RegExp(`"${item.term}"`, 'g');
      highlightedText = highlightedText.replace(termRegex, `<strong style="border-bottom:1.5px solid var(--accent-color); font-weight:600;">"${item.term}"</strong>`);
    });
    
    // 2. Highlight Legalese warnings (in visual preview, styled neatly)
    LEGALESE_DICTIONARY.forEach(dict => {
      dict.regex.lastIndex = 0;
      // We will perform exact word search for dictionary items
      const escapedTerm = dict.term.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const termRegex = new RegExp(`\\b${escapedTerm}\\b`, 'gi');
      
      highlightedText = highlightedText.replace(termRegex, (matched) => {
        return `<span class="legalese-warning-text" title="Archaic legalese term. Replace with '${dict.replacement}'">${matched}</span>`;
      });
    });
    
    // Indent paragraphs nicely unless recitals
    if (fullText.startsWith("WHEREAS")) {
      return `<p style="text-indent: 0; margin-top: 10px;"><strong>WHEREAS</strong>${highlightedText.slice(7)}</p>`;
    }
    
    return `<p>${highlightedText}</p>`;
  };
  
  // Parse through paragraphs
  let startIndex = 0;
  if (firstLine !== "" && firstLine === renderedTitle.textContent) {
    startIndex = 1;
  }
  
  for (let i = startIndex; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line === "") {
      if (paragraphBuffer.length > 0) {
        bodyHtml += processParagraph(paragraphBuffer);
        paragraphBuffer = [];
      }
      continue;
    }
    
    // Detect Signature layouts in preview
    if (line.endsWith(":") && (line.includes("PARTY") || line.includes("COMPANY") || line.includes("CONTRACTOR") || line.includes("INVESTOR"))) {
      if (paragraphBuffer.length > 0) {
        bodyHtml += processParagraph(paragraphBuffer);
        paragraphBuffer = [];
      }
      
      bodyHtml += `<div style="margin-top: 30px; font-weight: 700; border-top: 1px solid #ddd; padding-top: 15px;">${line}</div>`;
      continue;
    }
    
    if (line.startsWith("By:") || line.startsWith("Name:") || line.startsWith("Title:") || line.startsWith("Date:")) {
      bodyHtml += `<div style="font-size: 0.9rem; text-indent:0; margin-left:15px; margin-top:5px;">${line}</div>`;
      continue;
    }
    
    paragraphBuffer.push(line);
  }
  
  // Flush final paragraphs
  if (paragraphBuffer.length > 0) {
    bodyHtml += processParagraph(paragraphBuffer);
  }
  
  renderedBody.innerHTML = bodyHtml;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* ==========================================================================
   CLIPBOARD & EXPORT UTILITIES
   ========================================================================== */

function copyLatexToClipboard() {
  const code = latexOutput.textContent;
  navigator.clipboard.writeText(code).then(() => {
    const originalText = btnCopyLatex.innerHTML;
    btnCopyLatex.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2" width="16" height="16" style="display:inline; vertical-align:middle; margin-right:4px;">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      Copied!
    `;
    btnCopyLatex.style.borderColor = "var(--color-success)";
    
    setTimeout(() => {
      btnCopyLatex.innerHTML = originalText;
      btnCopyLatex.style.borderColor = "var(--border-color)";
    }, 2000);
  });
}

function downloadTexFile() {
  const code = latexOutput.textContent;
  const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.href = url;
  
  // Sanitize filename from document title
  let filename = renderedTitle.textContent.toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/(^_+|_+$)/g, "");
  
  link.download = filename ? `${filename}.tex` : "legal_contract.tex";
  
  document.body.appendChild(link);
  link.click();
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/* ==========================================================================
   VOICE DICTATION & SPEECH CLEANUP CONTROLLERS
   ========================================================================== */

function cleanTranscriptionText(rawText) {
  if (!rawText) return "";
  
  let text = rawText;
  
  // 1. Convert verbal punctuation commands
  text = text.replace(/\b(?:new paragraph|next paragraph)\b/gi, "\n\n");
  text = text.replace(/\b(?:new line|next line)\b/gi, "\n");
  text = text.replace(/\b(?:full stop|period)\b/gi, ".");
  text = text.replace(/\bcomma\b/gi, ",");
  text = text.replace(/\bcolon\b/gi, ":");
  text = text.replace(/\b(?:semicolon|semi colon)\b/gi, ";");
  text = text.replace(/\b(?:open quote|open quotes)\b/gi, '"');
  text = text.replace(/\b(?:close quote|close quotes)\b/gi, '"');
  
  // 2. Filter out filler speech ("ums", "ahs", "uhs", "ers" and their variations)
  // We match fillers and any optional preceding/trailing conjunctions (like "and", "or")
  // to avoid leaving dangling "and"s or "or"s in the sentence.
  const fillers = [
    /\b(?:and\s+|or\s+)?(?:um+s?|uh+s?|ah+s?|er+s?|eh+s?|hm+s?|err+s?)(?:\s+and|\s+or)?\b/gi,
    /\b(?:you know|sort of|kind of|like)\b/gi
  ];
  fillers.forEach(regex => {
    text = text.replace(regex, "");
  });
  
  // 3. Clean up double repeated words (stutters: e.g. "the the", "we we")
  // Run it twice to catch multiple stutters
  text = text.replace(/\b(\w+)\s+\1\b/gi, "$1");
  text = text.replace(/\b(\w+)\s+\1\b/gi, "$1");
  
  // 4. Sanitize whitespace around punctuation
  text = text.replace(/\s+([.,;:?!])/g, "$1");
  text = text.replace(/([.,;:?!])(?=[^\s\d])/g, "$1 "); // Ensure space after punctuation (excluding digits)
  
  // 5. Clean up duplicate or messy punctuation resulting from filler removal
  text = text.replace(/,\s*\./g, ".");
  text = text.replace(/\.\s*,/g, ".");
  text = text.replace(/,\s*,+/g, ",");
  text = text.replace(/;+/g, ";");
  
  // 6. Ensure single spacing and trim whitespace
  text = text.replace(/\s+/g, " ");
  text = text.trim();
  
  // 7. Capitalize sentences
  text = text.replace(/(^\s*|[.!?]\s+)([a-z])/g, (match, separator, char) => {
    return separator + char.toUpperCase();
  });
  
  return text;
}

function toggleDictation() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    alert("Speech recognition is not supported in this browser. Please use Chrome, Safari, or Edge.");
    return;
  }
  
  if (isRecordingSpeech) {
    // Stop recording
    if (speechRecognitionInstance) {
      speechRecognitionInstance.stop();
    }
    return;
  }
  
  // Start recording
  speechRecognitionInstance = new SpeechRecognition();
  speechRecognitionInstance.continuous = true;
  speechRecognitionInstance.interimResults = false; // final results only for better cleanup
  speechRecognitionInstance.lang = "en-US";
  
  speechRecognitionInstance.onstart = () => {
    isRecordingSpeech = true;
    btnDictate.classList.add("btn-recording");
    btnDictate.innerHTML = `
      <span class="mic-pulse-dot"></span>
      🔴 Recording...
    `;
    console.log("Speech recognition active...");
  };
  
  speechRecognitionInstance.onresult = (event) => {
    let resultText = "";
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        resultText += event.results[i][0].transcript + " ";
      }
    }
    
    if (resultText.trim() === "") return;
    
    // Clean up transcription (strip ums, ahs, stutters)
    const cleanedText = cleanTranscriptionText(resultText);
    
    // Insert text at cursor position in editor
    insertTextAtCursor(cleanedText);
  };
  
  speechRecognitionInstance.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
    stopSpeechRecordingUI();
  };
  
  speechRecognitionInstance.onend = () => {
    stopSpeechRecordingUI();
  };
  
  speechRecognitionInstance.start();
}

function stopSpeechRecordingUI() {
  isRecordingSpeech = false;
  btnDictate.classList.remove("btn-recording");
  btnDictate.innerHTML = `
    <span class="mic-pulse-dot"></span>
    🎤 Dictate
  `;
}

function insertTextAtCursor(text) {
  editor.focus();
  const selection = window.getSelection();
  
  if (!selection.rangeCount) {
    editor.innerText += text;
    analyzeDocument();
    return;
  }
  
  const range = selection.getRangeAt(0);
  
  if (!editor.contains(range.commonAncestorContainer)) {
    editor.innerText += text;
    analyzeDocument();
    return;
  }
  
  range.deleteContents();
  const textNode = document.createTextNode(text);
  range.insertNode(textNode);
  
  // Position caret after inserted text
  range.setStartAfter(textNode);
  range.setEndAfter(textNode);
  selection.removeAllRanges();
  selection.addRange(range);
  
  // Re-run compilers
  analyzeDocument();
}

/* ==========================================================================
   PLAIN ENGLISH CONTRACT READER ENGINE
   ========================================================================== */

function compilePlainEnglishReader(text) {
  if (!plainReaderBody) return;
  
  plainReaderBody.innerHTML = "";
  
  if (text.trim() === "") {
    plainReaderBody.innerHTML = `<div class="empty-state">Insert a contract to view its plain English translation here...</div>`;
    return;
  }
  
  // Split into paragraphs/sections
  const paragraphs = text.split(/\n\n+/);
  
  paragraphs.forEach((para) => {
    const trimmed = para.trim();
    if (trimmed === "" || trimmed.length < 10) return;
    
    let severity = "preamble"; // preamble, covenant, warning, caution
    let title = "Contract Clause";
    let explanation = "The parties agree to standard operational terms.";
    let badgeText = "Preamble";
    
    // Perform keyword analysis to classify paragraph
    if (/\b(?:mutual non-disclosure agreement|independent contractor agreement|seed stage term sheet|deed of contract)\b/i.test(trimmed)) {
      severity = "preamble";
      title = "Agreement Header";
      explanation = "Defines the type of legal agreement being signed.";
      badgeText = "Structure";
    } 
    else if (/\b(by and between|entered into|dated as of|effective date)\b/i.test(trimmed)) {
      severity = "preamble";
      title = "Parties and Effective Date";
      explanation = "Identifies who is signing the contract and establishes the exact date it takes effect.";
      badgeText = "Signatories";
    }
    else if (/\bwitnesseth\b/i.test(trimmed) || /\bwhereas\b/i.test(trimmed)) {
      severity = "preamble";
      title = "Recitals (Preamble)";
      explanation = "Explains the background reasons why the parties are entering this contract.";
      badgeText = "Recitals";
    }
    else if (/\bdefinition of confidential information\b/i.test(trimmed) || (/\bconfidential information\b/i.test(trimmed) && /\bmean\b/i.test(trimmed))) {
      severity = "covenant";
      title = "Scope of Secrecy";
      explanation = "Defines what specific information is considered secret. Be sure oral disclosures are put in writing within 30 days.";
      badgeText = "Covenant";
    }
    else if (/\bexclusively to Company\b/i.test(trimmed) && /\bwork-made-for-hire\b/i.test(trimmed)) {
      severity = "caution";
      title = "Unilateral IP Transfer";
      explanation = "CAUTION: You lose ownership of all code and designs immediately. There is no protection for your pre-existing libraries, which could block you from reusing your own tools.";
      badgeText = "IP Trap";
    }
    else if (/\bpre-existing code\b/i.test(trimmed) && /\bContractor IP\b/i.test(trimmed)) {
      severity = "covenant";
      title = "Balanced IP Ownership";
      explanation = "SAFE CLAUSE: You retain ownership of your pre-existing tools and libraries, granting the company a license to use them embedded in the work product.";
      badgeText = "Safe IP";
    }
    else if (/\bindemnify and hold harmless\b/i.test(trimmed) && /\bany and all losses\b/i.test(trimmed) && !/\blimited to\b/i.test(trimmed)) {
      severity = "caution";
      title = "Uncapped Liability Trap";
      explanation = "CAUTION: You agree to cover unlimited losses, legal fees, or damages. If there is a dispute, you could face massive financial liability with no cap.";
      badgeText = "Indemnity Trap";
    }
    else if (/\blimit.*liability\b/i.test(trimmed) || /\bshall not exceed Ten Thousand Dollars\b/i.test(trimmed)) {
      severity = "covenant";
      title = "Capped Liability Protection";
      explanation = "SAFE CLAUSE: Liability is capped at direct damages up to $10,000. Indirect, special, or consequential damages are completely waived.";
      badgeText = "Safe Liability";
    }
    else if (/\bduration of their secrecy\b/i.test(trimmed) && /\btrade secrets\b/i.test(trimmed)) {
      severity = "warning";
      title = "Infinite Secrecy Duration";
      explanation = "WARNING: Forces you to protect trade secrets forever. This is an infinite compliance burden. Standard corporate NDAs terminate in 3-5 years.";
      badgeText = "Lock-In";
    }
    else if (/\bthree \(3\) years from the Effective Date\b/i.test(trimmed) && /\bautomatically expire\b/i.test(trimmed)) {
      severity = "covenant";
      title = "Confidentiality Term Limit";
      explanation = "SAFE CLAUSE: Your confidentiality obligations automatically expire three (3) years from the effective date, allowing final contract closure.";
      badgeText = "Safe Term";
    }
    else if (/\bgoverned by\b/i.test(trimmed) || /\blaws of the state\b/i.test(trimmed)) {
      severity = "preamble";
      title = "Governing Law (Jurisdiction)";
      explanation = "Determines which state's laws will resolve contract disputes (e.g. Delaware, California, or New York). Any lawsuit must be filed there.";
      badgeText = "Jurisdiction";
    }
    else if (/\bIN WITNESS WHEREOF\b/i.test(trimmed) || /\bBy:\s*_____\b/i.test(trimmed)) {
      severity = "preamble";
      title = "Signatures Block";
      explanation = "Binding sign-off section. Once signed by authorized corporate representatives, the contract is legally active.";
      badgeText = "Execution";
    }
    else if (/\bpay\b/i.test(trimmed) || /\bfee\b/i.test(trimmed) || /\bcompensation\b/i.test(trimmed)) {
      severity = "covenant";
      title = "Compensation & Fees";
      explanation = "Defines how much you get paid (e.g., $100 per hour) and the invoice processing schedule (e.g., within 15 days).";
      badgeText = "Payment";
    }
    else if (/\bshall\b/i.test(trimmed) || /\bagrees to\b/i.test(trimmed)) {
      severity = "covenant";
      title = "Contractual Obligation";
      explanation = "Establishes a binding duty on a party. In legal documents, the word 'shall' marks mandatory covenants.";
      badgeText = "Covenant";
    }

    const card = document.createElement("div");
    card.className = `plain-reader-card card-${severity}`;
    
    card.innerHTML = `
      <div class="plain-reader-card-header">
        <span class="plain-reader-card-title">${title}</span>
        <span class="plain-reader-card-badge">${badgeText}</span>
      </div>
      <div class="plain-reader-card-jargon">${escapeHtml(trimmed)}</div>
      <div class="plain-reader-card-simple">${explanation}</div>
    `;
    
    plainReaderBody.appendChild(card);
  });
}
