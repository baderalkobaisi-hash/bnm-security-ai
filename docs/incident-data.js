// The one demonstration record belongs only to this fictional training environment.
export const INCIDENT = Object.freeze({
  id: 'DEMO-001',
  type: 'Fictional service disruption',
  status: 'Awaiting human review',
  people: 'All simulated staff are accounted for',
  source: 'BNM Security AI synthetic training scenario',
  recommendedReview: 'Review the fictional continuity checklist with the designated incident lead.',
  isSimulation: true
});
export function getDemoIncident() { return {...INCIDENT}; }
