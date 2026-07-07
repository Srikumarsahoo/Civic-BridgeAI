"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  complaintSamples,
  departmentLoads,
  getServiceById,
  languages,
  searchServices,
  serviceCatalog,
  transparencyMetrics,
  uiLabels
} from "@/lib/data";
import type { AiMessage, AiResponse, Complaint, ComplaintStatus, LanguageCode, ServiceCategory } from "@/lib/types";

const tabs = ["dashboard", "report", "track", "documents", "transparency", "admin"] as const;
type Tab = (typeof tabs)[number];

const statusLabels: Record<ComplaintStatus, string> = {
  submitted: "Submitted",
  assigned: "Assigned",
  inspection: "Inspection",
  in_progress: "In progress",
  resolved: "Resolved",
  rejected: "Rejected",
  escalated: "Escalated"
};

const categories: { value: "all" | ServiceCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "certificates", label: "Certificates" },
  { value: "utilities", label: "Utilities" },
  { value: "streets", label: "Streets" },
  { value: "welfare", label: "Welfare" },
  { value: "health", label: "Health" },
  { value: "business", label: "Business" },
  { value: "education", label: "Education" }
];

export function CivicBridgeApp() {
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | ServiceCategory>("all");
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      role: "assistant",
      content:
        "Hello, I am CivicBridge AI. Ask me about certificates, public issues, welfare schemes, documents, or complaint tracking."
    }
  ]);
  const [aiInput, setAiInput] = useState("");
  const [aiMode, setAiMode] = useState<"gemini" | "mock">("mock");
  const [aiBusy, setAiBusy] = useState(false);
  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    if (typeof window === "undefined") return complaintSamples;
    const saved = window.localStorage.getItem("civicbridge-complaints");
    if (!saved) return complaintSamples;
    try {
      const parsed = JSON.parse(saved) as Complaint[];
      return [...parsed, ...complaintSamples];
    } catch {
      return complaintSamples;
    }
  });
  const [trackingId, setTrackingId] = useState("CB-2026-1048");
  const [selectedServiceId, setSelectedServiceId] = useState("income-certificate");
  const [createdNotice, setCreatedNotice] = useState("");
  const [contrast, setContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [lowLiteracy, setLowLiteracy] = useState(false);
  const labels = uiLabels[language];

  const userCreatedComplaints = useMemo(
    () =>
      complaints.filter(
        (complaint) => !complaintSamples.some((sample) => sample.trackingId === complaint.trackingId)
      ),
    [complaints]
  );

  useEffect(() => {
    window.localStorage.setItem("civicbridge-complaints", JSON.stringify(userCreatedComplaints));
  }, [userCreatedComplaints]);

  const services = useMemo(
    () => searchServices(query, category === "all" ? undefined : category).slice(0, 8),
    [query, category]
  );

  const trackedComplaint = useMemo(
    () => complaints.find((complaint) => complaint.trackingId.toUpperCase() === trackingId.trim().toUpperCase()),
    [complaints, trackingId]
  );

  const selectedService = getServiceById(selectedServiceId) ?? serviceCatalog[0];

  async function askAi(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = aiInput.trim();
    if (!text) return;

    const nextMessages: AiMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setAiInput("");
    setAiBusy(true);

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, language })
      });
      if (!response.ok) {
        throw new Error("AI request failed");
      }
      const data = (await response.json()) as AiResponse;
      setAiMode(data.mode);
      setMessages([...nextMessages, { role: "assistant", content: data.answer || "I could not generate a clear answer. Please try asking in a shorter sentence." }]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "I could not reach the AI service. You can still use service search, report an issue, or track a complaint from the dashboard."
        }
      ]);
    } finally {
      setAiBusy(false);
    }
  }

  async function submitComplaint(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      description: String(form.get("description") ?? ""),
      location: String(form.get("location") ?? ""),
      urgency: String(form.get("urgency") ?? "normal"),
      contact: String(form.get("contact") ?? ""),
      language
    };

    const response = await fetch("/api/complaints", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      setCreatedNotice("Please add both a description and a location.");
      return;
    }

    const complaint = (await response.json()) as Complaint;
    setComplaints((current) => [complaint, ...current]);
    setTrackingId(complaint.trackingId);
    setCreatedNotice(`Complaint created: ${complaint.trackingId}`);
    setActiveTab("track");
    event.currentTarget.reset();
  }

  function updateComplaintStatus(complaint: Complaint, status: ComplaintStatus) {
    const nextEvent = {
      status,
      note: `Status updated to ${statusLabels[status]} from the department console.`,
      actor: "Department officer",
      date: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata"
      })
    };

    setComplaints((current) =>
      current.map((item) =>
        item.trackingId === complaint.trackingId
          ? { ...item, status, timeline: [...item.timeline, nextEvent] }
          : item
      )
    );
  }

  const shellClass = ["app-shell", contrast ? "contrast" : "", largeText ? "large-text" : ""].filter(Boolean).join(" ");

  return (
    <main className={shellClass}>
      <header className="topbar">
        <div>
          <p className="eyebrow">GenAI civic operating layer</p>
          <h1>CivicBridge AI</h1>
          <p className="subtitle">
            Services, complaints, documents, and public transparency in one accessible citizen workflow.
          </p>
        </div>
        <div className="top-actions" aria-label="Accessibility and language controls">
          <label>
            <span>Language</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value as LanguageCode)}>
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label} - {item.localName}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="icon-button" onClick={() => setContrast((value) => !value)} aria-pressed={contrast}>
            HC
          </button>
          <button type="button" className="icon-button" onClick={() => setLargeText((value) => !value)} aria-pressed={largeText}>
            A+
          </button>
        </div>
      </header>

      <nav className="tabs" aria-label="Main sections">
        {tabs.map((tab) => (
          <button key={tab} type="button" className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>
            {labels[tab]}
          </button>
        ))}
      </nav>

      <section className="notice-band" aria-live="polite">
        <strong>Prototype notice:</strong> CivicBridge AI is a civic-tech demo, not an official government portal. It avoids sensitive ID collection and keeps API keys server-side.
      </section>

      {activeTab === "dashboard" && (
        <>
          <section className="insight-strip" aria-label="Civic summary">
            <article>
              <span>Readiness score</span>
              <strong>84</strong>
              <p>Profile, document, and complaint readiness for common civic tasks.</p>
            </article>
            <article>
              <span>Best next service</span>
              <strong>Income Certificate</strong>
              <p>Useful for scholarships, welfare schemes, and fee waivers.</p>
            </article>
            <article>
              <span>Open civic issue</span>
              <strong>1 active</strong>
              <p>Road repair case is in progress with a public timeline.</p>
            </article>
            <article>
              <span>Inclusion mode</span>
              <strong>{largeText || contrast ? "On" : "Ready"}</strong>
              <p>Large text, high contrast, and simple-language flows are available.</p>
            </article>
          </section>

          <section className="action-ribbon" aria-label="Quick civic actions">
            <button type="button" onClick={() => { setAiInput("Which schemes am I eligible for as a student with family income below 4 lakh?"); }}>
              Discover schemes
            </button>
            <button type="button" onClick={() => setActiveTab("report")}>
              File issue in 60 sec
            </button>
            <button type="button" onClick={() => setActiveTab("documents")}>
              Check documents
            </button>
            <button type="button" onClick={() => setActiveTab("track")}>
              Track complaint
            </button>
          </section>

          <section className="dashboard-grid">
            <div className="left-stack">
              <ProfilePanel />
              <AiCompanion
                aiBusy={aiBusy}
                aiInput={aiInput}
                aiMode={aiMode}
                askAi={askAi}
                messages={messages}
                setAiInput={setAiInput}
              />
            </div>
          <section className="panel service-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Personalized discovery</p>
                <h2>Find the right public service</h2>
              </div>
              <span className="badge">{services.length} matches</span>
            </div>
            <div className="filters">
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search income, pothole, pension, tax..." />
              <select value={category} onChange={(event) => setCategory(event.target.value as "all" | ServiceCategory)}>
                {categories.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <article key={service.id} className="service-card">
                  <div>
                    <p className="service-code">{service.serviceCode}</p>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <dl>
                    <div>
                      <dt>Timeline</dt>
                      <dd>{service.timeline}</dd>
                    </div>
                    <div>
                      <dt>Department</dt>
                      <dd>{service.department}</dd>
                    </div>
                  </dl>
                  <button type="button" onClick={() => { setSelectedServiceId(service.id); setActiveTab("documents"); }}>
                    Checklist
                  </button>
                </article>
              ))}
            </div>
          </section>
        </section>
        </>
      )}

      {activeTab === "report" && (
        <section className="two-column">
          <section className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Open311-inspired flow</p>
                <h2>Report a public issue</h2>
              </div>
            </div>
            <form className="form-grid" onSubmit={submitComplaint}>
              <label>
                Issue description
                <textarea name="description" rows={5} placeholder="Example: There is a deep pothole near the school gate..." required />
              </label>
              <label>
                Location or landmark
                <input name="location" placeholder="Street, ward, landmark, or address" required />
              </label>
              <label>
                Urgency
                <select name="urgency" defaultValue="normal">
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                  <option value="critical">Critical public safety risk</option>
                </select>
              </label>
              <label>
                Contact preference
                <input name="contact" placeholder="Phone or email, optional" />
              </label>
              <button type="submit" className="primary-action">Create complaint</button>
            </form>
            {createdNotice && <p className="success">{createdNotice}</p>}
          </section>
          <aside className="panel helper-panel">
            <p className="eyebrow">AI cleanup preview</p>
            <h2>What CivicBridge adds</h2>
            <ul className="check-list">
              <li>Converts messy text into an official complaint summary.</li>
              <li>Routes to the likely department and service code.</li>
              <li>Creates a tracking ID and citizen timeline.</li>
              <li>Supports anonymous or masked contact details.</li>
            </ul>
          </aside>
        </section>
      )}

      {activeTab === "track" && (
        <section className="two-column">
          <section className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Live civic workflow</p>
                <h2>Track complaint</h2>
              </div>
            </div>
            <div className="filters">
              <input value={trackingId} onChange={(event) => setTrackingId(event.target.value)} placeholder="CB-2026-1048" />
              <button type="button" onClick={() => setTrackingId("CB-2026-2210")}>Try sample</button>
            </div>
            {trackedComplaint ? <ComplaintTimeline complaint={trackedComplaint} /> : <p className="empty">No complaint found for this tracking ID.</p>}
          </section>
          <aside className="panel">
            <p className="eyebrow">Escalation readiness</p>
            <h2>Next best action</h2>
            <p>
              If the SLA is missed, the citizen can escalate with the same tracking ID. Every department update is appended to the public timeline.
            </p>
            <button type="button" className="secondary-action" disabled={!trackedComplaint}>
              Escalate complaint
            </button>
          </aside>
        </section>
      )}

      {activeTab === "documents" && (
        <section className="two-column">
          <section className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Visit-prevention assistant</p>
                <h2>Document checklist</h2>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={lowLiteracy} onChange={(event) => setLowLiteracy(event.target.checked)} />
                Simple words
              </label>
            </div>
            <label>
              Select service
              <select value={selectedServiceId} onChange={(event) => setSelectedServiceId(event.target.value)}>
                {serviceCatalog.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
            <div className="document-card">
              <p className="service-code">{selectedService.serviceCode}</p>
              <h3>{selectedService.title}</h3>
              <p>{lowLiteracy ? "Take these papers before you apply. This helps avoid another visit." : selectedService.description}</p>
              <h4>Required documents</h4>
              <ul className="check-list">
                {selectedService.documents.map((document) => (
                  <li key={document}>{document}</li>
                ))}
              </ul>
              <h4>Optional documents</h4>
              <ul className="check-list muted-list">
                {selectedService.optionalDocuments.map((document) => (
                  <li key={document}>{document}</li>
                ))}
              </ul>
              <div className="detail-grid">
                <span>Fee: {selectedService.fee}</span>
                <span>Timeline: {selectedService.timeline}</span>
                <span>Office: {selectedService.officeChannel}</span>
                <span>Escalation: {selectedService.escalationContact}</span>
              </div>
            </div>
          </section>
          <aside className="panel">
            <p className="eyebrow">Common mistakes</p>
            <h2>Before you apply</h2>
            <ul className="check-list">
              <li>Make sure the name and address match across documents.</li>
              <li>Carry originals plus one copy when visiting an office.</li>
              <li>Use the tracking or receipt number for all follow-ups.</li>
            </ul>
            <button type="button" className="secondary-action" onClick={() => window.print()}>
              Print checklist
            </button>
          </aside>
        </section>
      )}

      {activeTab === "transparency" && (
        <section className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Open public performance</p>
              <h2>Transparency dashboard</h2>
            </div>
            <button type="button" className="secondary-action" onClick={() => downloadJson()}>
              Export open data
            </button>
          </div>
          <div className="metric-grid">
            {transparencyMetrics.map((metric) => (
              <article key={metric.label} className="metric-card">
                <p>{metric.label}</p>
                <strong>{metric.value}</strong>
                <span>{metric.detail}</span>
                <small>{metric.trend}</small>
              </article>
            ))}
          </div>
          <div className="bar-list">
            {departmentLoads.map((load) => (
              <div key={load.department} className="bar-row">
                <div>
                  <strong>{load.department}</strong>
                  <span>{load.open} open, {load.resolved} resolved</span>
                </div>
                <div className="bar-track" aria-label={`${load.sla}% resolved within SLA`}>
                  <span style={{ width: `${load.sla}%` }} />
                </div>
                <b>{load.sla}% SLA</b>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === "admin" && (
        <section className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Mock role switch: department officer</p>
              <h2>Department work queue</h2>
            </div>
            <span className="badge">{complaints.length} visible cases</span>
          </div>
          <div className="admin-list">
            {complaints.map((complaint) => (
              <article key={complaint.trackingId} className="admin-row">
                <div>
                  <p className="service-code">{complaint.trackingId}</p>
                  <h3>{complaint.title}</h3>
                  <p>{complaint.cleanDescription}</p>
                  <span>{complaint.department} | Contact: {complaint.contactMasked}</span>
                </div>
                <select value={complaint.status} onChange={(event) => updateComplaintStatus(complaint, event.target.value as ComplaintStatus)}>
                  {Object.entries(statusLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function AiCompanion({
  aiBusy,
  aiInput,
  aiMode,
  askAi,
  messages,
  setAiInput
}: {
  aiBusy: boolean;
  aiInput: string;
  aiMode: "gemini" | "mock";
  askAi: (event: FormEvent<HTMLFormElement>) => void;
  messages: AiMessage[];
  setAiInput: (value: string) => void;
}) {
  return (
    <section className="panel ai-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Intelligent companion</p>
          <h2>Ask CivicBridge</h2>
        </div>
        <span className="badge">{aiMode === "gemini" ? "Gemini" : "Mock AI"}</span>
      </div>
      <div className="chat-log" aria-live="polite">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`message ${message.role}`}>
            <span>{message.role === "assistant" ? "AI" : "You"}</span>
            <p>{message.content}</p>
          </div>
        ))}
        {aiBusy && <p className="typing">CivicBridge is checking services and requirements...</p>}
      </div>
      <form className="chat-form" onSubmit={askAi}>
        <input value={aiInput} onChange={(event) => setAiInput(event.target.value)} placeholder="Ask: What documents do I need for income certificate?" />
        <button type="submit" disabled={aiBusy}>Send</button>
      </form>
      <div className="quick-prompts">
        {["Track CB-2026-1048", "I need a scholarship", "Streetlight not working", "Documents for pension"].map((prompt) => (
          <button key={prompt} type="button" onClick={() => setAiInput(prompt)}>
            {prompt}
          </button>
        ))}
      </div>
    </section>
  );
}

function ProfilePanel() {
  return (
    <section className="panel profile-panel">
      <div>
        <p className="eyebrow">Personalized civic profile</p>
        <h2>Priya, Student in Pune</h2>
        <p>
          CivicMind is using a demo profile to recommend scholarships, certificates, and nearby public services without collecting sensitive IDs.
        </p>
      </div>
      <div className="profile-grid">
        <span>Student</span>
        <span>Income below 4 LPA</span>
        <span>English + Marathi</span>
        <span>Mobile-first</span>
      </div>
      <div className="score-ring" aria-label="Civic health score 84 out of 100">
        <strong>84</strong>
        <span>Civic health</span>
      </div>
    </section>
  );
}

function ComplaintTimeline({ complaint }: { complaint: Complaint }) {
  const progress = {
    submitted: 18,
    assigned: 34,
    inspection: 52,
    in_progress: 72,
    resolved: 100,
    rejected: 100,
    escalated: 84
  }[complaint.status];

  return (
    <article className="tracking-card">
      <div className="tracking-head">
        <div>
          <p className="service-code">{complaint.trackingId}</p>
          <h3>{complaint.title}</h3>
          <p>{complaint.cleanDescription}</p>
        </div>
        <span className={`status-pill ${complaint.status}`}>{statusLabels[complaint.status]}</span>
      </div>
      <div className="progress-track" aria-label={`Progress ${progress}%`}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <dl className="detail-grid">
        <div>
          <dt>Department</dt>
          <dd>{complaint.department}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{complaint.location}</dd>
        </div>
        <div>
          <dt>SLA</dt>
          <dd>{complaint.slaHours} hours</dd>
        </div>
        <div>
          <dt>Contact</dt>
          <dd>{complaint.contactMasked}</dd>
        </div>
      </dl>
      <ol className="timeline">
        {complaint.timeline.map((event, index) => (
          <li key={`${event.status}-${index}`}>
            <span />
            <div>
              <strong>{statusLabels[event.status]}</strong>
              <p>{event.note}</p>
              <small>{event.actor} | {event.date}</small>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

function downloadJson() {
  const blob = new Blob([JSON.stringify({ transparencyMetrics, departmentLoads }, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "civicbridge-open-data.json";
  link.click();
  URL.revokeObjectURL(url);
}
