import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { AgentNetwork, validateNetwork } from '../public/runtime/kernel.js';
test('Organizer-pinned runtime validates five-agent network and exact front agent',()=>{
 const manifest=JSON.parse(fs.readFileSync(new URL('../public/agent-manifest.json',import.meta.url)));
 const data=JSON.parse(fs.readFileSync(new URL('../public/bnm_security.network.json',import.meta.url)));
 const net=new AgentNetwork(data,manifest.networks[0].name);
 const result=validateNetwork(net);
 assert.deepEqual(result.errors,[]);
 assert.deepEqual(result.warnings,[]);
 assert.equal(net.specMap.size,5);
 assert.equal(net.findFrontMan(),manifest.networks[0].front_man);
 assert.deepEqual(result.externals,[]);
 assert.deepEqual(result.mcps,[]);
});
