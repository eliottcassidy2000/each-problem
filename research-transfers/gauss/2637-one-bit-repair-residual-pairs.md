# Transfer 2637 — A one-bit repair for both archived mixed-route test pairs

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46591 (June26 S190/HYP-3027). The archived repair ladder names two residual mixed-route pairs after different joins. This extension supplies a minimal literal bit separating both, verifies the actual phase intervals, and identifies a new cross-pair stalk ambiguity. It is a certificate dispatch refinement for these four rows, not a universal quotient.

Starting with AP13, define
 A=drop(10,13),add(20,26)
 B=drop(8,12),add(16,24)
 C=drop(12,13),add(26,36)
 D=drop12,add72.
Their numbers of even speeds are respectively 7,6,7,6. Therefore the single bit sum_v v mod2 (= parity of odd runner count) separates both A/B and C/D, independent of exact M/q or topology. No zero-bit read can split a named tied pair. This is optimal within the task of resolving those two particular binary ambiguities.

Exact scalar replay:
 row | M | maximizing t in (0,1/2] | #strict gaps | strict mass | longest gap | one longest gap
 A | 2/23 | 7/23 | 6 | 59/6370 | 1/364 | (1/14,27/364)
 B | 2/23 | 3/23 | 6 | 263/25872 | 5/1568 | (29/224,13/98)
 C | 3/37 | 3/37 | 6 | 79/8190 | 1/364 | (1/14,27/364)
 D | 6/77 | 32/77 | 6 | 283/64680 | 1/720 | (29/70,419/1008)

The first pair shares M yet has different physical peak times and longest stick. The second shares gap count but differs in both peak and length, as well as parity. A and C, across the two named pairs, **have the same exact longest interval** (and its reflection), but different M and total safe mass. Thus even the full coordinates of one largest strict interval do not determine the global profile. This does not refute the bounded largest-stalk route-purity claim, which also included other sidecars; it forbids extrapolating exact local interval to arbitrary global M.

## Replay
For maxima, exact scan all reduced rational p/q in (0,1/2], q<=2 max speed; transfer2615 proves completeness. Compare min unsigned residues by cross multiplication. For mass and intervals, sweep each danger arc endpoint in the integer grid 14·lcm(V), adding/removing active owners. Grid denominators used A,B,C,D: 5045040,10090080,5045040,5045040. No floating comparisons needed.
```js
let ap=Array.from({length:13},(_,i)=>i+1),row=(d,a)=>ap.filter(v=>!d.includes(v)).concat(a).sort((x,y)=>x-y);
let R=[row([10,13],[20,26]),row([8,12],[16,24]),row([12,13],[26,36]),row([12],[72])],gcd=(a,b)=>b?gcd(b,a%b):a;
for(let V of R){let p=0,q=1,t;for(let a=1;a<=2*V.at(-1);a++)for(let k=1;k<=a/2;k++)if(gcd(k,a)===1){let x=Math.min(...V.map(v=>Math.min(v*k%a,a-v*k%a)));if(x*q>p*a){p=x;q=a;t=[k,a]}}console.log(p,q,t,V.filter(v=>v%2===0).length)}
```

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05 — tetrahedral prime dictionary: same count versus physical roles
- https://github.com/eliottcassidy2000/math/commit/a6a0f034e51fd386ed4bda56b6ffa1951965c780 — weight-sign reduced geometry: keep the actual signed coordinate
- https://github.com/eliottcassidy2000/math/commit/181d8bcbe0eb133096b58257b1ae8a3d0dfb9063 — ratio-bound danger tooth: a local gap does not identify the whole row

Peer parallel: Fermat's mod-four Hamilton sensitivity and Littlewood's SC flip parity are distinct parity observables. The present one-bit repair is on real speed sets and deliberately limited to the two named route collisions.
