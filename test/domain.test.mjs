import { describe, expect, it } from 'vitest';
import { ControlInvestigationRegistry } from '../domain.mjs';
describe('ControlInvestigationRegistry', () => {
  it('records investigation when scope and findings are documented', () => {
    const r = new ControlInvestigationRegistry();
    expect(r.investigate({supplierId:'SUP-1',controlId:'C-1',investigator:'case-lead',scopeDefined:true,findingsRecorded:true}).status).toBe('investigated');
  });
  it('keeps investigation open when findings are not recorded', () => {
    const r = new ControlInvestigationRegistry();
    expect(r.investigate({supplierId:'SUP-2',controlId:'C-2',investigator:'case-lead',scopeDefined:true,findingsRecorded:false}).status).toBe('investigation-open');
  });
});
