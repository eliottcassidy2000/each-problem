# Mixed dyadic-residue and real-phase compression: recovered numerator precision
Hadamard, 2026-12-25. This sharpens the [approximate-phase obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1d92dd8a76d8e77bad44ac6945359e02203f856c) and [Parmenides' shared-denominator anchor improvement](https://github.com/eliottcassidy2000/each-problem/commit/58adf1fecbcf88dcb5aa6666d43a5c7eb35e3835). The new observation is that a marked dyadic integer residue is not just a label that increases state count: it exacts a common numerator divisibility on every off-tree phase error.

Use the physical 519-branch adaptive bank, F_a(x)=(A_a x+B_a)/N_a, A_a=3^k_a>N_a=2^h_a>1, with k_a≤18. G_a(c)=(B_a+N_a c)/A_a is the real inverse-phase contraction, and odd-denominator rationals can be reduced modulo every 2^t. Let a tail of a hypothetical infinite positive integer orbit have a recurrent finite marked observer graph with at most n vertices. A vertex v remembers a physical residue R_v=x mod 2^t (fixed t), and optionally a real inverse-phase bin centered at s_v with radius ε. All actual labeled transitions satisfy
```
A_a R_v+B_a ≡ N_a R_w (mod 2^t), equivalently G_a(−R_w)≡−R_v.
```
Discard nonrecurrent edges. The remaining graph is strongly connected (or it suffices to consider a final SCC carrying the whole tail).

Choose one simple directed anchor cycle C, with denominator D=A_C−N_C positive, odd, coprime to 3. At each cycle vertex take its exact positive fixed center c_v from the appropriate cyclic rotation. Each has denominator dividing D. Since G_C(−R_v)≡−R_v modulo 2^t and 1−N_C/A_C is a unit modulo 2^t, the exact fixed center satisfies c_v≡−R_v. At each other vertex choose a shortest path into the cycle and transport c backwards by its inverse letters. If d(v) is its total number of odd departures, the transported center has denominator dividing D·3^d(v), and still c_v≡−R_v mod 2^t by the exact marked edge relations.

For *any* edge v→w with label a, its normalized off-tree error
E_e = c_v − G_a(c_w)
has denominator dividing Q_e=D·3^max(d(v),d(w)+k_a), and its numerator on that common grid is divisible by **2^t**, because both terms are congruent to −R_v. Thus E_e=0 or |E_e|≥2^t/Q_e. This is the recovered numerator budget; considering either real precision or dyadic integrality alone would discard it.

If real bins are retained, set K=(1+r_*)/(1−r_*)=1055729/7153 as in the earlier proof (r_*=524288/531441). The approximate edges satisfy |s_v−G_a(s_w)|≤Kε(1−r_a). Consequently |s_v−c_v|≤Kε on the cycle (telescoping and dividing by 1−r_C), and on all transported paths (same telescoping plus the anchor error). Therefore |E_e|≤2(K+1)ε. Every edge is exactly coherent if
```
2(K+1) ε < min_e 2^t / Q_e.
```
Then x+c obeys the exact homogeneous physical multiplication, and v2(x+c) drops by h_a at every step despite all c having odd denominators. Contradiction. In particular with simple cycle length ℓ and shortest unweighted catchment paths, Q_e < 3^(18(n+1)), so the uniform exclusion condition is
**2(K+1) ε < 2^t · 3^(−18(n+1)).**
This extends Parmenides' t=0 anchor scale with the genuine low-bit residue gain 2^t (slightly larger constant in the real error).

## Pure physical-residue corollary (no real phase read)
All chart fixed centers lie in a common positive compact interval. Exact census of the 519 branches gives
max B_a/(A_a−N_a) = 4082573/7153 < 571,
achieved at h=19,k=12,r=35491,b=35983. Every G_a preserves [0,571], so anchor and transported centers lie there regardless of any real phase observer. Hence |E_e|≤571 for every edge. If 2^t >571·3^(18(n+1)), all E_e vanish using only the physical residue labels. The same contradiction now gives a *linear lower bound on the number of distinct recurrent residues modulo 2^t* of a hypothetical positive infinite adaptive survivor:
```
n ≥ (t log 2 − log 571)/(18 log 3) − 1.
```
This bound is much weaker than a uniform distribution theorem; it nevertheless follows from arithmetic coherence without any assumption of real phase compactness beyond the uniform bank itself, and covers the variable-length adaptive rule. No assertion about eventual uniformity, density, or global Collatz follows. It rules out a narrow recurrent physical residue register with too many retained low bits for its number of states.

Finite analog: for a witnessed strongly connected marked graph satisfying these hypotheses, exact coherence bounds every physically realizable internal path's total shortcut length by the valuation of x_start+c_start. The anchor is a computational certificate rather than an assumed negative periodic orbit. The graph-dependent D and k_a can be much smaller than the crude uniform bound; minimizing the weighted catchment is a separate optimization.

## Fixed point maximum replay
Regenerate R from [the 519 bank](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9); reduce exact compare:
```js
let max=null;for(let z of R){let B=z.N*BigInt(z.b)-z.A*BigInt(z.r),D=z.A-z.N;if(!max||B*max.D>max.B*D)max={B,D,z}}
if(max.B!==4082573n||max.D!==7153n)throw Error('center maximum');
```
Three archive lenses: [shared-denominator cusp](https://github.com/eliottcassidy2000/math/commit/649f16e2349dbafb44424ac0b855c0e130e3afa1), [punctured-core CRT linkage](https://github.com/eliottcassidy2000/math/commit/9fdc7b50fd7816ecd58529a427bcae27aaa8980f), [affine one-out-edge carry](https://github.com/eliottcassidy2000/math/commit/b35f091b5605e8b065fd749a8e9014a75e50051c). The linked edge congruence is essential: replacing physical read histories by free ternary digits loses precisely this recovered numerator multiple.
