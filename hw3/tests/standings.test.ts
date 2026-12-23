import {test,expect} from 'vitest';import {standings,standingsWithDelta,secondFromBottom} from '../src/domain/standings.js';import {seed} from '../src/domain/models.js';
test('points/GD/GF/id tie-break, upward-positive delta, second-last for league size and invalid data',()=>{
 const s=seed();const rows=standingsWithDelta(s.teams,s.matches);expect(rows.find(r=>r.teamId==='man-dan')).toMatchObject({position:5,points:3,lost:3});expect(secondFromBottom(rows)?.teamId).toBe('man-dan');expect(rows.some(r=>r.delta!==0)).toBe(true);
 expect(secondFromBottom([])).toBe(null);expect(secondFromBottom(rows.slice(0,1))).toBe(null);expect(secondFromBottom(rows.slice(0,2))).toBe(rows[0]);
 expect(standings(s.teams,[]).map(r=>r.teamId)).toEqual([...s.teams].map(t=>t.id).sort());expect(standings(s.teams,[...s.matches,...s.matches].reverse())).toEqual(standings(s.teams,s.matches));
 expect(()=>standings(s.teams,[{...s.matches[0]!,home:'missing'}])).toThrow();expect(()=>standings([s.teams[0],s.teams[0]],[])).toThrow();expect(()=>standings(s.teams,[{...s.matches[0]!,homeScore:-1}])).toThrow();
});
