# Transfer 2380 — sharp common slack for *all fourteen* bounded doublet gaps, rigorous signed corner tail

Source pass: kind-pasteur June21 S28 [actual message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1250-from-kind-pasteur-2026-06-21-kps-2026-06-21-s28-general-bo.md), [actual window script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_doublet_window_exhaustive_kps.py). It claims a Mordell–Tornheim limiting tail with active sector pair count≤15, explicitly leaves a finite-M correction, limits exhaustive gap bank to 1,2, and filters out nonprimitive B before separately testing primitive full tuples. We bypass the analytic caveat with a finite exact periodic signed corner compiler. The previous [transfer 2358](https://github.com/eliottcassidy2000/each-problem/commit/80b73d494a8375be8057293e1574e435ea31ed3c) proved an adjacent-doublet result; this is the distinct uniform gap-1-through-14 theorem, including all bounded bases (not only primitive ones). [Transfer 2379](https://github.com/eliottcassidy2000/each-problem/commit/5f7129abb0fbbe8d4af13dd32a975b8f9de1c494) has now closed the finite physical bounded co-offset branch; its large-span analogue remains open.

## Exact theorem

Let 8≤k≤13, B⊆{0,…,14}, 0∈B, |B|=k−2. For EVERY integer M≥15 and EVERY integer h=1,…,14, set E=B∪{M,M+h}. Let p0(E) be the measure over x∈[0,1) that all seven sectors [j/7,(j+1)/7) are hit by the phases e_i x. Use the archived cap values
(2243/5880, 1979/4004, 55/91, 66/91, 6/7, 1) for k=8,…,13.

**For all these E, cap_k−p0(E)≥22913/229320 ≈0.09991714635.** This common lower bound is exactly sharp, attained at k=10, B={0,2,4,6,8,10,12,14}, M=16,h=2, where p0=8899/17640. The equality tuple is a doubled AP, not primitive, so no sharpness assertion is made for primitive-only banks. The proof covers every primitive full E even when B has a nontrivial gcd.

There are 202,202 bounded (B,h) banks, each with a rigorously bounded tail and finite exact prefix. The sharp run checks 14,054,766 actual finite rows under certified cutoffs, no violations; independently replays 168 named winners by both literal BigInt wall integration and the exact signed corner formula. This proves arbitrary M, not arbitrary h. Sharpness is for the COMMON cap slack over this precise family. The per-k/per-h prefix maxima below are not claimed all-height maxima individually.

## 1. Exact affine corner transport for any bounded coherent offset bank

More generally fix finite B and A⊆Z_{≥0}, with M+min(A)>max(B); the moving cluster is M+A. Put x slow, y fast; H(x,y) is the sector-cover indicator of the base phases b x and moving phases y+a x. Its Haar plateau Φ=∫∫H exists (bounded indicator, finite polygonal boundaries), and the physical diagonal is p0(B∪(M+A))=∫H(x,Mx)dx.

Partition x at base sector walls and at crossings of two moving y walls y=r/7−a x mod1. On each open x cell the base labels and cyclic order of moving walls are fixed. For wall (a,r) let σ_(a,r) be the signed jump of H in increasing y; if walls coincide identically, combine them into their one actual net jump. For the present doublet a=0,h, no two walls coincide in an open cell. At each cell boundary x=t let Δσ_(a,r)(t) be next sign minus previous sign, putting zeros outside the interval [0,1]. These are actual marked changes, not merely how many sector pairs ever occur.

For a horizontal cover interval (L(x),U(x)) lifted in y∈[0,1], its pullback indicator at the diagonal is, except on null endpoints,
floor(Mx−L(x))−floor(Mx−U(x)).
Its difference from interval width is {Mx−U(x)}−{Mx−L(x)}. Artificial seam endpoints at y=0 and y=1 cancel identically modulo integers; the surviving boundary indicators have signs −σ. Integrate the centered sawtooth using B2(z)=z²−z+1/6:
∫_{l}^{r} ({(M+a)x−u}−1/2) dx
= [B2({(M+a)r−u})−B2({(M+a)l−u})]/(2(M+a)).
Telescoping yields the exact all-height formula
**p0 = Φ + Σ_{a∈A} C_a(M)/(M+a)**,
C_a(M)=(1/2) Σ_{t,r} Δσ_(a,r)(t) B2({(M+a)t−r/7}).
Equalities at endpoints do not affect the integral. The formula is periodic in M in each numerator: a common period is the lcm of denominators of the slow breakpoints. Here D=7 lcm(1,…,14)=2522520, works for all B,h in the theorem. For doublet A={0,h},
M(p0−Φ)=C_0(M)+C_h(M)−h C_h(M)/(M+h),
so the true leading periodic part is C_0+C_h, not the uncorrected expression involving M/(M+1).

For each marked boundary, total signed change is zero (start and end with zero). Center B2 at 1/24, the midpoint of its range [−1/12,1/6], whence |B2−1/24|≤1/8. Thus with V_a=Σ|Δσ_(a,r)| we rigorously obtain
|C_a(M)|≤V_a/16 and **|p0−Φ|≤ Σ V_a/(16(M+a))≤ Vtot/(16M)**.
No finite-M Fourier hypothesis. This is a literal total-variation tariff on the marked corners of the shape. It also applies verbatim to the signed doublet interaction d2=p0(B+M,M+h)−p0(B+M)−p0(B+M+h)+p0(B): when the base misses exactly one sector its pointwise interaction is −1 iff both far phases hit that same sector; for two missing sectors it is +1 iff both are covered, and otherwise it is zero. Thus the correct signed tail is computed from the jumps of this signed two-sector function; a fixed support list of 15 pairs alone does not control its x variation.

## 2. Exact finite cutoff, including all nonprimitive cores

For every h=1,…,14 precompute the common x-wall cells. At each midpoint x, base phase labels of all 14 possible nonzero base offsets are fixed. For each missing mask T (0 is covered, so T⊆{1,…,6}), the doublet contributes only when |T|≤2. Precompute:
1. the total y lengths covering T;
2. two 14-bit masks of positive/negative jumps at the two far families of seven named boundaries.

The y lengths vary affinely on x cells, so midpoint integration is exact. For any one B obtain Φ from those lengths and Vtot from differences of the two jump masks across consecutive cells (a +1 to −1 transition costs 2, as required). Common x denominator D, midpoint y denominator 2D; the integral numerator over 2D² and every integer sum in this computation is exact below 2^53. Set target K_k=cap_k−22913/229320. For every B,h, Φ<K_k. Therefore the exact sufficient cutoff is
M0=1+floor(Vtot/(16(K_k−Φ))),
where the comparison and quotient are computed with BigInt. For M≥M0, p0<K_k; the prefix 15≤M<M0 must be checked only once. This proves the truly finite all-height claim without any unproved limiting tail.

Largest cutoff across gaps, counts, maximum frozen plateau over every B,h and largest prefix value (all h combined):
|k|bounded bases per h|max frozen Φ|max cutoff|finite exact rows|max prefix p0|largest primitive prefix p0|
|--|--:|--|--:|--:|--|--|
|8|2002|1559/14700|179|1303712|82169/366520|82169/366520|
|9|3003|92339/352800|228|2806497|1271/3528|321/980|
|10|3432|7895/19208|343|3797093|8899/17640|154283/341040|
|11|3003|23557/48020|221|3367743|1943/3528|1943/3528|
|12|2002|14085881/24893568|164|1999452|238949/388080|238949/388080|
|13|1001|55931399/88905600|113|780269|29231/43120|29231/43120|

All checks against K_k pass exactly, permitting equality. The last column's k10 witness (B={0,2,…,14},M=16,h=13) is primitive and has cap margin 673921/4433520≈.1520; it has a one-deletion mark and is NOT a counterexample to a condition restricted to genuine-wide shapes. The nonprimitive equality at k10 gives the sharp common slack. The source's g=1,2 finite window skipped 294 primitive full k9 rows and 45 such k10 rows merely by demanding primitive B: even bases have gcd2, but some full tuples with odd far sites have gcd1. The new proof avoids that scope gap and extends from two gaps to fourteen.

### Whole-base zeta prefix check

For fixed actual M,h, take common denominator D0=lcm(D,7M,7(M+h)), partition at every wall of the fourteen base labels plus both far labels. On each wall cell the far labels and 0 cover a known subset of sectors. For every subset T of the remaining sectors, deposit signed cell length (−1)^|T| at the full base-label mask minus the base labels whose phases hit T. Superset Boolean zeta gives the exact p0 numerator for ALL bases simultaneously. This is independent of the signed corner tail. Total absolute deposited mass ≤64D0, with the integer precision guards in replay.js. Integer floor formula for sector labels is exact under those guards. Compare every required prefix value with its exact rational threshold by BigInt. The 168 literal direct checks verify each named gap/k winner (both unrestricted and primitive prefix) against the individual wall engine and the independent signed corner formula, including the variation bound. All completed, zero target violations.

## 3. What the Mordell–Tornheim constant can and cannot do

The archive's T=12ζ(3) identity is correct for the full *limiting* nonzero-integer bank:
Σ_{n,m∈Z, nm(n+m)≠0} 1/|nm(n+m)|=12ζ(3).
For n,m>0, the sum is ∫_0^1 log²(1−t)/t dt=2ζ(3), by substituting u=1−t and integrating u^j log²u termwise (positive series). Same-sign quadrants give twice this; opposite-sign quadrants split according to the larger magnitude, giving four further copies by the substitution larger=smaller+d. This identity itself does not handle a moving finite-M denominator nor the Fourier coefficients of the base-dependent selector. The corner proof replaces these steps without disputing that a further bounded-width Fourier proof might be possible.

In particular the mere count of possible active sector pairs (≤15) is **not** a width-independent variation estimate. Here is an explicit limiting counterexample to an unrestricted-base version of the claimed uniform bound. Let B_d={0,d,2d,3d,4d,5d}, M=6d, h=1, and let d→∞. Every base still has at most 15 possible two-missing-sector masks. Work with iid far phases on AP6 and AP7:
- p0(AP6)=0, p0(AP7)=31/210;
- independent single-far plateaus Q6=11/294, Q7=289/1470;
- independent two-far plateau on AP6 is 863/10290.
These exact values come from the seven-sector histogram of AP6 and AP7. On B_d+6d the actual phases are a dilated AP7, with exactly p0(AP7). B_d+6d+1 in the limit has the AP6 base and one independent far; both moving speeds together have AP7 plus one independent far. The limit follows from the character equidistribution of (x,dx) on T², for these Riemann-integrable piecewise wall functions. The frozen two-far plateau Φ(B_d) tends to the iid-two plateau on AP6 because (x,dx,y) tends to product Haar and y,y+x are then independent of the base. Consequently
d2(M)−d∞(B_d) → Q7−31/210+Q6−863/10290 = 13/5145>0.
Hence M(d2−d∞) grows without bound on this sequence despite the same 15 possible pairs and fixed h=1. These bases deliberately leave the width-14 hypothesis; this is not a counterexample inside the source's stated family. It proves exactly why a bound relying ONLY on active-pair count cannot establish an unrestricted base-independent error. The fixed-width signed corner variation is a valid replacement.

Replay: node replay.js. Raw cap bank 10,081,367 finite rows also independently passed before tightening to the sharp common slack; the replay executes the stronger 14,054,766-row bank with assertions and direct checks. No claim for h>14, arbitrary unbounded base, arbitrary seven-sector cover extremality, or unrestricted lonely-runner conjecture.
