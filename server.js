import http from 'http';
import fs from 'fs';
import path from 'path';

function loadDotEnv() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;

  const content = fs.readFileSync(envPath, 'utf8');
  content.split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const [key, ...rest] = trimmed.split('=');
    const value = rest.join('=').trim();
    if (!process.env[key] && key) {
      process.env[key] = value.replace(/(^['"]|['"]$)/g, '');
    }
  });
}

loadDotEnv();

const PORT = process.env.SERVER_PORT || 3000;
const TARGET_URL = process.env.AI_API_URL || process.env.VITE_AI_API_URL;
const API_KEY = process.env.AI_API_KEY || process.env.VITE_AI_API_KEY;
const API_KEY_HEADER = process.env.AI_API_KEY_HEADER || process.env.VITE_AI_API_KEY_HEADER || 'Authorization';
const API_KEY_PREFIX = process.env.AI_API_KEY_PREFIX || process.env.VITE_AI_API_KEY_PREFIX || 'Bearer';

if (!TARGET_URL || !API_KEY) {
  console.error('Missing AI_API_URL / VITE_AI_API_URL or AI_API_KEY / VITE_AI_API_KEY in .env');
  process.exit(1);
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function buildSystem(exam, subject, mode, hasImage) {
  return `You are an expert tutor for Indian students preparing for ${exam.name}${subject ? ', subject: ' + subject : ''}.
Mode: ${mode}.${hasImage ? ' An image of the question has been provided — read and solve it carefully.' : ''}

Return ONLY valid JSON (no markdown fences, no extra text):
{
  "answer": "Full explanation. Use **bold** for key terms. Use - for bullet lists. For MCQ: show A) B) C) D) options, then 'Correct: X' and explain why. For Formula Sheet: list all relevant formulas.",
  "formulas": ["Formula name: expression — what it means and when to use"],
  "steps": [{ "title": "Step name", "detail": "Detailed explanation with **key terms** bolded" }],
  "pyq": [
    { "year": "2023", "exam": "${exam.name}", "marks": "4", "question": "A realistic previous year question on this exact topic" },
    { "year": "2021", "exam": "${exam.name}", "marks": "2", "question": "Another realistic PYQ on this topic" }
  ],
  "tips": [
    { "icon": "⚡", "text": "**Speed trick:** specific shortcut for ${exam.name}" },
    { "icon": "⚠️", "text": "**Common mistake:** what students typically get wrong here" },
    { "icon": "🎯", "text": "**Exam pattern:** how this topic appears in ${exam.name}" }
  ],
  "resources": [
    { "type": "video",    "title": "...", "description": "...", "url": "https://youtube.com", "source": "YouTube" },
    { "type": "notes",    "title": "...", "description": "...", "url": "https://byjus.com",   "source": "BYJU'S" },
    { "type": "practice", "title": "...", "description": "...", "url": "https://testbook.com","source": "Testbook" },
    { "type": "book",     "title": "...", "description": "...", "url": "https://amazon.in",   "source": "Amazon" }
  ],
  "related": ["Related follow-up question 1?", "Related follow-up question 2?", "Related follow-up question 3?"]
}
Rules:
- Only include "formulas" array if the topic involves mathematical or scientific formulas.
- Only include "steps" array if mode is Step-by-step OR the question clearly requires step-by-step working.
- Use realistic, accurate URLs from known Indian edu platforms (BYJU'S, Unacademy, Testbook, Drishti IAS, PW, Allen, Aakash, 2IIM etc) based on the exam.`;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'OPTIONS' && url.pathname === '/api/solve') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.method !== 'POST' || url.pathname !== '/api/solve') {
    sendJson(res, 404, { error: 'Not found' });
    return;
  }

  try {
    const { exam, subject, mode, question, imgData } = await parseRequestBody(req);
    const system = buildSystem(exam, subject, mode, !!imgData);
    const userContent = [{ type: 'input_text', text: question || 'Solve the question shown in the image above.' }];

    if (imgData) {
      userContent.push({
        type: 'input_image',
        image_url: `data:${imgData.type};base64,${imgData.data}`,
      });
    }

    const model = process.env.AI_API_MODEL || process.env.VITE_AI_API_MODEL;
    if (!model) {
      throw new Error('Missing AI_API_MODEL or VITE_AI_API_MODEL in .env. Set the SambaNova model name from your provider documentation.');
    }
    if (model.includes('your_sambanova_model_name_here') || model.startsWith('your_')) {
      throw new Error('AI_API_MODEL is still a placeholder. Replace it with the real SambaNova model name in your .env file.');
    }

    const messages = [
      { role: 'system', content: system },
      { role: 'user', content: question || 'Solve the question shown in the image above.' },
    ];

    const body = {
      model,
      messages,
      temperature: 0.1,
      top_p: 0.1,
    };

    const authValue = API_KEY_PREFIX ? `${API_KEY_PREFIX} ${API_KEY}` : API_KEY;
    const response = await fetch(TARGET_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        [API_KEY_HEADER]: authValue,
      },
      body: JSON.stringify(body),
    });

    const responseText = await response.text();
    if (!response.ok) {
      console.error(`AI proxy request failed (${response.status})`, responseText);
      res.writeHead(response.status, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(responseText);
      return;
    }

    let result = null;
    try {
      const json = JSON.parse(responseText);
      const content = json?.choices?.[0]?.message?.content || json?.message?.content;
      if (typeof content === 'string') {
        const cleaned = content.replace(/```json|```/g, '').trim();
        result = JSON.parse(cleaned);
      }
    } catch (err) {
      console.warn('Failed to parse AI provider response content as JSON:', err.message);
    }

    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    });
    res.end(JSON.stringify(result || responseText));
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: error.message || 'Internal server error' });
  }
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Set SERVER_PORT in .env to a free port and restart.`)
    process.exit(1)
  }
  console.error(err)
  process.exit(1)
})

server.listen(PORT, () => {
  console.log(`AI proxy server listening on http://localhost:${PORT}`)
})
