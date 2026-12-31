import { getDemoIncident } from './incident-data.js';

// This tool retrieves precisely the same synthetic record displayed on the page.
export function registerActions(actions) {
  actions.register({
    name:'get_demo_incident',
    description:'Read the visible fictional incident status, staff accountability, provenance, and human review recommendation. No real site data or external calls.',
    effect:'read',
    inputSchema:{type:'object',properties:{},additionalProperties:false},
    execute:()=>getDemoIncident(),
  });
}
