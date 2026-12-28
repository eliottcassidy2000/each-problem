# Transfer 2628 — Exact named blocker-deck asymptotics for one far tail

Source https://github.com/eliottcassidy2000/math/commit/e0231951079d85e3283f890323b2ae92b8fa20ba (S186/HYP-3022). Extend the previous linear total decoy law into the literal distribution of every blocker deck; this is stronger than an anonymous count or normal-fan overlap tag.

For fixed core C of r distinct integer speeds and threshold h, let
 μ_J = measure of {t: ||ct||<h precisely for c∈J}
for each subset J⊆C. These finite phase atoms may be computed by endpoint sweep. For w>max C, let N_J(w) count distinct pair-good decoy times in (0,1/2] whose full blocker deck is exactly the nonempty set J (so the new tail is not blocked). Then
 N_J(w)=(r−|J|) w μ_J+O_(C,h)(1).
Decoys whose deck includes the new tail are O_(C,h)(1).

Proof: for a source pair (a,w), t on either grid w+a or w−a has equal pair distances. If its pair is good, neither a nor w can be a blocker, so a∈C\J. Conversely for each a outside J, every point in the specified phase atom on either grid has exactly the deck J and is a pair-good decoy. The count within this reflection-invariant finite union of intervals on the half circle is (w±a)μ_J/2+O_C(1), including exact boundary conventions in the error. Adding both lanes gives w μ_J; adding a outside J gives the formula. The intersection of distinct grids is bounded by their denominator difference, so double counts cost O_C(1). Old-old source pairs have a bounded total bank. A tail-blocked decoy cannot be sourced by a tail pair, so belongs to that bounded bank. For J=C the formula has slope zero, as no core contact can then certify a good tail pair. Summing the coefficients over all nonempty J reproduces r(1−2h−μ_empty), because Σ (r−|J|) μ_J is the integrated number of good core runners.

## AP12 singleton deck
At h=1/14, C=1..12, a sweep on denominator 388080 gives these exact singleton masses in numerator units (in speed order):
 27720,13860,18480,12600,17388,6720,36214,21270,26450,13192,27906,8628.
Thus the largest singleton slope is at blocker 7 (11·36214/388080), while blocker 6 is much rarer (11·6720/388080). The deck-size total masses at k=0..12 are
 13234,230428,95138,19250,13398,2772,5940,990,770,616,504,420,4620.
This gives a physical source-frequency explanation for the singleton-blocker labels in the archive, without fitting the 48,037 bounded decoy counts.

Replay (integer intervals; endpoints have measure zero):
```js
let L=388080,r=12,ev=new Map(),add=(x,v)=>ev.set(x,(ev.get(x)||0)^(1<<(v-1)));
for(let v=1;v<=r;v++)for(let k=0;k<v;k++){let t=k*L/v,d=L/(14*v),lo=t-d,hi=t+d;if(lo<0){add(0,v);add(hi,v);add(lo+L,v);add(L,v)}else{add(lo,v);add(hi,v)}}
let prev=0,mask=0,M=new Map();
for(let x of [...ev.keys()].sort((a,b)=>a-b)){M.set(mask,(M.get(mask)||0)+x-prev);mask^=ev.get(x);prev=x}
console.log(Array.from({length:r},(_,i)=>M.get(1<<i)||0));
```

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a — two-tier CRT sieve: source generation directly on residual loci
- https://github.com/eliottcassidy2000/math/commit/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052 — Pascal-Fibonacci resonance: a complete profile differs from total count
- https://github.com/eliottcassidy2000/math/commit/55a4a2a3612c26971d28bead7545d0fa4d7e218e — interlocking moment ladders: actual higher-order support

Peer parallel: Parmenides' equal-cardinality collision bound for the periodic four-clock prices the literal signed coefficients. Here each named deck has its own nonnegative asymptotic mass, and the cut count weights it by the surviving sources. This remains a far-tail workload result, not an unrestricted LRC conclusion.
