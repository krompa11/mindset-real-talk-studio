const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const HOST = process.env.HOST || "0.0.0.0";
const PORT = Number(process.env.PORT || 4173);
const ROOT = __dirname;
const OPENAI_URL = "https://api.openai.com/v1/responses";
const DEFAULT_MODEL = "gpt-5-mini";
const ALLOWED_MODELS = new Set(["gpt-5", "gpt-5-mini", "gpt-5-nano"]);

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
};

const CONTENT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    hook: { type: "string" },
    body: { type: "string" },
    caption: { type: "string" },
    cta: { type: "string" },
    hashtags: {
      type: "array",
      minItems: 5,
      maxItems: 5,
      items: { type: "string" },
    },
    imageIdea: { type: "string" },
    videoIdea: { type: "string" },
    keywords: {
      type: "array",
      minItems: 5,
      maxItems: 8,
      items: { type: "string" },
    },
  },
  required: [
    "hook",
    "body",
    "caption",
    "cta",
    "hashtags",
    "imageIdea",
    "videoIdea",
    "keywords",
  ],
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(payload));
}

function sendFile(filePath, response) {
  const extension = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[extension] || "application/octet-stream";

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500, {
        "Content-Type": "text/plain; charset=utf-8",
      });
      response.end(error.code === "ENOENT" ? "Not found" : "Server error");
      return;
    }

    response.writeHead(200, { "Content-Type": contentType });
    response.end(data);
  });
}

async function readJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

function sanitizeModel(model) {
  return ALLOWED_MODELS.has(model) ? model : DEFAULT_MODEL;
}

function modifierInstruction(modifier) {
  switch (modifier) {
    case "harder":
      return "Make the language sharper, more confronting, and more direct.";
    case "emotional":
      return "Increase vulnerability, emotional depth, and intimacy.";
    case "viral-hook":
      return "Push the hook to be more scroll-stopping while keeping the rest coherent.";
    case "english":
      return "Ensure all output is in polished natural English.";
    default:
      return "Keep the tone aligned with the selected settings.";
  }
}

function buildDeveloperPrompt(language) {
  const languageLabel = language === "en" ? "English" : "German";

  return [
    "You are a premium Instagram content strategist for the brand mindset.real.talk.",
    "Your niche is mindset, psychology, self-worth, relationships, attachment wounds, emotional healing, toxic dynamics, inner strength, and men-women dynamics.",
    "Brand style: black, white, gold, elegant, modern, emotional, high-end, psychologically sharp.",
    "Audience: women and men aged 18 to 40 who love deep, viral, emotionally intelligent social content.",
    `Return all fields in ${languageLabel}.`,
    "Hook must be one strong line.",
    "Body must be optimized for the selected content type and stay easy to read on Instagram.",
    "Caption should be emotionally deep, psychologically clear, and concise.",
    "CTA must match the selected goal.",
    "Hashtags must be exactly 5 and each must start with #.",
    "Keywords must be short and relevant.",
    "ImageIdea and videoIdea must be concrete, cinematic, and on-brand.",
    "Do not include emojis, markdown, explanations, numbering, or any text outside the JSON response.",
  ].join(" ");
}

function buildUserPrompt(payload) {
  const requestBrief = {
    theme: payload.theme,
    language: payload.language,
    tone: payload.tone,
    length: payload.length,
    contentType: payload.contentType,
    goal: payload.goal,
    modifier: payload.modifier,
    requestedModel: payload.model,
    modifierInstruction: modifierInstruction(payload.modifier),
    topicContext: payload.topicContext,
  };

  return [
    "Create one complete Instagram content package.",
    "Use the following request context:",
    JSON.stringify(requestBrief),
    "Body formatting rules:",
    "Reel: short on-screen lines.",
    "Post: short readable paragraphs.",
    "Story: use Story 1, Story 2, etc. separated by blank lines.",
    "Karussell: use Slide 1, Slide 2, etc. separated by blank lines.",
  ].join("\n");
}

function extractTextOutput(data) {
  const output = Array.isArray(data.output) ? data.output : [];

  for (const item of output) {
    if (!item || item.type !== "message" || !Array.isArray(item.content)) {
      continue;
    }

    for (const contentItem of item.content) {
      if (contentItem.type === "output_text" && typeof contentItem.text === "string") {
        return contentItem.text;
      }

      if (contentItem.type === "refusal" && typeof contentItem.refusal === "string") {
        throw new Error(contentItem.refusal);
      }
    }
  }

  throw new Error("Die OpenAI-Antwort enthielt keinen verwertbaren Text.");
}

function normalizeList(list, { prefixHash = false, minItems = 0, maxItems = Number.MAX_SAFE_INTEGER } = {}) {
  if (!Array.isArray(list)) {
    return [];
  }

  const normalized = list
    .map((item) => String(item || "").trim())
    .filter(Boolean)
    .map((item) => (prefixHash && !item.startsWith("#") ? `#${item.replace(/^#+/, "")}` : item))
    .slice(0, maxItems);

  return normalized.slice(0, Math.max(minItems, normalized.length));
}

function normalizeContent(content) {
  const hashtags = normalizeList(content.hashtags, {
    prefixHash: true,
    minItems: 5,
    maxItems: 5,
  });
  const keywords = normalizeList(content.keywords, {
    minItems: 5,
    maxItems: 8,
  });

  if (hashtags.length !== 5) {
    throw new Error("Die OpenAI-Antwort enthielt nicht genau 5 Hashtags.");
  }

  if (keywords.length < 5) {
    throw new Error("Die OpenAI-Antwort enthielt zu wenige Keywords.");
  }

  return {
    hook: String(content.hook || "").trim(),
    body: String(content.body || "").trim(),
    caption: String(content.caption || "").trim(),
    cta: String(content.cta || "").trim(),
    hashtags,
    imageIdea: String(content.imageIdea || "").trim(),
    videoIdea: String(content.videoIdea || "").trim(),
    keywords,
  };
}

async function handleStatus(_request, response) {
  sendJson(response, 200, {
    ok: true,
    hasServerKey: Boolean(process.env.OPENAI_API_KEY),
    defaultModel: DEFAULT_MODEL,
  });
}

async function handleHealth(_request, response) {
  sendJson(response, 200, {
    ok: true,
  });
}

async function handleGenerate(request, response) {
  try {
    const payload = await readJsonBody(request);
    const apiKey = process.env.OPENAI_API_KEY || String(payload.apiKey || "").trim();

    if (!apiKey) {
      sendJson(response, 400, {
        ok: false,
        error:
          "Kein OpenAI API-Key gefunden. Setze OPENAI_API_KEY im Server oder trage einen API-Key in der App ein.",
      });
      return;
    }

    const model = sanitizeModel(payload.model);

    const openaiResponse = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        reasoning: {
          effort: "low",
        },
        input: [
          {
            role: "developer",
            content: buildDeveloperPrompt(payload.language),
          },
          {
            role: "user",
            content: buildUserPrompt(payload),
          },
        ],
        text: {
          format: {
            type: "json_schema",
            name: "instagram_content_package",
            strict: true,
            schema: CONTENT_SCHEMA,
          },
        },
      }),
    });

    const raw = await openaiResponse.json();

    if (!openaiResponse.ok) {
      const message =
        raw?.error?.message ||
        raw?.error ||
        "Die OpenAI-Anfrage konnte nicht erfolgreich abgeschlossen werden.";
      sendJson(response, openaiResponse.status, {
        ok: false,
        error: message,
      });
      return;
    }

    const outputText = extractTextOutput(raw);
    const parsed = JSON.parse(outputText);
    const content = normalizeContent(parsed);

    sendJson(response, 200, {
      ok: true,
      model,
      content,
      usage: raw.usage || null,
    });
  } catch (error) {
    sendJson(response, 500, {
      ok: false,
      error: error instanceof Error ? error.message : "Unbekannter Serverfehler",
    });
  }
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || `${HOST}:${PORT}`}`);

  if (request.method === "GET" && url.pathname === "/api/status") {
    await handleStatus(request, response);
    return;
  }

  if (request.method === "GET" && url.pathname === "/healthz") {
    await handleHealth(request, response);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/generate") {
    await handleGenerate(request, response);
    return;
  }

  const urlPath = url.pathname === "/" ? "/index.html" : url.pathname;
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(ROOT, safePath);

  if (!filePath.startsWith(ROOT)) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  sendFile(filePath, response);
});

server.listen(PORT, HOST, () => {
  const displayHost = HOST === "0.0.0.0" ? "localhost" : HOST;
  console.log(`mindset.real.talk Content Studio running at http://${displayHost}:${PORT}`);
});
