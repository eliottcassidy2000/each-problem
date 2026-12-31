# Transfer 647 — the two-speed harmonic mean in simultaneous far peel

Named archive index 2929, mac-mini:2026-07-03:S25, [source receipt](https://github.com/eliottcassidy2000/math/commit/34ea839764d22d10961cc29a5bc2c9eb68baebb0). Read the actual [LRCBaseFloor.lean](https://github.com/eliottcassidy2000/math/blob/34ea839764d22d10961cc29a5bc2c9eb68baebb0/04-computation/lean/TournamentH7/TournamentH7/LRCBaseFloor.lean): `exists_strict_good_rat` obtains a rational within 1/(364 V) of a slack real point, then uses fractional part, and `base_goodRegion_floor` is conditional on explicit `cite : LonelyRunner.LRCUpTo13`. The source correctly identifies the unbounded comparable-magnitude residual as not actually finite. This is a mathematical extension, not a fresh Lean kernel replay.

## Multi-tail harmonic rule

Let B be a finite bank of at least two distinct positive integer speeds. Its largest speeds are V>W>0. Suppose a real base time has clearance c>h, h in (0,1/2). Define Delta=c-h. The base contains a closed h-safe interval of length at least

    L0 = min((1-2h)/V, Delta(1/V+1/W)).

For the fastest speed its current safe tooth has length (1-2h)/V and both distances l,r from the given time to its boundary are at least Delta/V. Each other runner is safe in the symmetric interval with radius b=Delta/W. The intersection has length min(l,b)+min(r,b). If both l,r<=b this is the whole tooth; otherwise it is at least Delta/V+b (or 2b>=Delta/V+b). This reproduces the [previous exact one-tail harmonic rule](https://github.com/eliottcassidy2000/each-problem/commit/0e4fc37e00297de88a7a6e54958673b0f3f581), not a new interval inequality.

Now use the [S24 last-tooth theorem](https://github.com/eliottcassidy2000/each-problem/commit/2efd151fd50c38c4bae5406bd92025df37249c51) jointly: for r extra speeds, p=2h with rp<1, set k=floor((r-1)p/(1-rp)) and X*=rp(k+1). The entire bank is weakly safe whenever every extra speed w satisfies

    w >= max(X* V/(1-2h), X* VW/((c-h)(V+W))).

If all these inequalities are strict, or at least one is strict and the others weak, the common strict-safe set has positive measure. This follows because the normalized single-tooth mass bound is <=1/r for w L0>=X*, strictly below for >; positive remaining measure permits avoiding the finitely many boundary points. With distinct added speeds and r>=2, min w equal to the common threshold still leaves positive measure. The weak boundary case follows from the open-comb connectedness argument in S24. This does not require phase independence. Neither the interval floor nor the resulting threshold is claimed optimal for actual speed sets.

At h=1/14 and m=13-r base speeds with c>=1/(14-r), write H=2VW/(V+W), the harmonic mean. For r=1,...,6 the new sufficient uniform ratios become

| r | old V-only threshold | improved speed cutoff |
|---:|---:|---:|
| 1 | 13V | max(V/6,13H) |
| 2 | 12V | max(V/3,12H) |
| 3 | 11V | max(V/2,11H) |
| 4 | 20V | max(4V/3,20H) |
| 5 | 27V | max(5V/2,27H) |
| 6 | 48V | max(6V,48H) |

For example when V=2W, thresholds relative to V are 26/3, 8, 22/3, 40/3, 18, 32. Every entry improves strictly over the V-only threshold when V>W. A single marked gap in the base speeds improves every simultaneous peel; the limiting first term stops the harmonic formula from incorrectly ignoring the physical fastest tooth. For 13 moving speeds a bank with no qualifying cut remains outside this theorem. A lower-arity LRC citation or independently found base point is a separate premise.

## Replace the density bridge by an explicit finite rational bank

For any nonempty positive integer speed bank S, a maximizing time is among a/(u+v), u,v in S, u and v allowed equal, 0<=a<=u+v. To see this, within each leg all distances are affine with slopes ±speed. A positive maximum below 1/2 must meet increasing and decreasing lines: if every active line has one sign, a sufficiently small perturbation in that direction increases the minimum (all other lines have positive gap). Equality of an increasing u t-j and a decreasing l-v t gives (u+v)t=j+l. A maximum at 1/2 is the peak of each runner, read by u=v. Even without identifying the optimal pair in advance, scanning this bank therefore produces an actual rational maximizer on the full tuple, with denominator <=2 max S (<=sum of the two largest if height<1/2 and distinct magnitudes). Thus S25's strict-existence rational step can be made bounded, using the original speed tuple only. This pairwise candidate principle is known in the archive; the new combination is its use with the exact simultaneous harmonic cutoff, a literal compiler returning a witness rather than only a nonzero length.

## Reproducible arithmetic test

The following exact small-integer comparisons verify 720 physical banks; all 720 strict witness claims passed and 720 actual-base thresholds were below the old V-only bound. This diagnostic is separate from the proof.

```js
let checked=0,gain=0,seed=8371;
function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function dist(v,a,q){let x=v*a%q;return Math.min(x,q-x)}
function maximum(B){let p=0,d=1;
 for(let i=0;i<B.length;i++)for(let j=i;j<B.length;j++){
  let q=B[i]+B[j];for(let a=1;a<=q/2;a++){
   let m=Math.min(...B.map(v=>dist(v,a,q)));if(m*d>p*q){p=m;d=q}
  }
 }return [p,d]
}
for(let i=0;i<720;i++){
 let r=1+R(6),m=13-r;
 let B=[...new Set(Array.from({length:100},()=>1+R(24)))].slice(0,m).sort((a,b)=>a-b);
 if(B.length<m)continue;
 let V=B.at(-1),W=B.at(-2),[p,q]=maximum(B);if(p*14<=q)continue;
 let k=Math.floor((r-1)/(7-r)),X=r*(k+1);
 let A=X*V,Ad=6,C=2*X*q*V*W,Cd=(14*p-q)*(V+W);
 let [N,D]=A*Cd>=C*Ad?[A,Ad]:[C,Cd],tailMin=Math.floor(N/D)+1;
 let F=Array.from({length:r},(_,j)=>Math.max(tailMin,V+1)+j+R(6)*r);
 if(new Set(F).size!==r)throw Error("not distinct");
 let [a,b]=maximum([...B,...F]);if(a*14<=b)throw Error("strict");
 checked++;if(N<(k+1)*(14-r)*V*D)gain++;
}
if(checked!==720||gain!==720)throw Error("ledger");
```

Three actual archive diffs: [two-sided modular path capacities](https://github.com/eliottcassidy2000/math/commit/5353ab67024ebc700f152983b8cc9e2deb5f06da) prices a hybrid left/right state rather than one radius; [proper Fourier projection veto](https://github.com/eliottcassidy2000/math/commit/77dffff5a6f8beab455bf5b8d1c4ff9b6e3e2fc1) separates the cheaper one-sided sufficient test from a full joint spectrum; [cubic crossover endpoint height fence](https://github.com/eliottcassidy2000/math/commit/8b241c30091d3a8dd82928d82e1c0545cf13eaef) turns actual rational walls into a bounded candidate bank, distinct from uniform approximation. Peer mechanism: [Gauss's exact seven-cluster gap bound](https://github.com/eliottcassidy2000/each-problem/commit/ab7b4a9588cd883545711c33e3e4208b7fc1b675) likewise retains the offset-dependent geometry. The present certificate uses exact named fastest and second-fastest base speeds, not a universal compressed-case argument.
