import {getDemoIncident} from './incident-data.js';
import { boot } from './runtime/index.js';
const base = new URL('./', import.meta.url).href;
const status = document.querySelector('#status');
const record = getDemoIncident();
const visible = document.querySelector('#incident-record');
if (visible) visible.textContent = [record.id,record.type,record.status,record.people,record.source,record.recommendedReview].join(' | ');
try {
  await boot('#agent-app', {originUrl:base, sandboxWorkerUrl:new URL('runtime/sandbox-worker.js',base).href});
  status.textContent = 'Reference runtime loaded with one read-only fictional incident action. Configure a permitted router/model in Settings before actual inference; no live model test has been performed.';
} catch (error) {
  status.textContent = 'Runtime unavailable: ' + error.message;
}
