/* ==========================================================================
   CASE IN A BOX - CORE INTELLIGENCE ENGINE & CHATBOT STATES
   ========================================================================== */

// --- Synthetic Case Pack Configurations ---
const CASES_DB = {
  deposit: {
    clientName: "Jamie Vance",
    defendantName: "Birmingham Rentals Ltd",
    caseType: "Housing / Tenancy Deposit Dispute",
    lawCitation: "Housing Act 2004 Section 213 & 214",
    statutesHtml: `<h4>UK Housing Act 2004</h4>
                   <p><strong>Section 213 (Compliance)</strong>: Landlords must secure tenancy deposits in an authorized government-approved scheme (DPS, TDS, or MyDeposits) within thirty (30) days of receipt, and provide the tenant with formal 'Prescribed Information'.</p>
                   <p><strong>Section 214 (Sanctions)</strong>: In the event of non-compliance, courts shall order the landlord to return the deposit and pay statutory compensation of <strong>not less than 1x and not more than 3x</strong> the deposit amount.</p>`,
    evidenceSlots: [
      { id: "tenancy-doc", label: "Tenancy Agreement", filename: "Tenancy_Agreement_Redacted.pdf", size: "1.4 MB", verifiedMode: "Document Layout OCR" },
      { id: "bank-doc", label: "Bank Payment Proof", filename: "Bank_Statement_Aug2025.png", size: "840 KB", verifiedMode: "Faster Payments Check" },
      { id: "registry-doc", label: "Scheme Registry Search", filename: "DPS_Registry_Search_Negative.png", size: "480 KB", verifiedMode: "Scheme Verification API" }
    ],
    initialStatement: "I paid a £980 flat deposit in Birmingham, but my landlord never protected it in a government scheme.",
    dialogStates: [
      {
        question: "Hello, I am Aiden. I will gather your case facts and evidence to build a Verified Case Brief for your legal team. Let's start with your opening statement. Could you describe what happened?",
        userAnswer: "I paid a £980 flat deposit in Birmingham, but my landlord never protected it in a government scheme.",
        quickReplies: ["flat address: 12 Oak Gardens", "Birmingham Flat", "Rent: £980/month"]
      },
      {
        question: "I've triaged your case under UK Tenancy Law (Housing Act 2004 Section 213). Landlords must register deposits with an approved government scheme within 30 days. Did you rent this property under an Assured Shorthold Tenancy (AST), and what is the flat address?",
        userAnswer: "Yes, AST flat address: 12 Oak Gardens, Birmingham.",
        quickReplies: ["Deposit paid 1st Aug 2025", "AST signed", "Deposit amount £980"]
      },
      {
        question: "Excellent. Under the Housing Act 2004, AST deposits must be secured. To verify the claim, please upload your **Tenancy Agreement** and **Bank Payment Proof** showing the £980 deposit transfer.",
        userAnswer: "I have uploaded the Tenancy Agreement and Bank Statement transfer.",
        triggerUpload: ["tenancy-doc", "bank-doc"],
        quickReplies: ["I checked the DPS registry", "No Prescribed Info received", " Landlord is unresponsive"]
      },
      {
        question: "Great, I've verified the tenancy and payment proofs! Have you run searches on the three UK registries (DPS, TDS, MyDeposits)? If so, please upload the **Scheme Registry Search** screenshots showing no records.",
        userAnswer: "Yes, I checked and there is no record. I have uploaded the search screenshot.",
        triggerUpload: ["registry-doc"],
        quickReplies: ["Yes, I'm seeking compensation", "Statutory compensation maximum", "Ready for lawyer review"]
      },
      {
        question: "Terrific! All required evidence is verified. Under Section 214 of the Housing Act 2004, the landlord has violated statutory duties. You are entitled to a full return of your £980, plus statutory compensation of up to 3x (£2,940). Your verified Case Brief is fully compiled! Click 'Export Case Brief' to hand off to your lawyer.",
        userAnswer: "Thank you Aiden! The Case Brief looks perfect.",
        quickReplies: ["Download PDF Brief", "Copy Brief Markdown", "Exit Intake Simulator"]
      }
    ],
    facts: [
      "Assured Shorthold Tenancy (AST) commenced on 1st August 2025.",
      "Tenancy deposit of £980.00 was paid in full to Birmingham Rentals Ltd.",
      "Deposit was never registered with DPS, TDS, or MyDeposits registries.",
      "Statutory 30-day compliance window has elapsed without action.",
      "Landlord failed to serve the required 'Prescribed Information' to the tenant."
    ],
    timeline: [
      { date: "01/08/2025", event: "Jamie Vance pays £980 deposit to Birmingham Rentals Ltd." },
      { date: "31/08/2025", event: "Statutory 30-day protection window expires (Housing Act 2004)." },
      { date: "01/10/2025", event: "Tenant executes DPS search, yielding negative registration records." },
      { date: "26/05/2026", event: "Intake completed. Aiden triages claim under Section 214." }
    ],
    nextSteps: "England & Wales Jurisdiction. Merit Level: HIGH (95%). Clear statutory breach. Landlord strictly liable for £980 return plus up to £2,940 statutory compensation."
  },
  
  bmw: {
    clientName: "Marcus Cole",
    defendantName: "Bavarian Motors Dealers",
    caseType: "Consumer Rights Act 2015 (Defective Goods)",
    lawCitation: "UK Consumer Rights Act 2015 Sections 9 & 20",
    statutesHtml: `<h4>UK Consumer Rights Act 2015</h4>
                   <p><strong>Section 9 (Satisfactory Quality)</strong>: Goods sold by professional dealers to consumers must be of satisfactory quality, fit for purpose, and match description. The dealer cannot contract out of these terms using 'sold as seen' clauses.</p>
                   <p><strong>Section 20 (Right to Reject)</strong>: If a major defect arises within <strong>thirty (30) days</strong> of purchase, the consumer has the short-term right to reject the goods for a full cash refund, with no obligation to let the dealer attempt repairs first.</p>`,
    evidenceSlots: [
      { id: "purchase-doc", label: "Purchase Invoice", filename: "BMW_Purchase_Invoice.pdf", size: "2.1 MB", verifiedMode: "Invoice Data Extraction" },
      { id: "v5c-doc", label: "V5C Registration", filename: "V5C_Logbook_Cole.png", size: "1.1 MB", verifiedMode: "DVLA Database Sync" },
      { id: "diagnostic-doc", label: "Mechanic's Diagnostic", filename: "Diagnostic_Report_Turbo.pdf", size: "750 KB", verifiedMode: "VAT Mechanic Stamp" }
    ],
    initialStatement: "I purchased a used BMW for £14,500 on May 15th, but the turbocharger failed after 12 days. The dealer says it was sold as seen.",
    dialogStates: [
      {
        question: "Hello, I am Aiden. I will gather your case facts and evidence to build a Verified Case Brief for your legal team. Let's start with your opening statement. Could you describe what happened?",
        userAnswer: "I purchased a used BMW for £14,500 on May 15th, but the turbocharger failed after 12 days. The dealer says it was sold as seen.",
        quickReplies: ["Bought as private consumer", "Failed on 27th May", "BMW 3 Series"]
      },
      {
        question: "I've triaged your case under the Consumer Rights Act 2015. Under Section 20, consumers have an absolute 'Short-term Right to Reject' defective goods within 30 days of purchase for a full refund. Did you buy this car as a private consumer, and what is the current mileage?",
        userAnswer: "Yes, bought as a private consumer. Mileage is 64,200.",
        quickReplies: ["Failing turbocharger", "Diagnostic report available", "Dealer refuses refund"]
      },
      {
        question: "Under UK law, 'sold as seen' holds zero legal weight for consumer sales. Professional dealers cannot contract out of statutory consumer rights. Please upload your **Purchase Invoice** and a **V5C Registration** to establish ownership and purchase date.",
        userAnswer: "I have uploaded the V5C logbook and the invoice.",
        triggerUpload: ["purchase-doc", "v5c-doc"],
        quickReplies: ["Uploaded mechanic's report", "Dealer ignored rejection email", "Window is closing fast"]
      },
      {
        question: "Fantastic! Documents verified. Now, to prove the defect occurred inside the 30-day window and is of a major quality concern, please upload the **Mechanic's Diagnostic Report** showing the turbocharger fault.",
        userAnswer: "I have uploaded the diagnostic report.",
        triggerUpload: ["diagnostic-doc"],
        quickReplies: ["Yes, I rejected it in writing", "Rejection letter sent", "Dealer cited 'sold as seen'"]
      },
      {
        question: "Superb. All core files are verified. You have exercised your Short-Term Right to Reject under Section 20 of the CRA 2015 within 12 days of purchase. The dealer is legally obligated to issue a full refund of £14,500. Your Verified Case Brief is fully compiled! Click 'Export Case Brief' to hand off to your lawyer.",
        userAnswer: "Excellent, thank you Aiden!",
        quickReplies: ["Export PDF Brief", "Copy Markdown for Lawyer", "Show Action Timeline"]
      }
    ],
    facts: [
      "Marcus Cole purchased used BMW (Reg: KV16 XTR) from Bavarian Motors for £14,500.00.",
      "Marcus acted strictly as a private consumer, affording full CRA 2015 statutory protection.",
      "A failing turbocharger occurred on day 12 of possession (major mechanical fault).",
      "Defect occurred well within the 30-day Short-Term Right to Reject statutory window.",
      "Dealer's defense of 'sold as seen' is legally invalid under Section 31 of the CRA 2015."
    ],
    timeline: [
      { date: "15/05/2026", event: "Marcus Cole purchases used BMW for £14,500.00 and takes delivery." },
      { date: "27/05/2026", event: "Blown turbocharger occurs during operation (12 days post-delivery)." },
      { date: "28/05/2026", event: "Vauxhall independent garage executes VAT diagnostic confirming turbo failure." },
      { date: "29/05/2026", event: "Intake completed. Aiden triages under CRA 2015 Section 20. Rejection window expires on 14/06/2026." }
    ],
    nextSteps: "English Law Jurisdiction. Merit Level: HIGH (98%). Direct violation of CRA 2015 Section 9. Consumer has active short-term rejection rights. Dealer must issue full £14,500 refund."
  },
  
  photographer: {
    clientName: "Danielle Vance",
    defendantName: "Iris-Visions Photography",
    caseType: "Breach of Contract & Unfair Contract Terms",
    lawCitation: "UK Consumer Rights Act 2015 Section 50 & 62",
    statutesHtml: `<h4>UK Consumer Rights Act 2015 / Common Law</h4>
                   <p><strong>Section 50 (Binding Terms)</strong>: Any statements or representations made by a service provider (via text, Instagram DMs, or emails) about the service are deemed contractually binding terms of the agreement.</p>
                   <p><strong>Section 62 (Unfair Terms)</strong>: Liability caps that attempt to limit damages to the total paid fee are subject to the test of 'fairness'. In cases of absolute failure to perform, a full liability limitation may be declared void as an unfair contract term.</p>`,
    evidenceSlots: [
      { id: "instagram-doc", label: "Instagram DM Logs", filename: "Instagram_DMs_Redacted.pdf", size: "920 KB", verifiedMode: "Chat History Timestamp" },
      { id: "invoice-doc", label: "Invoice & T&Cs", filename: "Iris_Visions_Invoice.pdf", size: "1.2 MB", verifiedMode: "T&Cs Clause Parsing" },
      { id: "payments-doc", label: "Payment Proofs", filename: "Payment_Transfers_2500.png", size: "640 KB", verifiedMode: "Bank PDF Audit" }
    ],
    initialStatement: "Our wedding photographer booked on Instagram for £2,500 didn't show up at all, and is not replying to our messages.",
    dialogStates: [
      {
        question: "Hello, I am Aiden. I will gather your case facts and evidence to build a Verified Case Brief for your legal team. Let's start with your opening statement. Could you describe what happened?",
        userAnswer: "Our wedding photographer booked on Instagram for £2,500 didn't show up at all, and is not replying to our messages.",
        quickReplies: ["Paid £2,500 upfront", "Instagram booking DMs", "Wedding was 23rd May"]
      },
      {
        question: "This is a severe breach of contract. A total failure to perform cannot be shielded by a generic force majeure clause unless there was an actual Act of God or crisis. Did the photographer give any explanation, and how much did you pay in total?",
        userAnswer: "They gave no explanation at all and went completely silent. We paid the full £2,500 fee upfront.",
        quickReplies: ["Force majeure clause in T&Cs", "Unanswered messages log", "Wedding day ruined"]
      },
      {
        question: "Under Section 50 of the Consumer Rights Act 2015, representations made by a service provider (even on Instagram) are binding. To establish the terms, please upload the **Instagram DM Logs** showing booking details and the **Invoice & T&Cs**.",
        userAnswer: "I have uploaded the booking DMs and invoice contract.",
        triggerUpload: ["instagram-doc", "invoice-doc"],
        quickReplies: ["Upload Bank transfer proofs", "Paid in three installments", "Seeking refund + distress damages"]
      },
      {
        question: "Verified! We have the written contract and the clear Instagram terms. Now, to prove the financial loss, please upload the **Payment Proofs** showing the £2,500 bank transfers.",
        userAnswer: "I have uploaded the payment proofs.",
        triggerUpload: ["payments-doc"],
        quickReplies: ["Photographer blocked us", "Want full refund", "Ready for handoff"]
      },
      {
        question: "Absolute breach of contract confirmed. The liability cap limiting damages to the paid fee is highly contestable under UK Unfair Terms laws (CRA 2015 Section 62) due to complete performance failure. Your Verified Case Brief is fully compiled! Click 'Export Case Brief' to hand off to your lawyer.",
        userAnswer: "Thank you Aiden! We are ready to take legal action.",
        quickReplies: ["Export PDF Brief", "Copy Markdown for Court", "View Case Merit Score"]
      }
    ],
    facts: [
      "Danielle booked Iris-Visions Photography for wedding coverage on 23rd May 2026.",
      "Contract was negotiated and confirmed via binding Instagram DM terms (CRA 2015 Section 50).",
      "Full consideration of £2,500.00 was pre-paid across three bank transfers.",
      "Photographer executed an absolute failure of performance (no-show on wedding day).",
      "Liability limit and force majeure clauses in T&Cs are highly contestable as 'unfair contract terms' (Section 62)."
    ],
    timeline: [
      { date: "15/01/2026", event: "Danielle Vance books photographer via Instagram and pays initial £500 deposit." },
      { date: "01/04/2026", event: "Danielle pays remaining £2,000 balance in two invoice installments." },
      { date: "23/05/2026", event: "Wedding day. Photographer fails to appear; attempts to contact yield no replies." },
      { date: "29/05/2026", event: "Intake completed. Aiden triages under CRA 2015 Section 50 & 62." }
    ],
    nextSteps: "UK Common Law Jurisdiction. Merit Level: VERY HIGH (95%). Absolute failure to perform. Pre-paid consideration must be returned in full, plus potential additional damages for breach."
  }
};

// --- App State ---
const state = {
  activeScenario: "deposit",
  currentStateIndex: 0,
  uploadedDocs: new Set(),
  meritScore: 0,
  caseVerified: false
};

// --- Initial setup on window load ---
window.addEventListener("DOMContentLoaded", () => {
  // Bind click selectors to Simulator Cards
  const cards = document.querySelectorAll(".deck-card");
  cards.forEach(card => {
    card.addEventListener("click", (e) => {
      const scenarioKey = card.getAttribute("data-scenario");
      
      // Toggle card visual active states
      cards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      initializeIntakeScenario(scenarioKey);
    });
  });
  
  // Bind input key triggers & buttons
  document.getElementById("btn-chat-send").addEventListener("click", handleUserMessageInput);
  document.getElementById("chat-textarea").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleUserMessageInput();
    }
  });
  
  document.getElementById("btn-export-brief").addEventListener("click", exportBriefToDoc);
  document.getElementById("btn-copy-brief").addEventListener("click", copyBriefMarkdown);
  
  // Initialize Default Scenario
  initializeIntakeScenario("deposit");
});

/* ==========================================================================
   SCENARIO SIMULATOR INITIALIZER
   ========================================================================== */

function initializeIntakeScenario(scenarioKey) {
  state.activeScenario = scenarioKey;
  state.currentStateIndex = 0;
  state.uploadedDocs.clear();
  state.meritScore = 15; // opening statement adds 15% merit triage
  state.caseVerified = false;
  
  const caseData = CASES_DB[scenarioKey];
  
  // 1. Reset Chat history with bot opening greeting
  const chatHistory = document.getElementById("chat-history");
  chatHistory.innerHTML = "";
  
  // 2. Clear Brief details
  document.getElementById("brief-case-id").textContent = `TRIAGE-2026-05-${scenarioKey.toUpperCase().slice(0, 3)}`;
  document.getElementById("brief-client-name").textContent = caseData.clientName;
  document.getElementById("brief-defendant-name").textContent = caseData.defendantName;
  document.getElementById("brief-case-type").textContent = caseData.caseType;
  
  document.getElementById("brief-summary-text").textContent = `Triage Initialized. Client statement: "${caseData.initialStatement}"`;
  document.getElementById("brief-timeline-body").innerHTML = `<div class="empty-state-brief">Factual answers required to populate timeline...</div>`;
  document.getElementById("brief-facts-body").innerHTML = `<li class="empty-state-brief">Answering AI prompts will build these facts in-context...</li>`;
  document.getElementById("brief-statutes-body").innerHTML = caseData.statutesHtml;
  
  // Reset Table
  document.getElementById("brief-evidence-body").innerHTML = `
    <tr>
      <td colspan="3" class="empty-state-brief" style="text-align:center;">No documents uploaded. Complete evidence checkmarks inside the Evidence Room.</td>
    </tr>
  `;
  
  // 3. Render Evidence checklist slots on the right
  renderEvidenceChecklist(caseData.evidenceSlots);
  
  // 4. Render Simulated mock files inside the upload drawer
  renderMockUploadButtons(caseData.evidenceSlots);
  
  // 5. Fire Aiden's opening prompt
  triggerBotResponse(caseData.dialogStates[0].question, caseData.dialogStates[0].quickReplies);
  
  // 6. Update merit progress
  updateMeritProgress(state.meritScore);
  
  // Reset Action triage indicators
  updateTriageHandoffStatus("pending", "Analyzing Opening Statement...");
}

/* ==========================================================================
   CONVERSATIONAL CORE CHATBOT ENGINE
   ========================================================================== */

function triggerBotResponse(text, suggestions) {
  const chatHistory = document.getElementById("chat-history");
  
  // Renders a loading typing bubble
  const typingDiv = document.createElement("div");
  typingDiv.className = "typing-indicator";
  typingDiv.id = "typing-indicator-node";
  typingDiv.innerHTML = `
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;
  chatHistory.appendChild(typingDiv);
  chatHistory.scrollTop = chatHistory.scrollHeight;
  
  setTimeout(() => {
    // Remove typing bubble
    const node = document.getElementById("typing-indicator-node");
    if (node) node.remove();
    
    // Append actual Aiden card
    appendChatBubble("bot", text);
    
    // Render suggested responses capsules
    renderQuickReplies(suggestions);
  }, 900); // 900ms delay simulates active parsing thoughts
}

function appendChatBubble(sender, text) {
  const chatHistory = document.getElementById("chat-history");
  const bubble = document.createElement("div");
  bubble.className = `message-bubble ${sender}`;
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  bubble.innerHTML = `
    <div class="message-text">${text}</div>
    <div class="message-meta">${sender === 'bot' ? 'Aiden' : 'Client'} • ${time}</div>
  `;
  
  chatHistory.appendChild(bubble);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

function renderQuickReplies(replies) {
  const container = document.getElementById("chat-suggestions");
  container.innerHTML = "";
  
  if (!replies || replies.length === 0) return;
  
  replies.forEach(replyText => {
    const pill = document.createElement("button");
    pill.className = "reply-pill";
    pill.textContent = replyText;
    
    // Clicking a quick-reply copies it to input and sends it
    pill.addEventListener("click", () => {
      document.getElementById("chat-textarea").value = replyText;
      handleUserMessageInput();
    });
    
    container.appendChild(pill);
  });
}

function handleUserMessageInput() {
  const inputEl = document.getElementById("chat-textarea");
  const userText = inputEl.value.trim();
  if (userText === "") return;
  
  // Clear input
  inputEl.value = "";
  
  // Append user message to thread
  appendChatBubble("user", userText);
  
  // Clear suggested quick replies
  document.getElementById("chat-suggestions").innerHTML = "";
  
  // Logic parsing state transition
  state.currentStateIndex++;
  const caseData = CASES_DB[state.activeScenario];
  
  if (state.currentStateIndex < caseData.dialogStates.length) {
    const nextState = caseData.dialogStates[state.currentStateIndex];
    
    // Update live facts and timeline progress in Brief parchment dynamically
    updateBriefParchmentOnProgress();
    
    // Check if the current state triggers an automated document upload prompt
    if (nextState.triggerUpload) {
      setTimeout(() => {
        // AI comments on the document request
        triggerBotResponse(nextState.question, nextState.quickReplies);
      }, 600);
    } else {
      setTimeout(() => {
        triggerBotResponse(nextState.question, nextState.quickReplies);
      }, 600);
    }
  } else {
    // Intake finished! Confirm final legal merit
    state.meritScore = 100;
    updateMeritProgress(100);
    state.caseVerified = true;
    
    updateBriefParchmentOnProgress();
    
    setTimeout(() => {
      appendChatBubble("bot", "Verified Case Brief generated successfully! Under English Law, we have compiled an airtight evidentiary record. Click 'Export Case Brief' on the right to download a print-ready document ready for your attorney.");
      updateTriageHandoffStatus("active", "VERIFIED BRIEF - Ready for Counsel");
    }, 1000);
  }
}

/* ==========================================================================
   THE EVIDENCE ROOM & FILE DROPS
   ========================================================================== */

function renderEvidenceChecklist(slots) {
  const container = document.getElementById("evidence-room-checklist");
  container.innerHTML = "";
  
  slots.forEach(slot => {
    const card = document.createElement("div");
    card.className = "evidence-slot";
    card.id = `evidence-slot-${slot.id}`;
    
    card.innerHTML = `
      <div class="evidence-check-circle"></div>
      <div class="evidence-meta">
        <h4>${slot.label}</h4>
        <span class="evidence-status-label" id="evidence-status-txt-${slot.id}">Required File</span>
      </div>
    `;
    
    container.appendChild(card);
  });
}

function renderMockUploadButtons(slots) {
  const container = document.getElementById("mock-upload-buttons");
  container.innerHTML = "";
  
  slots.forEach(slot => {
    const btn = document.createElement("button");
    btn.className = "btn-upload-sim";
    btn.id = `btn-sim-upload-${slot.id}`;
    btn.textContent = `📎 Upload ${slot.label}`;
    
    btn.addEventListener("click", () => {
      triggerSimulatedFileUpload(slot);
    });
    
    container.appendChild(btn);
  });
}

function triggerSimulatedFileUpload(slot) {
  if (state.uploadedDocs.has(slot.id)) return; // already uploaded
  
  // Trigger chatbot confirmation
  appendChatBubble("user", `[Uploaded Evidence: ${slot.filename}]`);
  
  // Mark slot green inside Evidence Room
  const slotCard = document.getElementById(`evidence-slot-${slot.id}`);
  if (slotCard) {
    slotCard.classList.add("verified");
  }
  
  const statusTxt = document.getElementById(`evidence-status-txt-${slot.id}`);
  if (statusTxt) {
    statusTxt.textContent = "VERIFIED ✓";
  }
  
  // Hide simulated button to prevent multiple uploads
  const simBtn = document.getElementById(`btn-sim-upload-${slot.id}`);
  if (simBtn) {
    simBtn.style.display = "none";
  }
  
  // Add to app state uploaded list
  state.uploadedDocs.add(slot.id);
  
  // Calculate merit increase: Each verified document increases merit significantly!
  state.meritScore = Math.min(95, state.meritScore + 25);
  updateMeritProgress(state.meritScore);
  
  // Sync Brief evidence logs
  appendEvidenceRowToBrief(slot);
  
  // Let chatbot respond
  setTimeout(() => {
    appendChatBubble("bot", `Received and verified document "${slot.filename}" via ${slot.verifiedMode}. The hash checks out. Gaps are closing.`);
    
    // Automatically transition dialogue state if user was waiting for document prompt
    const caseData = CASES_DB[state.activeScenario];
    const currentState = caseData.dialogStates[state.currentStateIndex];
    
    if (currentState.triggerUpload && currentState.triggerUpload.includes(slot.id)) {
      handleUserMessageInput();
    }
  }, 800);
}

function appendEvidenceRowToBrief(slot) {
  const tableBody = document.getElementById("brief-evidence-body");
  
  // Clear empty state row if first document
  if (state.uploadedDocs.size === 1) {
    tableBody.innerHTML = "";
  }
  
  const row = document.createElement("tr");
  // Generate random MD5-like checksum hash
  const randomHash = Math.random().toString(36).substring(2, 8).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
  
  row.innerHTML = `
    <td><strong>${slot.label}</strong><br><span style="font-family:var(--font-mono); font-size:0.65rem; color:var(--text-muted);">${slot.filename} (${slot.size})</span></td>
    <td>${slot.verifiedMode}</td>
    <td style="color:var(--color-success); font-weight:600; font-size:0.7rem;">✓ AUDITED SHA-256 [${randomHash}]</td>
  `;
  
  tableBody.appendChild(row);
}

/* ==========================================================================
   BRIEF PARCHMENT LIVE SYSTEM
   ========================================================================== */

function updateBriefParchmentOnProgress() {
  const caseData = CASES_DB[state.activeScenario];
  const totalStates = caseData.dialogStates.length;
  
  // Progressively add factual details onto paper brief based on how far chat goes
  
  // 1. Executive Summary updates
  if (state.currentStateIndex >= 1) {
    document.getElementById("brief-summary-text").innerHTML = `This triaged case brief summarizes a formal claim by <strong>${caseData.clientName}</strong> against <strong>${caseData.defendantName}</strong> under UK consumer and contract guidelines. Evidence audits indicate major non-compliance by the Defendant. The claim has been triaged for urgent review.`;
  }
  
  // 2. Timeline updates
  if (state.currentStateIndex >= 2) {
    let timelineHtml = "";
    caseData.timeline.forEach((item, index) => {
      // Only show timeline events relative to conversation state progress
      if (index <= state.currentStateIndex) {
        timelineHtml += `
          <div class="timeline-event">
            <span class="timeline-date">${item.date}</span>
            <strong>${item.event.split(" ")[0]}</strong> ${item.event.split(" ").slice(1).join(" ")}
          </div>
        `;
      }
    });
    document.getElementById("brief-timeline-body").innerHTML = timelineHtml;
  }
  
  // 3. Key Legal Facts list updates
  if (state.currentStateIndex >= 3) {
    let factsHtml = "";
    caseData.facts.forEach((fact, index) => {
      if (index <= state.currentStateIndex) {
        factsHtml += `<li>✓ ${fact}</li>`;
      }
    });
    document.getElementById("brief-facts-body").innerHTML = factsHtml;
  }
}

function updateMeritProgress(score) {
  state.meritScore = score;
  const bar = document.getElementById("merit-bar");
  const textVal = document.getElementById("merit-percentage");
  
  bar.style.width = `${score}%`;
  textVal.textContent = `${score}%`;
  
  if (score < 40) {
    bar.style.background = "var(--color-error)";
    textVal.style.color = "var(--color-error)";
  } else if (score < 80) {
    bar.style.background = "var(--color-warning)";
    textVal.style.color = "var(--color-warning)";
  } else {
    bar.style.background = "var(--color-success)";
    textVal.style.color = "var(--color-success)";
  }
}

function updateTriageHandoffStatus(status, text) {
  const dot = document.querySelector(".triage-dot");
  const textEl = document.getElementById("handoff-triage-text");
  
  dot.className = `triage-dot triage-${status}`;
  textEl.textContent = text;
  
  if (status === "active") {
    textEl.style.color = "var(--color-success)";
  } else {
    textEl.style.color = "var(--text-secondary)";
  }
}

/* ==========================================================================
   BRIEF EXPORTERS
   ========================================================================== */

function copyBriefMarkdown() {
  const caseData = CASES_DB[state.activeScenario];
  let md = `# VERIFIED CASE BRIEF: ${caseData.caseType.toUpperCase()}
*Ref ID: ${document.getElementById("brief-case-id").textContent}*
*Triage merit score: ${state.meritScore}%*

## 1. PARTIES
* **Claimant**: ${caseData.clientName}
* **Defendant**: ${caseData.defendantName}
* **Governing grounds**: ${caseData.lawCitation}

## 2. CASE BRIEF SUMMARY
${document.getElementById("brief-summary-text").textContent}

## 3. FACTUAL CHRONOLOGY
`;
  
  caseData.timeline.forEach(item => {
    md += `* **${item.date}**: ${item.event}\n`;
  });
  
  md += `\n## 4. VERIFIED CORE FACTS\n`;
  caseData.facts.forEach(fact => {
    md += `* ${fact}\n`;
  });
  
  md += `\n## 5. EVIDENCE LOG & SHA-256 CHECK\n`;
  if (state.uploadedDocs.size === 0) {
    md += `* No evidence uploaded.\n`;
  } else {
    caseData.evidenceSlots.forEach(slot => {
      if (state.uploadedDocs.has(slot.id)) {
        md += `* **[VERIFIED] ${slot.label}** (${slot.filename}) - Verified via ${slot.verifiedMode}\n`;
      }
    });
  }
  
  navigator.clipboard.writeText(md).then(() => {
    const btn = document.getElementById("btn-copy-brief");
    const original = btn.innerHTML;
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2" width="14" height="14" style="display:inline; vertical-align:middle; margin-right:4px;">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      Brief Copied!
    `;
    
    setTimeout(() => {
      btn.innerHTML = original;
    }, 1500);
  });
}

function exportBriefToDoc() {
  // Simulates export by creating a downloadable HTML Legal Brief
  const caseData = CASES_DB[state.activeScenario];
  const briefPaperContent = document.querySelector(".brief-paper-sheet").innerHTML;
  
  const formattedHtml = `
  <!DOCTYPE html>
  <html>
  <head>
    <title>Verified Case Brief - ${caseData.clientName}</title>
    <style>
      body { font-family: Georgia, serif; line-height: 1.6; padding: 40px; color: #1a202c; background-color: #f7fafc; }
      .sheet { background: #fff; max-width: 800px; margin: 0 auto; padding: 50px; border: 1px solid #cbd5e0; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
      h2, h4 { font-family: Arial, sans-serif; text-align: center; margin-bottom: 20px; }
      h4 { border-bottom: 2px solid #000; padding-bottom: 4px; text-align: left; font-size: 14px; margin-top: 30px; letter-spacing: 0.5px; }
      .meta-row { display: flex; justify-content: space-between; font-family: Arial, sans-serif; font-size: 12px; margin-bottom: 6px; }
      .timeline-track { border-left: 2px dashed #a0aec0; padding-left: 15px; margin-left: 10px; }
      .timeline-event { margin-bottom: 12px; font-size: 14px; position: relative;}
      .timeline-date { font-family: monospace; color: #4a5568; font-weight: 700; display:block; }
      table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; margin-top: 10px; }
      th, td { border: 1px solid #e2e8f0; padding: 8px; text-align: left; }
      th { background-color: #f7fafc; }
      .brief-watermark { display:none; }
      .brief-footer-signoff { border-top: 1px solid #000; padding-top: 8px; margin-top: 30px; font-family: Arial, sans-serif; font-size: 10px; display: flex; justify-content: space-between; color: #718096; }
    </style>
  </head>
  <body>
    <div class="sheet">
      ${briefPaperContent}
    </div>
  </body>
  </html>
  `;
  
  const blob = new Blob([formattedHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.href = url;
  link.download = `case_brief_${caseData.clientName.toLowerCase().replace(" ", "_")}.html`;
  
  document.body.appendChild(link);
  link.click();
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
