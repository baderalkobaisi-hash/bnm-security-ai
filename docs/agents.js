import {getDemoIncident} from './incident-data.js';
import { boot } from './runtime/index.js';
const base = new URL('./', import.meta.url).href;
const status = document.querySelector('#status');
const record = getDemoIncident();
const visible = document.querySelector('#incident-record');
if (visible) visible.textContent = [record.id,record.type,record.status,record.people,record.source,record.recommendedReview].join(' | ');
try {
  await boot('#agent-app', {originUrl:base, sandboxWorkerUrl:new URL('runtime/sandbox-worker.js',base).href});
  status.textContent = 'Reference runtime loaded with one read-only fictional incident action. Gemini-compatible runtime verified by the organizer Stage 1 automated checker, including an HTTP 200 real-model request. Visitors must use an authorized key and no operational data. Final judging remains pending.';
} catch (error) {
  status.textContent = 'Runtime unavailable: ' + error.message;
}
