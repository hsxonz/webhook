import axios from 'axios';
import log from './logger.js';

const BASE = (process.env.QUEUE_API_URL || 'http://127.0.0.1:3002').replace(/\/$/, '');
const TIMEOUT_MS = Number(process.env.AVATAR_ASK_TIMEOUT_MS) || 2000;
const ENABLED = String(process.env.AVATAR_ASK_ENABLED ?? 'true') !== 'false';
const LOG_EVERY_MS = 60_000;

let lastLoggedAt = 0;

const noteFailure = (message) => {
  const now = Date.now();
  if (now - lastLoggedAt < LOG_EVERY_MS) return;
  lastLoggedAt = now;
  log.error('Hoi cap nhat avatar nguoi gui that bai:', message);
};

export const ask = (phone, session, name) => {
  if (!ENABLED || !phone) return;
  axios
    .post(`${BASE}/avatar/sender`, { phone, session, name: name || '' }, { timeout: TIMEOUT_MS })
    .catch((err) => noteFailure(err.message));
};
