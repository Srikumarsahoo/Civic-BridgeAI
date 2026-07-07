import { getComplaintByTrackingId, getServiceById, searchServices, serviceCatalog } from "./data";
import type { AiMessage, AiResponse, LanguageCode } from "./types";

const languageNames: Record<LanguageCode, string> = {
  en: "English",
  hi: "Hindi",
  bn: "Bengali",
  ta: "Tamil",
  te: "Telugu",
  mr: "Marathi",
  kn: "Kannada",
  ml: "Malayalam",
  gu: "Gujarati",
  pa: "Punjabi",
  ur: "Urdu"
};

export async function answerWithCivicAi({
  messages,
  language
}: {
  messages: AiMessage[];
  language: LanguageCode;
}): Promise<AiResponse> {
  const userText = messages[messages.length - 1]?.content ?? "";
  const recommended = searchServices(userText).slice(0, 3);
  const trackingMatch = userText.match(/CB-\d{4}-\d{4}/i);
  const trackedComplaint = trackingMatch ? getComplaintByTrackingId(trackingMatch[0]) : undefined;
  const key = process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim();

  if (!key) {
    return mockCivicAnswer(userText, language, recommended.map((service) => service.id), trackedComplaint?.trackingId);
  }

  try {
    const catalogContext = serviceCatalog
      .map(
        (service) =>
          `${service.serviceCode}: ${service.title} (${service.department}). Docs: ${service.documents.join(", ")}. Timeline: ${service.timeline}.`
      )
      .join("\n");

    const prompt = `You are CivicMind AI, a trusted public-service companion for Indian citizens.

Reply in ${languageNames[language]} using short sections, plain language, and concrete next actions.

Rules:
- Ground your answer only in the service catalog below and the citizen's message.
- If something depends on a real government office or official deadline, say it should be verified with the department.
- Never ask for Aadhaar, bank OTP, passwords, or sensitive identity numbers.
- If the citizen asks for a complaint, identify the likely department, urgency, and what information is still needed.
- If the citizen asks for documents, return a checklist and common mistakes.
- If the citizen asks for eligibility, explain assumptions clearly.
- End with one helpful next action.

Service catalog:
${catalogContext}

Citizen conversation:
${messages.map((message) => `${message.role}: ${message.content}`).join("\n")}`;

    const interaction = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key
      },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        model: process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash",
        input: prompt
      })
    });

    if (interaction.ok) {
      const data = (await interaction.json()) as {
        output_text?: string;
        output?: { text?: string }[];
        steps?: {
          content?: { text?: string; type?: string }[];
          modelOutput?: { content?: { text?: { text?: string } }[] };
          type?: string;
        }[];
      };
      const answer =
        data.output_text ??
        data.output?.map((item) => item.text).filter(Boolean).join("\n") ??
        data.steps
          ?.flatMap((step) => step.content ?? [])
          .map((content) => content.text)
          .filter(Boolean)
          .join("\n") ??
        data.steps
          ?.flatMap((step) => step.modelOutput?.content ?? [])
          .map((content) => content.text?.text)
          .filter(Boolean)
          .join("\n");

      if (answer?.trim()) {
        return {
          answer: answer.trim(),
          mode: "gemini",
          recommendedServiceIds: recommended.map((service) => service.id),
          actions: buildActions(userText, trackedComplaint?.trackingId)
        };
      }
    }

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key
      },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.25, maxOutputTokens: 750 }
      })
    });

    if (!response.ok) {
      return mockCivicAnswer(userText, language, recommended.map((service) => service.id), trackedComplaint?.trackingId);
    }

    const data = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const answer = data.candidates?.[0]?.content?.parts?.map((part) => part.text).join("\n").trim();

    return {
      answer: answer || mockCivicAnswer(userText, language, recommended.map((service) => service.id)).answer,
      mode: "gemini",
      recommendedServiceIds: recommended.map((service) => service.id),
      actions: buildActions(userText, trackedComplaint?.trackingId)
    };
  } catch {
    return mockCivicAnswer(userText, language, recommended.map((service) => service.id), trackedComplaint?.trackingId);
  }
}

function mockCivicAnswer(
  userText: string,
  language: LanguageCode,
  serviceIds: string[],
  trackingId?: string
): AiResponse {
  const services = serviceIds.map(getServiceById).filter(Boolean);
  const trackedComplaint = trackingId ? getComplaintByTrackingId(trackingId) : undefined;

  if (trackedComplaint) {
    return {
      mode: "mock",
      recommendedServiceIds: serviceIds,
      actions: ["Open tracking view", "Show escalation option"],
      answer: `Tracking ${trackedComplaint.trackingId}: your complaint is currently ${trackedComplaint.status.replace("_", " ")} with ${trackedComplaint.department}. Latest update: ${trackedComplaint.timeline.at(-1)?.note}. If there is no movement within the SLA, use the escalation button.`
    };
  }

  const primary = services[0];
  if (!primary) {
    return {
      mode: "mock",
      recommendedServiceIds: [],
      actions: ["Ask one clarifying question"],
      answer:
        language === "en"
          ? "I can help you find the right service, prepare documents, or report a public issue. Tell me what you need in one sentence, for example: 'I need an income certificate' or 'The streetlight is not working near my house.'"
          : "I can help in your selected language when Gemini is connected. For this offline demo, please use the service cards or ask about a certificate, complaint, pension, tax, road, light, health, scholarship, or license."
    };
  }

  return {
    mode: "mock",
    recommendedServiceIds: serviceIds,
    actions: ["Recommend service", "Prepare checklist", "Start guided flow"],
    answer: `The best match is ${primary.title} from ${primary.department}. You usually need ${primary.documents
      .slice(0, 3)
      .join(", ")}. Expected timeline: ${primary.timeline}. You can apply through ${primary.onlineChannel} or visit ${primary.officeChannel}. I can also prepare a checklist or help you file a complaint.`
  };
}

function buildActions(userText: string, trackingId?: string) {
  const actions = ["Show recommended services"];
  if (trackingId) actions.push("Open complaint timeline");
  if (/document|docs|certificate|proof|checklist/i.test(userText)) actions.push("Generate document checklist");
  if (/complaint|report|pothole|streetlight|garbage|water|road/i.test(userText)) actions.push("Start complaint report");
  return actions;
}
