# Transfer 2377 — genuine affine Haar symmetry, finite residue obstruction and sharp named triple law

Source: kind-pasteur June 21 S25 [actual reservation commit](https://github.com/eliottcassidy2000/math/commit/e65059981cb8f0c9186dba04be6e48ead84259ed), [linearity obstruction script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/cjj_linearity_obstruction_kpswf6.py), [affine LP script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/affine_symmetric_lp_kpswf6.py), and actual [THM-531](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-531-lrc-mu17-union-closure-and-ap-orbit-invariance.md), [THM-534](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-534-lrc-sector-moment-lp-dual-certificate.md). We read the primary [Coregliano–Jeronimo–Jones exact completeness paper](https://arxiv.org/html/2211.01248) (Theorems 1.2–1.3, 3.5, Propositions 5.1–5.3) and [original hierarchy](https://arxiv.org/abs/2112.09221). The source proposition is a reservation, not a proved hierarchy bridge. The actual results below provide a corrected bridge at the Haar level and a sharp triple extremum.

## 1. What the source does and does not establish

CJJ optimize codes that really are vector subspaces. Their exact completeness is at level n, not merely the earlier approximate O(n²) result; the partial Krawtchouk polytope is integral there but the ordinary pseudoprobability polytope can remain nonintegral (for optimum code dimension ≥2). Completeness does not follow from an optimizer's being some arbitrary affine orbit; it does not imply level-one tightness. The archive's regression is neither a proof of moment determinacy nor an LP solution. Its second script enumerates candidate shapes and pair signatures; it does not formulate or solve the three purported lifted LPs.

There is also a precise algebraic distinction on the tournament side: QR∪{0} is not an additive subspace of F_p for odd prime p>3, since the only subspaces of F_p over itself are {0},F_p. A genuine QR cyclic code over a suitable field is a different object from the connection set of a Paley tournament. In the particular characteristic-p ring cited in the script there is an even stronger issue: F_p[X]/(X^p−1)=F_p[X]/((X−1)^p) is local. Every ideal is ((X−1)^j), 0≤j≤p, by lifting ideals to the principal ideal domain F_p[X]; only 0 and 1 are idempotents (one of e,1−e must be a unit). Thus one cannot use a nontrivial QR idempotent in this ring. This says nothing against QR codes in other characteristics, nor proves a tournament Hamilton extremizer.

For arbitrary finite universe U, a precise moment hierarchy is possible without any linear-code assumption: m(A)=Pr(A⊆E), with all subsets A⊆U. Möbius inversion w(B)=Σ_{A⊇B}(−1)^{|A\B|}m(A) and w(B)≥0, Σ_B w(B)=1, w(B)=0 outside allowed shapes give exactly the probability simplex on feasible E. This follows by ordinary Boolean inversion, not the CJJ theorem. Averaging over a finite symmetry group preserves an objective ONLY when it is invariant (or explicitly averaged). The full-level construction is finite and says nothing about bounded level or infinite shape families.

## 2. Physical translation symmetry versus anchored sectors

Let N_E(x) be the number of empty of the seven sectors for phases {e x}, with 0∈E. Let p0 be P(N=0) and L=E g_k(N), using the integer polynomials from THM-534:
g8(t)=(t−1)(t−2)(t−4)(t−5)/40;
g9,10(t)=−(t−2)(t−3)(t−6)/36;
g11,12,13(t)=(t−3)(t−4)/12.
All are in [0,1] on t=0,…,6 and dominate 1[t=0].
The exact maxgap statistic μ=Pr(maxgap>1/7) is translation and integer dilation invariant, but anchored p0 and L are not translation invariant even when both shapes contain zero. At k=8, compare A={0,…,7} and A−1={−1,0,…,6}. Both μ=691/735, but p0=481/1470 versus 113/420, L=2633/7350 versus 99/350. Both phase calculations valid; A−1 is not a nonnegative minimum-anchored co-offset, so this is a guardrail on the claimed symmetry, not a counterexample to the normalized nonnegative family's extremality.

The **affine-invariant repair** is to use independent Haar x,y on T² and phases {e x+y}. Define Nbar as the number of empty sectors, pbar0=Pr(Nbar=0), Lbar=E g_k(Nbar). Integer translation e→e+b is absorbed by y→y+b x, and integer nonzero dilation by x→d x (Haar preserving). In particular this is the genuinely invariant physical object, not a reduction modulo 7. If maxgap≤1/7, every rotation of the sector partition is covered except possibly boundary choices of zero measure. Therefore
1−μ(E) ≤ pbar0(E) ≤ Lbar(E).
This is an unconditional bound, with no identification of pbar0 with anchored p0. If Lbar is below the outer good-period mass m_k from THM-531 the union-bound route closes for that E. It is enough to bound Lbar, not necessary to establish its exact optimizer.

## 3. Full finite residue profiles do not determine the physical observables

For E⊆{0,…,13}, 0∈E, k=7+r between 8 and 13, exactly r mod-7 collisions is equivalent to all seven residues being occupied: each residue occurs at most twice, so collisions=k−number occupied. The full-residue count is
2^(6−r) [2 binom(6,r−1)+binom(6,r)].
The two terms distinguish whether residue zero is doubled or single. This proves the archive's pair-signature counts, but its *whole affine orbit* claim is false at k=10,11. AGL(1,F_7) is sharply 2-transitive; on triples it has two orbits, 21 arithmetic triples and 14 non-arithmetic triples. Normalize an ordered triple to (0,1,λ); permuting its points induces λ↦1−λ,1/λ. On F_7\{0,1}, the orbit of 2 is {2,4,6}, the orbit of 3 is {3,5}. Each kind has 21 or 14 unordered triples respectively by counting ordered normalizations. Complement gives the four-set orbits. More generally over F_p, p>3, Burnside on the permutations of the three labels gives (p+1+2r_p)/6 orbits, where r_p=#{λ:λ²−λ+1=0}; the three involutions each have one fixed point, and the two three-cycles each have r_p. At p=7 this gives 2.

Exact bounded census (the AP orbit here is the orbit of the entire residue **multiplicity vector**, not merely its pair read):
|k|shapes|full-residue|AP affine orbit|identical AP residue profile|L range on identical profile|
|--|--:|--:|--:|--:|--|
|8|1716|256|256|64|839227/5045040 … 2633/7350|
|9|1287|432|432|32|94112/315315 … 26083/52920|
|10|715|400|240|16|288875/756756 … 45253/79380|
|11|286|220|132|8|4397773/7567560 … 12049/17640|
|12|78|72|72|4|36147/56056 … 118781/166320|
|13|13|13|13|2|5341307/7567560 … 871879/1164240|

All rows have genuine variation even within the strongest literal profile; no function of that profile alone recovers L. In particular k10's 400 pair-signature class splits into the 240 AP orbit and 160 other shapes, and k11's 220 into 132 and 88. This follows also by incidence: each doubled-set orbit of cardinality O has rO/7 members containing residue 0, which have 2^(7−r) lifts; the other (7−r)O/7 have 2^(6−r) lifts. The AP remains unique optimal for the source's bounded k8,9,10 raw L scan. At k11,12,13 there are raw L AP-beaters, as THM-534 already warns.

### All finite wheels fail even if all marked residue tuples are retained
Fix ANY modulus M (or lcm of a finite bank). Let A={0,…,k−1}, B={0,…,k−2}, E_f=B∪{f}, f=k−1+jM→∞. A and E_f agree pointwise modulo M in the supplied labeling, hence every residue-only deck on arbitrarily many labels agrees. But the physical moments differ. For each base cell missing t sectors, the far phase hits a missing sector with frequency t/7. Thus
L∞=E[(1−t/7)g_k(t)+(t/7)g_k(t−1)]
(with t=0 term g_k(0)), p0∞=Pr(t=0)+Pr(t=1)/7. The exact centered primitive of a binary period-one indicator of mean α has oscillation ≤α(1−α)≤1/4 (total positive variation is α(1−α)). Since |g_k(t)−g_k(t−1)|≤1, the error in L for R base cells is ≤R/(4f). In the k8 example, R=84, L∞=1567/7350 versus L(A)=2633/7350, so every f≥145 of that congruence form has strictly smaller L. This argument supplies the obstruction for every k=8,…,13:

|k|L∞|L(A)−L∞|sufficient f|
|--|--|--|--:|
|8|1567/7350|533/3675|145|
|9|20698/46305|16997/370440|687|
|10|923/1764|1859/39690|822|
|11|482327/740880|23731/740880|1530|
|12|28783/41160|24247/1629936|3765|
|13|5939737/8149680|619/30870|3666|

The actual gap objective also differs along this family. In the independent far limit, if all core gaps are ≤θ=1/7, the insertion succeeds with probability 1; if exactly one gap G is >θ, it succeeds on length (2θ−G)_+; if more than one gap exceeds θ, probability 0. Integrating this piecewise-linear expression gives limiting good-gap masses for k8…13 of 13/3150,49243/720300,9599/57624,4681751/19448100,82273/216090,155510951/348625200, each strictly less than 1−μ(A) from THM-531. The limit is rigorous since the moving insertion interval is Riemann integrable on T² (finite polygonal boundaries), and (x,fx) converges in distribution to two independent Haar phases as integer f→∞, by its characters or rectangular approximation. Thus even the true affine-invariant gap objective cannot be a finite residue-only statistic. This does not rule out upper bounds on the entire residue fiber.

## 4. Exact Haar-symmetrized dual atlas, width 13

Partition x by (e_i−e_j)x∈(1/7)Z. On each open cell, the order of the y-breakpoints j/7−e_i x mod1 is fixed; their lengths are affine linear functions of x. Hence integrating in x at the exact midpoint is exact. For a count-only statistic one need only sweep y∈[0,1/7), since translating y by 1/7 permutes the labels. At y=0 initialize the occupied-sector counts; the next breakpoint for each e is precisely the remainder distance to its next boundary. Update one marked count as each boundary passes. All integer denominators can be shared: D=7·lcm(1,…,14)=2522520 for x; at the midpoint y has denominator 2D. The product lengths and all sums fit exactly into IEEE-754 integers (<2^53), and rational reductions are done by gcd. The replay independently checks the full-circle uncompressed direct partition against the 1/7 sweep on 36 marked shapes, each of seven occupancy bins (252 checks).

Exact census over all 4095 shapes listed in section 3:
|k|max pbar0|max Lbar|maximizers of Lbar|AP-beaters|m_k−max Lbar (source outer m_k)|
|--|--|--|--:|--:|--|
|8|397/1470|372/1225|1|0|2287/29400|
|9|747/1960|1153/2520|1|0|13231/360360|
|10|589/1260|4243/7938|1|0|7211/103194|
|11|247/441|23531/35280|1|1|26737/458640|
|12|29753/48510|272791/388080|2|2|59849/388080|
|13|126491/194040|141773/194040|1|0|52267/194040|

AP is the unique Lbar maximizer for k8,9,10,13. At k11 the maximizer is {0,2,3,4,5,6,7,8,9,10,12}; at k12 one is {0,1,2,3,4,5,6,7,8,9,10,12}. In the tight k9 row, the exact margin becomes about .036716 rather than the anchored bound's .0014. This is a new bounded-shape certificate for the true gap/union reduction, conditional on the source's outer good-mass bound where needed. It is not an inequality comparing Lbar and L pointwise on all shapes, nor an all-height proof.

## 5. The first physically meaningful affine lift is a named triple

For distinct integer e_i,e_j, the map (x,y)→(e_i x+y,e_j x+y) is a surjective torus homomorphism (nonzero determinant e_i−e_j), so all phase pairs are exactly independent Haar. Therefore every sector-label pair distribution in the true affine Haar model is IDENTICAL for every E. Collapsing pair atoms cannot establish shape optimality. The first nontrivial shape register is the third order.

Let a<b<c, normalize d=(b−a)/g, e=(c−b)/g where g=gcd(b−a,c−b); then d,e positive coprime. Put h=(−e,d+e,−d), H=h1 h2 h3=de(d+e). For any prime sector count p (formula works for general p≥2), define J_p(r)=r(2r−p)(r−p), for r reduced mod p to 0,…,p−1. For sector labels s=(s1,s2,s3), let z=h·s and
Q_h(z)=Σ_{ε∈{0,1}³}(−1)^|ε| J_p(z+h·ε).
The exact joint law is
P(s1,s2,s3) = 1/p³ + Q_h(z)/(12 p³ H).
Proof: Fourier coefficient of sector s_i at n≠0 is [exp(−2π i n s_i/p)−exp(−2π i n(s_i+1)/p)]/(2π i n). Integrating on T² retains only integer relations Σn_i=Σa_i n_i=0, i.e. n=ℓ h. All three components of h are nonzero, so except for ℓ=0 the product series converges absolutely as ℓ^−3. One can first use positive Fejér approximations of each bounded indicator, then dominated convergence in the integral and series. The periodic Bernoulli identity for B3(r/p)=J_p(r)/(2p³), combined with B3(1−x)=−B3(x), gives the displayed eight endpoint differences and sign. This is the cubic analogue of the four Bernoulli endpoint differences in transfer 2376.

For p>2 prime the triple law is iid **iff p|de(d+e)**. If one h_i divisible by p then its two endpoint terms cancel. Otherwise all three finite difference shifts are invertible on the zero-mean subspace of functions on F_p (Fourier factor 1−exp(2π i k h_i/p)≠0 for nonzero k), and J_p is not constant, so Q_h is nonzero. The map s↦h·s is surjective and each z has p² fibers. For p=2, J_2 identically zero but one h_i is always even, hence the same iff holds trivially for positive coprime d,e.

For p=7 total variation from the iid law equals Σ_z |Q_h(z)|/(168 H). Over d,e mod7 with de(d+e)≠0 there are 30 residue pairs; the exact possible numerator norms are 192,408,480,696 (direct seven-value finite differences). Consequently the global maximum is 4/7, uniquely the AP shape d=e=1, whose Q=[60,18,−24,−24,−24,−24,18]. The unique second largest up to reflection is 17/42 at (d,e)=(1,2) or (2,1), whose Q=[96,54,−30,−72,−72,−30,54]. All other coprime positive pairs have H≥12, so TV≤696/(168·12)=29/84<17/42 (iid pairs have TV zero). This is an unconditional arbitrary-height sharp affine triple theorem. The normalized h modulo 7 fixes the correction shape up to the scalar 1/H; reducing unnormalized site residues alone can erase the gcd. Pairwise independence is exact but does not imply triple independence, even with literal labels.

A separate full two-dimensional wall integration of all 343 named triple cells for every d,e=1,…,20 verifies all 137200 entries against the Bernoulli formula by exact BigInt cross multiplication, including all 126 independent rows. See replay.js (run node replay.js). No floating point regression, no appeal to CJJ for runner extremality. The result gives the first nontrivial fixed-order affine lift; extending from these signed triples to all-order gap extremality remains open.
