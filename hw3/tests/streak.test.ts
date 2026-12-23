import {test,expect} from 'vitest';import {lossStreak} from '../src/domain/streak.js';import {seed,type Match} from '../src/domain/models.js';
test('newest final losses only, pending/postponed ignored, duplicates/order stable, empty and win/draw reset',()=>{
 const data=seed();expect(lossStreak(data.matches,'man-dan')).toBe(3);expect(lossStreak([...data.matches,...data.matches].reverse(),'man-dan')).toBe(3);expect(lossStreak([],'man-dan')).toBe(0);expect(lossStreak(data.matches,'absent')).toBe(0);
 const recent:Match={...data.matches[0]!,id:'latest',date:'2026-12-23T15:00:00Z'};
 expect(lossStreak([...data.matches,recent],'man-dan')).toBe(0);expect(lossStreak([...data.matches,{...recent,homeScore:1,awayScore:1}],'man-dan')).toBe(0);
 expect(lossStreak([{...recent,home:'north',away:'man-dan',homeScore:3,awayScore:0}],'man-dan')).toBe(1);
});
