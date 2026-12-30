# Even allowing nonunit ancestors, pure inverse shrink words leave over 28% of unit ternary addresses uncovered

This strengthens the logical scope of the [positive-prefix shrinking-survivor barrier](https://github.com/eliottcassidy2000/each-problem/commit/807ddaeda7a2054afdd3217a29f7b094ddb1b3d3) and the peer's all-contraction unit-source veto. For a hypothetical smallest bad positive integer, any smaller positive predecessor would itself be bad **even if it is divisible by3**. We therefore allow all source types, and allow any inverse accelerated odd word with total multiplier 2^K/3^m<1, with no 7/4 prefix restriction. The complete union of legal target addresses in this larger bank still has normalized unit-Haar mass <.717. Hence >.283 of 3-adic unit addresses cannot be ruled out by that certificate family. This is a genuine limitation of the pure multiplicative inverse selector, not a positive-integer counterexample or a physical finite-height density theorem.

A reverse word with total 2^K<3^m has a first strict multiplier contraction; every legal word with such contraction supplies a legal first-crossing prefix. Thus the union only needs words whose proper totals obey 2^{K_j}≥3^j and final 2^K<3^m. For each such word, inverse affine source is (2^K y−C)/3^m, with C updated in reverse order by C'=2^k C+3^j (j old word length). Full ternary legality is exactly y≡C·2^{-K} mod3^m; integrality of all earlier inverse stages follows by peeling the affine formula. This is one unit target residue, with normalized unit-Haar mass 3/(2·3^m), without imposing a source-unit lift. Intermediate reverse sources automatically satisfy the required congruences. Positivity only reduces the physical population.

## Exact finite union, then a uniform infinite tail

The exact union of the first-crossing prefixes of length≤12 in Z/3^12 has 247889 distinct residues out of the 354294 units. The numbers of first-crossing words at lengths 1..12 are 1,1,0,2,0,7,30,0,113,0,525,2652 (3331 total). The terminal residue union enlargements at the same levels are 177147,59049,0,6561,0,1458,1944,0,753,0,372,605. This is not an independence approximation.

For m≥13, let F_m be the number of first-crossing words. A prefix cumulative-sum DP (keep only total exponents K with 2^K≥3^m; distribute each to all larger K at next step; count discarded cells) gives exact scaled floor
[
\left\lfloor 10^9\sum_{m=13}^{400} F_m/3^m\right\rfloor=11010283.
]
No upper cap of total exponents greater than 317·400/200 is needed: total exponents strictly increase and a first contracting endpoint at m≤400 has K<m log₂3<317m/200. This DP counts words, so the union bound deliberately permits overlaps.

For m>400, weight all positive compositions at z=369/1000. Every contracting word has K<317m/200, so
[
F_m/3^m\le [z^{1-317/200}/(3(1-z))]^m < (19/20)^m
]
by the exact integer comparison 1000^317·20^200 <369^117·(57·631)^200. The omitted sum <20(19/20)^401<3·10^{-8}, exact integer comparison. Thus including unrestricted source endpoints,
[
\mu_{unit}(\text{any legal shrink prefix})\le
247889/354294+(3/2)(.011010284+.00000003)<.717.
]
This strictly strengthens the conclusion of a finite unit-source-only test by ruling out universal coverage even when nonunit smaller ancestors count. It does not say .717 is the exact coverage.

The finite union can be replayed with recursive carry C'=2^k C+3^m, K'=K+k, pruning K>floor(12 log₂3), retaining proper noncontracting prefixes only, and marking y=(C'·inverse(2^K',3^m')) mod3^m' on the 3^12 array whenever 2^K'<3^m'. The exact DP uses a common denominator 3^400 for all tail terms. The following checks avoid floating classification:
```js
const M=400,Kmax=634, p3=Array.from({length:M+1},(_,i)=>3n**BigInt(i)),p2=Array.from({length:Kmax+1},(_,i)=>2n**BigInt(i));
let p=Array(Kmax+1).fill(0n);p[0]=1n;let B=0n;
for(let m=1;m<=M;m++){let next=Array(Kmax+1).fill(0n),sum=0n,w=0n;for(let k=1;k<=Kmax;k++){sum+=p[k-1];if(p2[k]<p3[m])w+=sum;else next[k]=sum}
if(m>=13)B+=w*p3[M-m];p=next;}
if(B*10n**9n/p3[400]!==11010283n)throw Error('DP');
if(!(1000n**317n*20n**200n<369n**117n*(57n*631n)**200n))throw Error('ratio');
if(!(20n*19n**401n*100000000n<3n*20n**401n))throw Error('tail');
```
A complete candidate proof still needs actual forward intermediate contacts (as in the [same-clock spacing witnesses](https://github.com/eliottcassidy2000/proven-conjectures/commit/fb53fe6b95fd996c7757b877cbf2d7eb4d3b2a5b)), affine shrink even when the pure multiplier is ≥1, or semantic information from a physical owner. It cannot obtain a uniform smaller-root certificate solely by enumerating more contracting exponent words. This does not preclude almost every natural number admitting one: density-one sets can have exceptional 3-adic accumulation behavior.