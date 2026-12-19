/* =========================================
   TRIPWIRE - COMPLETE SCRIPT
   STEP 3: BAIT CONTACT MANAGEMENT
   STEP 4: MOCK APP SIMULATOR
   STEP 5: SMART MISUSE DETECTION
   STEP 6: ACTIVITY HISTORY & REPORT
========================================= */


/* =========================================
   STEP 3: BAIT CONTACT MANAGEMENT
========================================= */

const setupBtn = document.getElementById("setupBtn");
const addContactBtn = document.getElementById("addContactBtn");
const monitorBtn = document.getElementById("monitorBtn");
const historyBtn = document.getElementById("historyBtn");

const createContactBtn = document.getElementById("createContactBtn");
const contactName = document.getElementById("contactName");
const contactType = document.getElementById("contactType");
const contactList = document.getElementById("contactList");
const contactCount = document.getElementById("contactCount");
const contactLimit = document.getElementById("contactLimit");
const formMessage = document.getElementById("formMessage");

const MAX_CONTACTS = 5;

let contacts = [];

try {
    const saved = JSON.parse(localStorage.getItem("tripwire_contacts") || "[]");
    contacts = Array.isArray(saved) ? saved.slice(0, MAX_CONTACTS) : [];
} catch {
    contacts = [];
}

function saveContacts() {
    localStorage.setItem("tripwire_contacts", JSON.stringify(contacts));
}

function generateBaitID() {
    return "TW-" +
        Date.now().toString(36).toUpperCase() +
        "-" +
        Math.random().toString(36).slice(2, 6).toUpperCase();
}

function generateVirtualValue(type, id) {
    if (type === "email") {
        return "bait-" + id.slice(-4).toLowerCase() + "@tripwire.test";
    }

    return "+1-202-555-01" +
        String(Math.floor(Math.random() * 100)).padStart(2, "0");
}

function updateDashboard() {
    if (contactCount) contactCount.textContent = contacts.length;

    if (contactLimit) {
        contactLimit.textContent =
            contacts.length + " / " + MAX_CONTACTS + " Contacts";
    }

    if (createContactBtn) {
        createContactBtn.disabled = contacts.length >= MAX_CONTACTS;
        createContactBtn.style.opacity =
            contacts.length >= MAX_CONTACTS ? "0.5" : "1";
    }
}

function displayContacts() {
    if (!contactList) return;

    contactList.replaceChildren();

    if (contacts.length === 0) {
        const empty = document.createElement("div");
        empty.className = "contact-empty";

        const symbol = document.createElement("span");
        symbol.textContent = "◈";

        const message = document.createElement("p");
        message.textContent = "No bait contacts created yet.";

        const description = document.createElement("small");
        description.textContent = "Create your first virtual identity.";

        empty.append(symbol, message, description);
        contactList.appendChild(empty);
    }

    contacts.forEach(function(contact) {
        const card = document.createElement("div");
        card.className = "contact-card";

        const top = document.createElement("div");
        top.className = "contact-card-top";

        const avatar = document.createElement("span");
        avatar.className = "contact-avatar";
        avatar.textContent = contact.type === "email" ? "✉" : "☎";

        const status = document.createElement("span");
        status.className = "contact-active";
        status.textContent = "● MONITORED";

        top.append(avatar, status);

        const name = document.createElement("h4");
        name.textContent = contact.name;

        const value = document.createElement("p");
        value.className = "contact-value";
        value.textContent = contact.value;

        const id = document.createElement("span");
        id.className = "bait-id";
        id.textContent = "BAIT ID: " + contact.id;

        const actions = document.createElement("div");
        actions.className = "contact-actions";

        const copyButton = document.createElement("button");
        copyButton.textContent = "Copy ID";

        copyButton.addEventListener("click", function() {
            navigator.clipboard.writeText(contact.id)
                .then(() => copyButton.textContent = "Copied!")
                .catch(() => alert("Bait ID: " + contact.id));
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            contacts = contacts.filter(item => item.id !== contact.id);
            saveContacts();
            displayContacts();
        });

        actions.append(copyButton, deleteButton);
        card.append(top, name, value, id, actions);
        contactList.appendChild(card);
    });

    updateDashboard();

    if (typeof refreshSimulatorContacts === "function") {
        refreshSimulatorContacts();
    }

    if (typeof displayActivityHistory === "function") {
        displayActivityHistory();
    }
}

function createContact() {
    const name = contactName.value.trim();
    const type = contactType.value;

    formMessage.textContent = "";
    formMessage.className = "form-message";

    if (!name) {
        formMessage.textContent = "Please enter a contact name.";
        formMessage.classList.add("error");
        return;
    }

    if (contacts.length >= MAX_CONTACTS) {
        formMessage.textContent = "Maximum 5 contacts allowed.";
        formMessage.classList.add("error");
        return;
    }

    const id = generateBaitID();

    contacts.push({
        id,
        name,
        type,
        value: generateVirtualValue(type, id),
        status: "Monitored",
        createdAt: new Date().toISOString()
    });

    saveContacts();
    displayContacts();

    contactName.value = "";
    formMessage.textContent = "Virtual bait contact created successfully!";
    formMessage.classList.add("success");
}

if (createContactBtn) {
    createContactBtn.addEventListener("click", createContact);
}

if (contactName) {
    contactName.addEventListener("keydown", function(event) {
        if (event.key === "Enter") createContact();
    });
}

function openContacts() {
    document.getElementById("contacts")?.scrollIntoView({
        behavior: "smooth"
    });

    contactName?.focus();
}

setupBtn?.addEventListener("click", openContacts);
addContactBtn?.addEventListener("click", openContacts);

monitorBtn?.addEventListener("click", function() {
    alert("Demo App Monitoring module is coming next!");
});

historyBtn?.addEventListener("click", function() {
    document.getElementById("history")?.scrollIntoView({
        behavior: "smooth"
    });
});


/* =========================================
   STEP 4: MOCK APP SIMULATOR
========================================= */

const demoApps = {
    loan: { name: "Demo Loan App", event: "SMS", risk: "HIGH" },
    job: { name: "Demo Job App", event: "CALL", risk: "MEDIUM" },
    utility: { name: "Demo Utility App", event: "LINK", risk: "MEDIUM" }
};

let simulationEvents = [];

try {
    const savedEvents = JSON.parse(localStorage.getItem("tripwire_events") || "[]");
    simulationEvents = Array.isArray(savedEvents) ? savedEvents.slice(0, 100) : [];
} catch {
    simulationEvents = [];
}

function saveSimulationEvents() {
    localStorage.setItem("tripwire_events", JSON.stringify(simulationEvents));
}

function refreshSimulatorContacts() {
    document.querySelectorAll(".event-contact-select").forEach(function(select) {
        const previousValue = select.value;
        select.replaceChildren();

        if (contacts.length === 0) {
            const option = document.createElement("option");
            option.value = "";
            option.textContent = "Create bait contacts first";
            select.appendChild(option);
            select.disabled = true;
            return;
        }

        const firstOption = document.createElement("option");
        firstOption.value = "";
        firstOption.textContent = "Choose a bait contact";
        select.appendChild(firstOption);

        contacts.forEach(function(contact) {
            const option = document.createElement("option");
            option.value = contact.id;
            option.textContent = contact.name + " (" + contact.id + ")";
            select.appendChild(option);
        });

        select.disabled = false;

        if (contacts.some(c => c.id === previousValue)) {
            select.value = previousValue;
        }
    });

    updateSimulatorButtons();
}

function updateSimulatorButtons() {
    document.querySelectorAll(".simulate-btn").forEach(function(button) {
        const app = button.dataset.app;
        const select = document.getElementById(app + "Contact");

        button.disabled = contacts.length === 0 || !select || !select.value;
    });
}

function generateSimulationEvent(appKey) {
    const app = demoApps[appKey];
    if (!app) return;

    const select = document.getElementById(appKey + "Contact");
    if (!select) return;

    const selectedContact = contacts.find(
        contact => contact.id === select.value
    );

    const result = document.getElementById("simulationResult");

    if (!selectedContact) {
        if (result) {
            result.className = "simulation-result";
            const message = result.querySelector("p");
            if (message) message.textContent =
                "Please create and select a bait contact first.";
        }
        return;
    }

    const eventRecord = {
        eventID: "EVT-" + Date.now().toString(36).toUpperCase(),
        appName: app.name,
        appID: appKey,
        contactName: selectedContact.name,
        contactID: selectedContact.id,
        contactValue: selectedContact.value,
        eventType: app.event,
        risk: app.risk,
        status: "SIMULATED",
        timestamp: new Date().toISOString()
    };

    simulationEvents.unshift(eventRecord);
    simulationEvents = simulationEvents.slice(0, 100);

    saveSimulationEvents();

    renderSimulationEvents();

    if (result) {
        result.className = "simulation-result success";

        const icon = result.querySelector("span");
        const message = result.querySelector("p");

        if (icon) icon.textContent = "⚠";

        if (message) {
            message.textContent =
                "SIMULATED EVENT GENERATED: " +
                app.name + " used " +
                selectedContact.name + " for a " +
                app.event + " event.";
        }
    }

    // IMPORTANT: Update Step 6 immediately
    displayActivityHistory();
}

function renderSimulationEvents() {
    const eventList = document.getElementById("generatedEventList");
    const activityList = document.getElementById("activityList");
    const alertCounter = document.getElementById("alertCount");

    if (alertCounter) {
        alertCounter.textContent = simulationEvents.length;
    }

    if (eventList) {
        eventList.replaceChildren();

        if (simulationEvents.length === 0) {
            const empty = document.createElement("div");
            empty.className = "contact-empty";
            empty.textContent = "No events generated yet.";
            eventList.appendChild(empty);
        }

        simulationEvents.forEach(function(event) {
            const record = document.createElement("div");
            record.className = "event-record";

            const details = document.createElement("div");

            const title = document.createElement("h4");
            title.textContent = event.appName;

            const description = document.createElement("p");
            description.textContent =
                event.eventType + " | " +
                event.contactName + " | " +
                event.contactID;

            const time = document.createElement("p");
            time.textContent = new Date(event.timestamp).toLocaleString();

            details.append(title, description, time);

            const type = document.createElement("span");
            type.className = "event-type";
            type.textContent = event.eventType;

            record.append(details, type);
            eventList.appendChild(record);
        });
    }

    if (activityList) {
        activityList.replaceChildren();

        simulationEvents.slice(0, 4).forEach(function(event) {
            const item = document.createElement("div");
            item.className = "event-record";

            const title = document.createElement("h4");
            title.textContent = event.appName;

            const description = document.createElement("p");
            description.textContent = event.eventType + " • " + event.contactName;

            item.append(title, description);
            activityList.appendChild(item);
        });
    }

    // Keep Step 6 in sync
    if (typeof displayActivityHistory === "function") {
        displayActivityHistory();
    }
}

document.querySelectorAll(".simulate-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        generateSimulationEvent(button.dataset.app);
    });
});

document.querySelectorAll(".event-contact-select").forEach(function(select) {
    select.addEventListener("change", updateSimulatorButtons);
});

const contactObserver = new MutationObserver(function() {
    refreshSimulatorContacts();
});

if (contactList) {
    contactObserver.observe(contactList, { childList: true });
}


/* =========================================
   STEP 5: SMART MISUSE DETECTION
========================================= */

const analyseBtn = document.getElementById("analyseBtn");
const detectionList = document.getElementById("detectionList");

const eventRiskPoints = {
    SMS: 25,
    CALL: 20,
    LINK: 15
};

let detectionResults = [];

function classifyRisk(score) {
    if (score >= 60) return "HIGH";
    if (score >= 30) return "MEDIUM";
    return "LOW";
}

function analyseSimulationEvents() {
    detectionResults = [];

    const contactUsage = {};
    const appContactUsage = {};

    simulationEvents.forEach(function(event) {
        const contactID = event.contactID;
        const pairKey = event.appID + "_" + contactID;

        contactUsage[contactID] = (contactUsage[contactID] || 0) + 1;
        appContactUsage[pairKey] = (appContactUsage[pairKey] || 0) + 1;
    });

    simulationEvents.forEach(function(event) {
        const matchedContact = contacts.find(
            contact => contact.id === event.contactID
        );

        const knownApp = demoApps[event.appID];
        const appVerified = Boolean(knownApp);
        const contactMatched = Boolean(matchedContact);

        const pairKey = event.appID + "_" + event.contactID;

        const repeatedByApp = (appContactUsage[pairKey] || 0) > 1;
        const frequentContactUsage = (contactUsage[event.contactID] || 0) >= 3;

        let score = eventRiskPoints[event.eventType] || 0;

        if (repeatedByApp) score += 20;
        if (frequentContactUsage) score += 15;

        score = Math.min(score, 100);

        let risk = "UNVERIFIED";

        if (contactMatched && appVerified) {
            risk = classifyRisk(score);
        }

        detectionResults.push({
            eventID: event.eventID,
            appName: knownApp ? knownApp.name : "Unknown Application",
            appVerified,
            contactName: matchedContact ? matchedContact.name : event.contactName,
            contactID: event.contactID,
            contactMatched,
            eventType: event.eventType,
            score,
            risk,
            repeatedByApp,
            frequentContactUsage,
            timestamp: event.timestamp
        });
    });

    displayDetectionResults();
}

function displayDetectionResults() {
    if (!detectionList) return;

    detectionList.replaceChildren();

    const total = detectionResults.length;

    const matched = detectionResults.filter(
        item => item.contactMatched && item.appVerified
    ).length;

    const highRisk = detectionResults.filter(
        item => item.risk === "HIGH"
    ).length;

    const repeated = detectionResults.filter(
        item => item.repeatedByApp
    ).length;

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setText("analysedCount", total);
    setText("matchedCount", matched);
    setText("highRiskCount", highRisk);
    setText("repeatedCount", repeated);
    setText("analysisTime", "ANALYSED: " + new Date().toLocaleTimeString());

    if (total === 0) {
        const empty = document.createElement("div");
        empty.className = "contact-empty";
        empty.textContent = "No events available for analysis.";
        detectionList.appendChild(empty);
        return;
    }

    detectionResults.forEach(function(result) {
        const card = document.createElement("div");
        card.className = "detection-card";

        if (result.risk === "MEDIUM") card.classList.add("medium-risk");
        if (result.risk === "HIGH") card.classList.add("high-risk");

        const top = document.createElement("div");
        top.className = "detection-card-top";

        const title = document.createElement("h4");
        title.textContent = result.appName;

        const badge = document.createElement("span");
        badge.className = "risk-label";
        badge.textContent = result.risk;

        top.append(title, badge);

        const lines = [
            "Contact: " + result.contactName + " | Bait ID: " + result.contactID,
            "Activity: " + result.eventType,
            "App attribution: " + (result.appVerified ? "Verified demo app" : "Unknown application"),
            "Bait ID matching: " + (result.contactMatched ? "Exact match found" : "No active contact match"),
            "Repeated usage: " + (result.repeatedByApp ? "Yes" : "No")
        ];

        lines.forEach(function(line) {
            const p = document.createElement("p");
            p.textContent = line;
            card.appendChild(p);
        });

        const scoreLine = document.createElement("div");
        scoreLine.className = "risk-score-line";

        const scoreText = document.createElement("span");
        scoreText.textContent = "Risk Score";

        const scoreValue = document.createElement("strong");
        scoreValue.textContent =
            result.risk === "UNVERIFIED" ? "Not verified" : result.score + " / 100";

        scoreLine.append(scoreText, scoreValue);

        const progress = document.createElement("div");
        progress.className = "risk-progress";

        const fill = document.createElement("div");
        fill.className = "risk-progress-fill";
        fill.style.width = result.score + "%";

        progress.appendChild(fill);

        const date = document.createElement("p");
        date.textContent = "Event time: " + new Date(result.timestamp).toLocaleString();

        card.append(top, scoreLine, progress, date);
        detectionList.appendChild(card);
    });
}

if (analyseBtn) {
    analyseBtn.addEventListener("click", analyseSimulationEvents);
}


/* =========================================
   STEP 6: ACTIVITY HISTORY & REPORT
========================================= */

function displayActivityHistory() {
    const timeline = document.getElementById("historyTimeline");
    if (!timeline) return;

    const searchInput = document.getElementById("historySearch");
    const riskInput = document.getElementById("riskFilter");
    const appInput = document.getElementById("appFilter");

    const search = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const risk = riskInput ? riskInput.value : "ALL";
    const app = appInput ? appInput.value : "ALL";

    const filteredEvents = simulationEvents.filter(function(event) {
        const searchMatch =
            (event.contactName || "").toLowerCase().includes(search) ||
            (event.eventType || "").toLowerCase().includes(search) ||
            (event.eventID || "").toLowerCase().includes(search);

        const riskMatch = risk === "ALL" || event.risk === risk;
        const appMatch = app === "ALL" || event.appName === app;

        return searchMatch && riskMatch && appMatch;
    });

    timeline.replaceChildren();

    if (filteredEvents.length === 0) {
        const empty = document.createElement("p");
        empty.className = "history-empty";
        empty.textContent = "No matching events found.";
        timeline.appendChild(empty);
    }

    filteredEvents.forEach(function(event) {
        const item = document.createElement("div");
        item.className = "history-event";

        const heading = document.createElement("h4");
        heading.textContent = event.appName || "Unknown App";

        const details = [
            "Contact: " + (event.contactName || "Unknown"),
            "Event ID: " + (event.eventID || "N/A"),
            "Bait ID: " + (event.contactID || "N/A"),
            "Event Type: " + (event.eventType || "N/A"),
            "Risk: " + (event.risk || "N/A"),
            "Time: " + (event.timestamp ? new Date(event.timestamp).toLocaleString() : "N/A")
        ];

        item.appendChild(heading);

        details.forEach(function(detail) {
            const p = document.createElement("p");
            p.textContent = detail;
            item.appendChild(p);
        });

        timeline.appendChild(item);
    });

    updateHistoryStats();
}

function updateHistoryStats() {
    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setText("historyTotal", simulationEvents.length);

    setText(
        "historyHigh",
        simulationEvents.filter(event => event.risk === "HIGH").length
    );

    const uniqueContacts = new Set(
        simulationEvents.map(event => event.contactID).filter(Boolean)
    );

    setText("historyContacts", uniqueContacts.size);
}

function generateEvidenceReport() {
    const total = simulationEvents.length;
    const high = simulationEvents.filter(e => e.risk === "HIGH").length;
    const medium = simulationEvents.filter(e => e.risk === "MEDIUM").length;
    const low = simulationEvents.filter(e => e.risk === "LOW").length;

    const report = document.getElementById("evidenceSummary");
    if (!report) return;

    report.replaceChildren();

    const reportLines = [
        "TripWire Security Evidence Report",
        "Total simulated events: " + total,
        "High Risk: " + high,
        "Medium Risk: " + medium,
        "Low Risk: " + low,
        "Generated: " + new Date().toLocaleString()
    ];

    reportLines.forEach(function(line) {
        const p = document.createElement("p");
        p.textContent = line;
        report.appendChild(p);
    });

    const message = document.getElementById("reportMessage");
    if (message) message.textContent = "Evidence report generated successfully.";
}

function downloadEvidenceReport() {
    const lines = simulationEvents.map(function(event) {
        return [
            "Event ID: " + (event.eventID || "N/A"),
            "Application: " + (event.appName || "N/A"),
            "Contact: " + (event.contactName || "N/A"),
            "Bait ID: " + (event.contactID || "N/A"),
            "Event Type: " + (event.eventType || "N/A"),
            "Risk: " + (event.risk || "N/A"),
            "Time: " + (event.timestamp || "N/A")
        ].join("\n");
    }).join("\n\n----------------------\n\n");

    const content =
        "TRIPWIRE EVIDENCE REPORT\n" +
        "Generated: " + new Date().toLocaleString() +
        "\nTotal Events: " + simulationEvents.length +
        "\n\n" + (lines || "No events available.");

    const file = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(file);

    const link = document.createElement("a");
    link.href = url;
    link.download = "TripWire_Evidence_Report.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}


/* STEP 6 FILTER EVENTS */

document.getElementById("historySearch")?.addEventListener(
    "input",
    displayActivityHistory
);

document.getElementById("riskFilter")?.addEventListener(
    "change",
    displayActivityHistory
);

document.getElementById("appFilter")?.addEventListener(
    "change",
    displayActivityHistory
);

document.getElementById("resetFiltersBtn")?.addEventListener(
    "click",
    function() {
        const search = document.getElementById("historySearch");
        const risk = document.getElementById("riskFilter");
        const app = document.getElementById("appFilter");

        if (search) search.value = "";
        if (risk) risk.value = "ALL";
        if (app) app.value = "ALL";

        displayActivityHistory();
    }
);

document.getElementById("generateReportBtn")?.addEventListener(
    "click",
    generateEvidenceReport
);

document.getElementById("downloadReportBtn")?.addEventListener(
    "click",
    downloadEvidenceReport
);


/* =========================================
   INITIAL DISPLAY
========================================= */

displayContacts();
refreshSimulatorContacts();
renderSimulationEvents();
displayActivityHistory();
/* =========================================
   STEP 7: ADVANCED SECURITY DASHBOARD
========================================= */

function step7GetEvents() {

    if (
        typeof simulationEvents !== "undefined" &&
        Array.isArray(simulationEvents)
    ) {
        return simulationEvents;
    }

    return [];
}


// Update HTML text

function step7SetText(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }

}


// Create chart bars

function step7MakeBar(label, count, total, className) {

    const row = document.createElement("div");
    row.className = "step7-bar-row";

    const labelElement = document.createElement("span");
    labelElement.textContent = label;

    const track = document.createElement("div");
    track.className = "step7-bar-track";

    const fill = document.createElement("div");
    fill.className = "step7-bar-fill " + (className || "");

    fill.style.width =
        (total > 0 ? (count / total) * 100 : 0) + "%";

    track.appendChild(fill);

    const countElement = document.createElement("strong");
    countElement.textContent = count;

    row.append(labelElement, track, countElement);

    return row;
}


// Main Dashboard Function

function renderAdvancedDashboard() {

    const events = step7GetEvents();

    // Calculate Risk Statistics

    const high = events.filter(
        e => String(e.risk || "").toUpperCase() === "HIGH"
    ).length;

    const medium = events.filter(
        e => String(e.risk || "").toUpperCase() === "MEDIUM"
    ).length;

    const low = events.filter(
        e => String(e.risk || "").toUpperCase() === "LOW"
    ).length;


    // Update Statistics

    step7SetText("step7Total", events.length);
    step7SetText("step7High", high);
    step7SetText("step7Medium", medium);
    step7SetText("step7Low", low);

    step7SetText(
        "step7Updated",
        "Last updated: " + new Date().toLocaleTimeString()
    );


    // Risk Distribution Chart

    const riskChart = document.getElementById("step7RiskChart");

    if (riskChart) {

        riskChart.replaceChildren();

        if (events.length === 0) {

            const empty = document.createElement("p");
            empty.textContent = "No events available yet.";
            riskChart.appendChild(empty);

        } else {

            riskChart.append(
                step7MakeBar("HIGH", high, events.length, "high"),
                step7MakeBar("MEDIUM", medium, events.length, "medium"),
                step7MakeBar("LOW", low, events.length, "low")
            );

        }
    }


    // Application Activity Chart

    const appChart = document.getElementById("step7AppChart");

    if (appChart) {

        appChart.replaceChildren();

        const appCounts = {};

        events.forEach(event => {

            const name = event.appName || "Unknown App";

            appCounts[name] = (appCounts[name] || 0) + 1;

        });

        const entries = Object.entries(appCounts);

        if (entries.length === 0) {

            const empty = document.createElement("p");
            empty.textContent = "No events available yet.";
            appChart.appendChild(empty);

        } else {

            entries.forEach(([name, count]) => {

                appChart.appendChild(
                    step7MakeBar(name, count, events.length, "")
                );

            });

        }
    }


    // Recent Events Table

    const recentBody =
        document.getElementById("step7RecentEvents");

    if (recentBody) {

        recentBody.replaceChildren();

        const recent = events.slice(-5).reverse();

        if (recent.length === 0) {

            const tr = document.createElement("tr");
            const td = document.createElement("td");

            td.colSpan = 5;
            td.textContent = "No events available yet.";

            tr.appendChild(td);
            recentBody.appendChild(tr);

        } else {

            recent.forEach(event => {

                const tr = document.createElement("tr");

                const values = [
                    event.appName || "Unknown App",
                    event.contactName || "Unknown",
                    event.eventType || "N/A"
                ];

                values.forEach(value => {

                    const td = document.createElement("td");
                    td.textContent = value;
                    tr.appendChild(td);

                });


                // Risk Badge

                const riskTd = document.createElement("td");

                const risk = String(
                    event.risk || "N/A"
                ).toUpperCase();

                const badge = document.createElement("span");

                badge.className =
                    "step7-risk " + risk.toLowerCase();

                badge.textContent = risk;

                riskTd.appendChild(badge);
                tr.appendChild(riskTd);


                // Time

                const timeTd = document.createElement("td");

                timeTd.textContent = event.timestamp
                    ? new Date(event.timestamp).toLocaleString()
                    : "N/A";

                tr.appendChild(timeTd);

                recentBody.appendChild(tr);

            });
        }
    }

}


// Refresh Button

function setupStep7Dashboard() {

    const refreshButton =
        document.getElementById("step7RefreshBtn");

    if (refreshButton) {

        refreshButton.addEventListener(
            "click",
            renderAdvancedDashboard
        );

    }

    renderAdvancedDashboard();


    // Automatically refresh when simulator or detection content changes

    const observedAreas = [
        document.getElementById("generatedEventList"),
        document.getElementById("detectionList")
    ].filter(Boolean);

    if (
        observedAreas.length &&
        typeof MutationObserver !== "undefined"
    ) {

        const observer = new MutationObserver(() => {
            renderAdvancedDashboard();
        });

        observedAreas.forEach(area => {

            observer.observe(area, {
                childList: true,
                subtree: true,
                characterData: true
            });

        });

    }

}


// Initialize Step 7

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        setupStep7Dashboard
    );

} else {

    setupStep7Dashboard();

}
/* =========================================
   STEP 8: SMART ALERTS & NOTIFICATIONS
========================================= */

let step8Alerts = [];
let step8SeenEvents = new Set();

function step8GetRisk(event) {
    return String(event.risk || "").trim().toUpperCase();
}

function step8GetEventID(event) {
    return String(
        event.eventID ||
        event.id ||
        [
            event.contactName,
            event.eventType,
            event.appName,
            event.timestamp || event.time || ""
        ].join("_")
    );
}

function step8CreateAlert(event) {
    const risk = step8GetRisk(event);

    // Only HIGH and MEDIUM events create alerts
    if (risk !== "HIGH" && risk !== "MEDIUM") {
        return;
    }

    const eventID = step8GetEventID(event);

    // Prevent duplicate alerts
    if (step8SeenEvents.has(eventID)) {
        return;
    }

    step8SeenEvents.add(eventID);

    const alert = {
        id: eventID,
        risk: risk,
        contact: event.contactName || "Unknown Contact",
        event: event.eventType || "Unknown Event",
        app: event.appName || "Unknown App",
        time: event.timestamp || event.time || new Date().toLocaleString()
    };

    step8Alerts.unshift(alert);

    step8RenderAlerts();

    // Browser notification, if permission is already granted
    if (
        "Notification" in window &&
        Notification.permission === "granted"
    ) {
        new Notification("TripWire " + risk + " Risk Alert", {
            body: alert.contact + " - " + alert.event
        });
    }
}

function step8RenderAlerts() {
    const alertList = document.getElementById("step8AlertList");

    if (!alertList) return;

    const total = document.getElementById("step8TotalAlerts");
    const high = document.getElementById("step8HighAlerts");
    const medium = document.getElementById("step8MediumAlerts");

    if (total) total.textContent = step8Alerts.length;

    if (high) {
        high.textContent = step8Alerts.filter(
            alert => alert.risk === "HIGH"
        ).length;
    }

    if (medium) {
        medium.textContent = step8Alerts.filter(
            alert => alert.risk === "MEDIUM"
        ).length;
    }

    alertList.innerHTML = "";

    if (step8Alerts.length === 0) {
        alertList.innerHTML =
            '<p class="step8-empty">No alerts yet. Waiting for simulated events.</p>';
        return;
    }

    step8Alerts.forEach(function(alert) {
        const item = document.createElement("div");

        item.className =
            "step8-alert-item " + alert.risk.toLowerCase();

        const heading = document.createElement("h4");
        heading.textContent =
            (alert.risk === "HIGH" ? "🚨 " : "⚠️ ") +
            alert.risk + " RISK ALERT";

        const details = [
            "Contact: " + alert.contact,
            "Event: " + alert.event,
            "Application: " + alert.app,
            "Time: " + alert.time
        ];

        item.appendChild(heading);

        details.forEach(function(detail) {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            item.appendChild(paragraph);
        });

        alertList.appendChild(item);
    });
}

function step8CheckNewEvents() {
    if (
        typeof simulationEvents === "undefined" ||
        !Array.isArray(simulationEvents)
    ) {
        return;
    }

    simulationEvents.forEach(function(event) {
        step8CreateAlert(event);
    });
}

function setupStep8Alerts() {
    const clearButton = document.getElementById("step8ClearAlerts");

    if (clearButton) {
        clearButton.addEventListener("click", function() {
            step8Alerts = [];
            step8RenderAlerts();
        });
    }

    // Check existing events
    step8CheckNewEvents();

    // Check for newly generated events
    setInterval(step8CheckNewEvents, 1000);

    step8RenderAlerts();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupStep8Alerts);
} else {
    setupStep8Alerts();
}
/* =========================================
   STEP 9 + STEP 10
   INCIDENT RESPONSE & SECURITY INTELLIGENCE
========================================= */

// =====================================
// STEP 9: INCIDENT RESPONSE CENTER
// =====================================

let step9Incidents = {};
let step9ProcessedEvents = new Set();

function step9GetEvents() {
    if (
        typeof simulationEvents !== "undefined" &&
        Array.isArray(simulationEvents)
    ) {
        return simulationEvents;
    }

    return [];
}

function step9GetEventID(event) {
    return String(
        event.eventID ||
        event.id ||
        [
            event.contactName || "",
            event.eventType || "",
            event.appName || "",
            event.timestamp || event.time || ""
        ].join("_")
    );
}

function step9CollectIncidents() {
    const events = step9GetEvents();

    events.forEach(function(event) {
        const risk = String(event.risk || "").toUpperCase();

        if (risk !== "HIGH" && risk !== "MEDIUM") {
            return;
        }

        const id = step9GetEventID(event);

        if (step9ProcessedEvents.has(id)) {
            return;
        }

        step9ProcessedEvents.add(id);

        step9Incidents[id] = {
            id: id,
            contact: event.contactName || "Unknown Contact",
            event: event.eventType || "Unknown Event",
            app: event.appName || "Unknown App",
            risk: risk,
            time: event.timestamp || event.time ||
                new Date().toLocaleString(),
            status: "New",
            notes: ""
        };
    });

    step9RenderIncidents();
}

function step9RenderIncidents() {
    const container = document.getElementById("step9IncidentList");

    if (!container) return;

    const incidents = Object.values(step9Incidents);

    const total = document.getElementById("step9Total");
    const review = document.getElementById("step9Review");
    const resolved = document.getElementById("step9Resolved");

    if (total) total.textContent = incidents.length;

    if (review) {
        review.textContent = incidents.filter(
            item => item.status === "Under Review"
        ).length;
    }

    if (resolved) {
        resolved.textContent = incidents.filter(
            item => item.status === "Resolved"
        ).length;
    }

    container.innerHTML = "";

    if (incidents.length === 0) {
        container.innerHTML = "<p>No incidents available yet.</p>";
        return;
    }

    incidents.forEach(function(incident) {
        const card = document.createElement("div");
        card.className = "step9-incident";

        const heading = document.createElement("h4");
        heading.textContent =
            (incident.risk === "HIGH" ? "🚨 " : "⚠️ ") +
            incident.risk + " RISK INCIDENT";

        const details = [
            "Contact: " + incident.contact,
            "Event: " + incident.event,
            "Application: " + incident.app,
            "Time: " + incident.time
        ];

        card.appendChild(heading);

        details.forEach(function(detail) {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            card.appendChild(paragraph);
        });

        const status = document.createElement("span");
        status.className = "step9-status";
        status.textContent = "Status: " + incident.status;
        card.appendChild(status);

        const notes = document.createElement("textarea");
        notes.className = "step9-notes";
        notes.placeholder = "Write investigation notes...";
        notes.value = incident.notes;
        notes.setAttribute("aria-label", "Investigation notes");

        notes.addEventListener("input", function() {
            incident.notes = notes.value;
        });

        card.appendChild(notes);

        const actions = document.createElement("div");
        actions.className = "step9-actions";

        const reviewButton = document.createElement("button");
        reviewButton.type = "button";
        reviewButton.textContent = "Under Review";

        reviewButton.addEventListener("click", function() {
            incident.status = "Under Review";
            step9RenderIncidents();
        });

        const resolveButton = document.createElement("button");
        resolveButton.type = "button";
        resolveButton.className = "step9-resolve";
        resolveButton.textContent = "Mark Resolved";

        resolveButton.addEventListener("click", function() {
            incident.status = "Resolved";
            step9RenderIncidents();
        });

        actions.appendChild(reviewButton);
        actions.appendChild(resolveButton);
        card.appendChild(actions);

        container.appendChild(card);
    });
}

// =====================================
// STEP 10: SECURITY INTELLIGENCE
// =====================================

function step10RenderAnalysis() {
    const events = step9GetEvents();

    const high = events.filter(
        event => String(event.risk || "").toUpperCase() === "HIGH"
    ).length;

    const medium = events.filter(
        event => String(event.risk || "").toUpperCase() === "MEDIUM"
    ).length;

    const low = events.filter(
        event => String(event.risk || "").toUpperCase() === "LOW"
    ).length;

    const totalElement =
        document.getElementById("step10TotalEvents");

    const highElement =
        document.getElementById("step10HighEvents");

    const mediumElement =
        document.getElementById("step10MediumEvents");

    const lowElement =
        document.getElementById("step10LowEvents");

    if (totalElement) totalElement.textContent = events.length;
    if (highElement) highElement.textContent = high;
    if (mediumElement) mediumElement.textContent = medium;
    if (lowElement) lowElement.textContent = low;

    const analysis = document.getElementById("step10Analysis");

    if (!analysis) return;

    analysis.innerHTML = "";

    const messages = [
        "Total simulated events: " + events.length,
        "High risk events: " + high,
        "Medium risk events: " + medium,
        "Low risk events: " + low,
        "Incidents recorded: " + Object.keys(step9Incidents).length
    ];

    messages.forEach(function(message) {
        const item = document.createElement("div");
        item.className = "step10-analysis-item";
        item.textContent = "📊 " + message;
        analysis.appendChild(item);
    });

    const result = document.createElement("div");
    result.className = "step10-analysis-item";

    if (events.length === 0) {
        result.textContent = "No simulated events available for analysis.";
    } else if (high > 0) {
        result.textContent =
            "⚠️ High-risk activity detected. Review the incidents.";
    } else if (medium > 0) {
        result.textContent =
            "Medium-risk activity detected. Continue reviewing events.";
    } else {
        result.textContent =
            "No high or medium risk events found in the current data.";
    }

    analysis.appendChild(result);
}

// =====================================
// GENERATE DOWNLOADABLE REPORT
// =====================================

function step10GenerateReport() {
    const events = step9GetEvents();
    const incidents = Object.values(step9Incidents);

    const high = events.filter(
        event => String(event.risk || "").toUpperCase() === "HIGH"
    ).length;

    const medium = events.filter(
        event => String(event.risk || "").toUpperCase() === "MEDIUM"
    ).length;

    const low = events.filter(
        event => String(event.risk || "").toUpperCase() === "LOW"
    ).length;

    let report = "";

    report += "TRIPWIRE SECURITY REPORT\n";
    report += "========================\n\n";

    report += "Report Date: " + new Date().toLocaleString() + "\n";
    report += "Data Type: Simulated Project Data\n\n";

    report += "SECURITY SUMMARY\n";
    report += "----------------\n";
    report += "Total Events: " + events.length + "\n";
    report += "High Risk: " + high + "\n";
    report += "Medium Risk: " + medium + "\n";
    report += "Low Risk: " + low + "\n";
    report += "Total Incidents: " + incidents.length + "\n\n";

    report += "INCIDENT DETAILS\n";
    report += "----------------\n";

    if (incidents.length === 0) {
        report += "No incidents recorded.\n";
    }

    incidents.forEach(function(item, index) {
        report += "\nIncident " + (index + 1) + "\n";
        report += "Contact: " + item.contact + "\n";
        report += "Event: " + item.event + "\n";
        report += "Application: " + item.app + "\n";
        report += "Risk: " + item.risk + "\n";
        report += "Status: " + item.status + "\n";
        report += "Time: " + item.time + "\n";
        report += "Notes: " + item.notes + "\n";
    });

    report += "\n========================\n";
    report += "End of simulated security report.\n";

    const blob = new Blob([report], {
        type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "TripWire_Security_Report.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    const status = document.getElementById("step10ReportStatus");

    if (status) {
        status.textContent = "Report generated successfully!";
    }
}

// =====================================
// INITIALIZE STEP 9 + STEP 10
// =====================================

function setupStep9And10() {
    step9CollectIncidents();
    step10RenderAnalysis();

    const reportButton =
        document.getElementById("step10GenerateReport");

    if (reportButton) {
        reportButton.addEventListener(
            "click",
            step10GenerateReport
        );
    }

    // Refresh when new simulated events are added
    setInterval(function() {
        step9CollectIncidents();
        step10RenderAnalysis();
    }, 1000);
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        setupStep9And10
    );
} else {
    setupStep9And10();
}