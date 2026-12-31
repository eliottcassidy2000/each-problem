# S12 transfer: sharp 42-denominator bad bank and the exact reversed-cut guard

Transfer 545/5399; logical source 2827 kind-pasteur:2026-07-02:S12, pinned [7bd052cd7de73427c69af4b84701526f55566a02](https://github.com/eliottcassidy2000/math/commit/7bd052cd7de73427c69af4b84701526f55566a02). The actual [LRCRatWitness.lean](https://github.com/eliottcassidy2000/math/blob/7bd052cd7de73427c69af4b84701526f55566a02/04-computation/lean/TournamentH7/TournamentH7/LRCRatWitness.lean) and [LRCRegionDiff.lean](https://github.com/eliottcassidy2000/math/blob/7bd052cd7de73427c69af4b84701526f55566a02/04-computation/lean/TournamentH7/TournamentH7/LRCRegionDiff.lean) were inspected. Their rational gate and semantic half-open difference are valid in their stated scope. One cannot infer that a small rational search bank is complete or that positivity is the only endpoint witness. The following exact certificates sharpen both issues.

## A. All primitive rational denominators through 42 can fail with only 11 active speeds

Extend [S9's sharp denominator-28 family](https://github.com/eliottcassidy2000/each-problem/commit/a198fcd5993e7e87a80dc89eb67dbb125fc42676). At clearance h=1/14, exact failure at a reduced rational a/q is 14 min(r,q−r)<q for r=av mod q. Demand that no speed be divisible by any q=15,...,42, yet every reduced time through 42 fails. This is achieved with eleven positive distinct speeds and the ordinary low covering condition q=2,...,14. Eleven is optimal: for q=23 only the two residues +1 and −1 are available to a nonmultiple speed, so each speed blocks exactly one of the eleven numerator sign classes.

For primes p=29,31,37,41 the only available failing residues for a nonzero speed are ±1,±2. A speed v covers the two projective numerator classes [v^(-1)] and [2v^(-1)], so the exact minimum is the edge-cover number of the disjoint cycles of multiplication by 2 on F_p^×/{±1}. If the order on that quotient is l, each cycle needs ceil(l/2) edges; taking alternate edges (one last wrapping edge in odd cycles) attains this. The four exact profiles:
| p | cycle lengths | minimum |
|---:|---|---:|
|29|14|7|
|31|5,5,5|9|
|37|18|9|
|41|10,10|10|

These constraints are independent CRT slots. All other tested denominators divide M0=160626866400 with pairwise coprime factors 32,27,25,7,11,13,17,19,23. The following eleven rows in those factors form a simultaneous certificate; direct exact residue replay (not the search) verifies every low condition, no high multiple, and saturation of all primitive classes for q dividing M0:
```
18 14 20 2 2 5 1 10 5
13 18 18 1 5 5 4 5 21
11 17 23 2 1 1 6 12 1
29 16 24 2 8 7 12 11 3
27 1 4 4 4 0 13 4 16
23 2 22 1 0 10 7 17 17
1 22 16 1 0 11 15 6 8
30 7 11 0 5 6 14 13 14
4 24 8 3 7 8 6 3 11
8 19 12 5 5 9 9 18 4
7 4 6 3 2 4 16 1 10
```
Extend by the four primes, using these lists (repeat any entries to fill the eleven slots):
29: 1,22,9,5,6,13,25
31: 1,8,29,21,13,20,25,17,12
37: 1,28,7,26,25,34,27,16,33
41: 1,31,18,16,37,14,24,6,19,15.
The full CRT modulus is 219060189739591200. Explicit eleven physical speeds plus two extra speeds (the first speed +M and +2M) normalize to a 13-runner candidate of gcd one:
```
176971398018613970
50319020357350893
104820616635942923
34025330919729949
196958538886176379
175082415500694647
52326505620762241
139677763055760286
190119424158699108
34004094466356712
35755658764093831
396031587758205170
615091777497796370
```
All 541 reduced rational times with 2<=q<=42 fail the closed 1/14 gate; every q<=14 has a divisible speed, none q=15..42 has one. The first witness in ascending denominator order is q=43 with a=15 or 28, exact clearance 6/43. (The search merely discovered the eleven CRT rows; their direct verification is the proof.) Thus the new sharp 11-speed obstruction spans the entire 42 bank even when trivial high-divisibility obstructions are forbidden. It is not an LRC counterexample.

Replay:
```js
const v=[176971398018613970n,50319020357350893n,104820616635942923n,34025330919729949n,196958538886176379n,175082415500694647n,52326505620762241n,139677763055760286n,190119424158699108n,34004094466356712n,35755658764093831n,396031587758205170n,615091777497796370n];
const gcd=(a,b)=>b?gcd(b,a%b):a;
if(v.reduce(gcd)!==1n||new Set(v).size!==13)throw Error("normalization");
let checks=0;
for(let q=2n;q<=42n;q++){
 if(q<=14n&&!v.some(x=>x%q===0n))throw Error("low");
 if(q>=15n&&v.some(x=>x%q===0n))throw Error("multiple");
 for(let a=1n;a<q;a++)if(gcd(a,q)===1n){
   if(!v.some(x=>{let r=x*a%q;return 14n*(r<q-r?r:q-r)<q}))throw Error("unblocked");
   checks++;
 }
}
if(checks!==541)throw Error("count");
let m=v.reduce((s,x)=>{let r=x*15n%43n,d=r<43n-r?r:43n-r;return d<s?d:s},43n);
if(m!==6n)throw Error("43 witness");
```

## B. Exact multiplicity correction for raw reversed cuts

The archived cut(p,q) outputs two half-open pieces, whether or not q=(a,b) is live. For every point x in p this contributes the factor
- zero if a<=x<b (a live subtrahend),
- two if b<=x<a (a reversed subtrahend),
- one elsewhere.
If a=b the two pieces partition p without overlap. This follows by comparing x with the two boundaries, exactly in the source's definitions. For any source raw list L and subsequent arbitrary subtrahends Q, the final pointwise multiplicity is exactly
  m_diff(L,Q)(x)=m_L(x) 1[x outside every live q] 2^{#{reversed q whose reverse interval contains x}}.
Prove by induction since the cut factors depend on x and q only, not on which interval of the previous list covers x. Thus two apparently harmless reversed intervals can quadruple positive length even though the membership theorem stays true; order of all cuts is immaterial to this pointwise formula. The guard is to skip q whenever q.1>=q.2 (or normalize live subtrahends first; do not swap reversed endpoints because this would change semantics). This gives a multiplicity-preserving raw subtraction, not just a semantic one. Verified 62,500 exact slab checks for two successive cuts on all ordered pairs of endpoints 0,...,4 and one starting interval.

Three archival roots:
- [THM-668 pair-sum ruler witness structure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-668-pair-sum-ruler-witness-structure.md) says true optimum lives on a named pair-sum clock, not a bounded denominator bank.
- [THM-2402 orbit disintegration](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2402-orbit-disintegration-equality-and-signed-endpoint-pairing.md) distinguishes exact sheet multiplicity from support, as do both the projective doubling orbit and reversed-cut multiplicity.
- [Heptagon SC and seventh-root rails](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc_heptagon_aut_sc_opus_20260701.out) mark sign/rotation classes; here the 42-denominator bound is arithmetic, not inferred from the number of ordered heptagon arcs.
Cauchy's [literal two-deletion Farey interaction law](https://github.com/eliottcassidy2000/each-problem/commit/2b26c4ce7b84977916993378cf345e11195ecae5) likewise separates physical multiplicity from independent-hole charges.

Remaining proof obligations: true pair-sum witness coverage and all integer-family exhaustiveness, or a quantitatively useful general high-denominator cover theorem. Finite rational witness gates do not settle unrestricted LRC(14).
