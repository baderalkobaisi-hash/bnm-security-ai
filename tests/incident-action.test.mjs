import {test} from 'node:test';
import assert from 'node:assert/strict';
import {registerActions} from '../public/site-actions.js';
import {getDemoIncident} from '../public/incident-data.js';
test('Read-only fictional incident action returns exactly the displayed source record',()=>{
 let def; registerActions({register(d){def=d}});
 assert.equal(def.name,'get_demo_incident');
 assert.equal(def.effect,'read');
 assert.deepEqual(def.execute({}),getDemoIncident());
 assert.equal(def.execute({}).isSimulation,true);
 const a=def.execute({});a.status='changed';
 assert.equal(def.execute({}).status,'Awaiting human review');
});
