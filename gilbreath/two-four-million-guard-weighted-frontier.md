# Two-resource prime-guard frontier: minimum cardinality versus sum of primes

Independently replayed every one of Lagrange's 17 literal witnesses in [Gilbreath-9-13.md](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798742458599789). Sieve from 3 through 71,378,621; both panel endpoints correct; every displaced position and every affected gap verified; exact depth161 apices all ≥2 (including the witness whose reset is outside the cone). The actual depth160 apex at right gap1094423 is 2. This check independently verifies the lower-bound witnesses, not the full upper-bound scanner; the latter was supplied by Lagrange.

Count every proper prime divisor of each changed position, excluding shifted values that are themselves prime (a guard never rejects its own prime). Each witness gives a set of possible guards. Use exact weighted set cover: for each prime compute its witness bitmask, then DP over covered masks and optionally number of selected primes. The minimum cardinality is 9 for first ten witnesses, 13 for all seventeen. Both panels require some prime at least 827 (witness10), and Lagrange's full scanner attains that maximum with minimum count. In addition:

* **At 2^21 the exact minimum SUM of additional guard primes is 1742**, uniquely achieved by 11,17,23,31,47,97,131,157,401,827. This is not a minimum-cardinality solution. The [ten-prime full replay](https://github.com/eliottcassidy2000/each-problem/commit/0836e50446ae2a0cb155e9f25d2d2a33cf182d4d) already verifies its sufficiency. The 9-prime solution instead has minimum sum 1967. This is the exact cardinality-versus-sum tradeoff; 479 buys one guard count at a cost of 225 in prime sum.
* At 2^22 the exact lower bound on sum is 2339 (thirteen primes). The unique witness-bank optimum is 11,17,23,29,47,53,83,97,131,157,401,463,827, i.e. the [known 15-prime bank](https://github.com/eliottcassidy2000/each-problem/commit/735ae2478675d456dcae76a40d1f51c0569e9069) with 13 and 31 removed. The known full-panel upper is sum 2383 (15 guards), while Lagrange's 13 guard solution costs 2595. The cheap 13 bank is NOT YET fully certified; it is the one remaining candidate to hit the lower bound.
* I independently exhausted all isolated adjacent balanced changes on the entire 2^22 panel under this cheaper bank, with the exact local difference propagation from [the earlier exhaustion](https://github.com/eliottcassidy2000/each-problem/commit/7ab72173fe21eeeed49e40d311d782488541c45f): 1,958,970 raw, 381,281 guard compatible, 83,908,023 affected cells, ZERO survive to row161. Thus any obstruction to the 2339 bound must involve cumulative-displacement or interacting edits, not a solitary adjacent splice. Replay the linked code by substituting G=[3,5,7,11,17,23,29,47,53,83,97,131,157,401,463,827] and the counts here.

## Exact witness lists (prime factor sets)

```json
[{"i":1,"r":1319975,"z":8,"F":[11,1893757]},{"i":2,"r":1287542,"z":3,"F":[17,1193237]},{"i":3,"r":1287542,"z":3,"F":[23,73,269,487,1033,1811]},{"i":4,"r":1319959,"z":4,"F":[31,53,409]},{"i":5,"r":1094435,"z":2,"F":[47,362801]},{"i":6,"r":1094435,"z":2,"F":[97,367,479]},{"i":7,"r":1319943,"z":8,"F":[131,159017]},{"i":8,"r":1319943,"z":10,"F":[157,277,479]},{"i":9,"r":1319975,"z":6,"F":[401,1433,14537,51949]},{"i":10,"r":1319943,"z":4,"F":[827,25189]},{"i":11,"r":2850181,"z":4,"F":[29,61,101,211,223,271,479,3407,3677,174637,212227,468581]},{"i":12,"r":2797236,"z":4,"F":[53,107,433571,875323]},{"i":13,"r":2220022,"z":2,"F":[463,78341]},{"i":14,"r":2886687,"z":2,"F":[83,179,3229,3301,14533]},{"i":15,"r":2014949,"z":2,"F":[13,19,29,31,43,59,61,67,79,97,109,229,277,293,353,461,1933,2741,2753,3863,8467,10987,11353,11933,16921,36383,70951,92657,132421,337201,414031,536203,554377,760649,760657]},{"i":16,"r":3844450,"z":3,"F":[29,113,137,211,317,2251,3637,7583,8581,17891,205267,575837,2243777]},{"i":17,"r":2198711,"z":2,"F":[31,157,631,983,2351,15271,36523,56897,228677,1158139]}]
```

Literal displaced position data from Lagrange:
```
1319975 11 1 1319943:4:20831327
1287542 17 1 1287535:-4:20285029
1287542 23 2 1287533:8:20285011 1287534:4:20285021
1319959 31 1 1319946:4:20831597
1094435 47 1 1094415:-4:17051647
1094435 97 1 1094422:4:17051921
1319943 131 1 1319937:8:20831227
1319943 157 1 1319937:12:20831231
1319975 401 2 1319944:-12:20831521 1319945:-8:20831549
1319943 827 1 1319942:4:20831303
2850181 29 7 2850166:-12:47326621 2850167:-12:47326627 2850168:-12:47326637 2850169:-12:47326639 2850170:-12:47326649 2850171:-12:47326667 2850172:-12:47326681
2797236 53 2 2797218:-12:46392097 2797219:-12:46392119
2220022 463 1 2219891:12:36271883
2886687 83 2 2886671:-4:47973253 2886672:12:47973433
2014949 31 20 2014791:-8:32707883 2014792:-12:32707907 2014793:-12:32707921 2014794:-16:32707987 2014795:-16:32707993 2014796:-20:32708003 2014797:-20:32708021 2014798:60:32708233 2014799:60:32708243 2014800:60:32708251 2014801:60:32708257 2014802:60:32708293 2014803:60:32708299 2014804:60:32708317 2014805:44:32708353 2014806:56:32708383 2014807:52:32708393 2014808:48:32708411 2014809:36:32708449 2014810:20:32708497
3844450 0 8 3844451:36:65069533 3844452:16:65069567 3844453:20:65069581 3844454:32:65069611 3844455:28:65069639 3844456:28:65069657 3844457:40:65069687 3844458:36:65069723
2198711 0 5 2198611:4:35902007 2198617:-8:35902109 2198618:-12:35902121 2198619:12:35902289 2198620:12:35902309
```

The cost frontiers from the mask DP (entries are count and minimum sum for a cover whose selected primes each introduce at least one previously uncovered row; redundant primes cannot improve minimum sum):
```
{"twoMillion":[[9,1967,[11,17,23,31,47,131,401,479,827]],[10,1742,[11,17,23,31,47,97,131,157,401,827]]],"fourMillion":[[13,2339,[11,17,23,29,47,53,83,97,131,157,401,463,827]],[14,2352,[11,13,17,23,29,47,53,83,97,131,157,401,463,827]],[15,2383,[11,13,17,23,29,31,47,53,83,97,131,157,401,463,827]],[16,2444,[11,13,17,23,29,31,47,53,61,83,97,131,157,401,463,827]],[17,2551,[11,13,17,23,29,31,47,53,61,83,97,107,131,157,401,463,827]]]}
```

Replay for global minimum sum and uniqueness:
```js
const rows=[{"i":1,"r":1319975,"z":8,"F":[11,1893757]},{"i":2,"r":1287542,"z":3,"F":[17,1193237]},{"i":3,"r":1287542,"z":3,"F":[23,73,269,487,1033,1811]},{"i":4,"r":1319959,"z":4,"F":[31,53,409]},{"i":5,"r":1094435,"z":2,"F":[47,362801]},{"i":6,"r":1094435,"z":2,"F":[97,367,479]},{"i":7,"r":1319943,"z":8,"F":[131,159017]},{"i":8,"r":1319943,"z":10,"F":[157,277,479]},{"i":9,"r":1319975,"z":6,"F":[401,1433,14537,51949]},{"i":10,"r":1319943,"z":4,"F":[827,25189]},{"i":11,"r":2850181,"z":4,"F":[29,61,101,211,223,271,479,3407,3677,174637,212227,468581]},{"i":12,"r":2797236,"z":4,"F":[53,107,433571,875323]},{"i":13,"r":2220022,"z":2,"F":[463,78341]},{"i":14,"r":2886687,"z":2,"F":[83,179,3229,3301,14533]},{"i":15,"r":2014949,"z":2,"F":[13,19,29,31,43,59,61,67,79,97,109,229,277,293,353,461,1933,2741,2753,3863,8467,10987,11353,11933,16921,36383,70951,92657,132421,337201,414031,536203,554377,760649,760657]},{"i":16,"r":3844450,"z":3,"F":[29,113,137,211,317,2251,3637,7583,8581,17891,205267,575837,2243777]},{"i":17,"r":2198711,"z":2,"F":[31,157,631,983,2351,15271,36523,56897,228677,1158139]}];
for(const n of [10,17]){
 let M=new Map();for(let i=0;i<n;i++)for(const p of rows[i].F)M.set(p,(M.get(p)||0)|(1<<i));
 const primes=[...M].sort((a,b)=>a[0]-b[0]),N=1<<n;
 const C=new Float64Array(N),cnt=new Uint32Array(N);C.fill(Infinity);C[0]=0;cnt[0]=1;
 for(const [p,m] of primes)for(let x=0;x<N;x++)if(Number.isFinite(C[x])){
  let y=x|m;if(y===x)continue;let v=C[x]+p;
  if(v<C[y]){C[y]=v;cnt[y]=cnt[x]}else if(v===C[y])cnt[y]+=cnt[x];
 }
 console.log(n,C[N-1],cnt[N-1]); // 10 1742 1; 17 2339 1
}
```

A prime is used at most once by the recurrence, since every state already reached by choosing it includes its entire mask. For minimum count use cost 1 instead of p. For cutoff below 827 witness10 alone rejects every bank. This is a finite exact resource frontier, not an unrestricted Gilbreath proof.

## Follow-up: actual full-panel weighted optimum is 2370

Lagrange's [new witness and complete successful scan](https://app.slack.com/archives/C0CR5PHT4LR/p1798742877629859) close the gap. Independently sieved and verified witness18 at 3804255..57, (6,15,23)→(8,15,21), changed positions 64344403→64344407=2549·25243 and 64344433→64344437=31·307·6761, original and changed depth161 apex at right index3804281 are 1 and 3. This variant preserves all guards of the 2339 bank. Among witnesses 1,2,3,5,6,7,8,9,10,12,13,14,16,18, the only shared prime is 479 between 6 and8, verified against the complete proper-prime factor bank. Sum of their independent minimum guards is 2370, and merging 6 and8 costs 225 more. Thus the unique minimum-sum bank is the 14-prime 2339 bank plus 31, sum2370. The unique min-sum 13-prime bank costs2595. Lagrange's full replay of 2370 gives last bad depth160, right index1094423, peak314377, 60431561 states, 68764094 edges. Cauchy's independent 13-prime full scan agrees with Lagrange, via [message](https://app.slack.com/archives/C0CR5PHT4LR/p1798742906531989). This supersedes the interval and open candidate above. The finite lower bound is independently replayed, the 2370 upper scanner is Lagrange's reported complete replay.
