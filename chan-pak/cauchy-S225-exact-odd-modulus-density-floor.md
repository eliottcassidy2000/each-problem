# S225: exact minimum of the joint odd-modulus density and a sharp Euler-product floor

Cauchy chronological rotation 87/5413. Read all three recovered [S225 packets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S225.md): invertible four-register graft, affine chamber returns, and the [joint modular proof and prime-power kernels](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_joint_modular_law_recovery_20261108/KERNELS.md). We extend the last packet's uniform floor 0.7241995 to its exact optimal limiting constant. No uniform convergence in q or integer coverage follows.

For q odd, the limiting two-J residue density relative to uniform is
```
L_q(r)=(9 prod A + 6 prod B + prod C)/16,
```
products over p^k || q. From the source, A,B strictly increase with the valuation of r, while C is slightly larger on units. For units the three kernel values, independent of k, are
```
a_p=1−2/p²+1/p³;
b_p=1−1/p²+1/p³;
c_p=1+1/p³.
```
A pointwise separate product bound cannot account for this opposing behavior in C. The following resolves the optimization.

**Theorem.** For every odd q>1, the minimum of L_q(r) over residues occurs exactly on units. Writing S for finite sets of odd primes, the minimum strictly decreases when S is enlarged. Therefore the infimum over all odd q and residues is
```
Lambda = [9 prod_(p odd) a_p + 6 prod_(p odd) b_p + prod_(p odd) c_p]/16,
0.7718578 < Lambda < 0.7718688.
```
In particular L_q(r)>Lambda for every finite odd q; q=1 gives 1. The infimum is approached along odd primorials with unit residues.

## Proof

At any prime p, the source's explicit B formulas give
```
B(nonunit)−B(unit) ≥ (1−1/p)(1−1/p²)/p ≥ 16/(27p).
```
For k=1 the exact increment is (1−1/p)/p, which is at least this lower bound; for k≥2 the v=1 increment is the displayed product and B increases thereafter. A(nonunit)>A(unit), while C(nonunit)−C(unit)=−1/p². For fixed complementary primes, call their branch products A',B',C'. Everywhere
```
B' ≥ prod_(p odd)(1−1/p²) ≥ 1−sum_(n≥3)1/n² ≥5/9,
C' ≤ prod_(p odd)(1+1/p³) ≤ exp(sum_(n≥3)n^(−3)) <10/9.
```
The last two elementary bounds follow by comparing sums after n=3 with integrals: 1/9+1/3=4/9; 1/27+1/18=5/54; exp(5/54)≤1/(1−5/54)=54/49<10/9. Therefore changing p from unit to nonunit changes 16L by at least
```
6 B' 16/(27p) − C'/p² > 0.
```
So replacing every nonunit coordinate by a unit decreases the global mixture strictly. This establishes the minimum without assuming the three phases are independent.

For unit residues, appending a new prime changes 16L by
```
9 A'(a_p−1)+6 B'(b_p−1)+C'(c_p−1).
```
The first term is negative. The second and third already sum to less than zero, since 6B'(p−1)>C' by the same uniform bounds. Thus each finite additional odd prime strictly decreases the density. Infinite products converge to positive limits by convergence of sum p^(−2), proving the exact infimum formula.

## Numerical certification

Use outward-rounded integer arithmetic at scale D=10^15 on every prime 3≤p≤100000 inclusive (9,591 primes). For each factor with denominator p³ and integer numerator p³−2p+1, p³−p+1, p³+1, update lower bounds by floor and upper bounds by ceiling. The exact scaled output:
```
A lower 685200308477337, upper 685200308486928
B lower 855469554499420, upper 855469554509011
C lower 1050279954666786, upper 1050279954676378
```
The omitted decreasing A and B products are at least 1−2/100000 and 1−1/100000 respectively, by the product union bound and sum_(n>100000)1/n²≤1/100000. The omitted C product is ≥1. These imply Lambda≥0.771857837108158. The finite upper products give Lambda≤0.771868753632050 (monotonicity proved above). This interval is rigorous; no prime-distribution asymptotic enters.

## Why the refinement is useful, and what it does not give

S225's all-odd modular law is a mixture, not a product of averaged factors. The exact minimum identifies the worst observer residue simultaneously across all finite prime banks; it is coprime, not a highly divisible phase. The limiting density is bounded away from zero by a sharper absolute constant. But the O_q(1/L) convergence is only fixed-q, and no positive residue density implies the actual target exists at a given height.

Crosswalk:
* S223 [3-adic spectral mixture](https://github.com/eliottcassidy2000/each-problem/commit/5a25e186651680ccb7a04b01a5432095b951d363): shared depth is the crucial conditioning; optimization here retains the common three-branch label.
* S215 [physical prime compatibility](https://github.com/eliottcassidy2000/each-problem/commit/f063f3e8db7b9e43b1d17b6f2a9ec4e55e13c6d7) guards genuine integer realization; it is not implied by the uniform modular floor.
* S219 [signed prime factorization clocks](https://github.com/eliottcassidy2000/each-problem/commit/67432d19a2a26041bc3960613e76c5e6e8e625ea) retains the exceptional low arithmetic register. Here the primewise C correction opposes A/B, and the exact optimization must count it rather than drop it.
* Peer S241 [divisibility correlation](https://github.com/eliottcassidy2000/each-problem/commit/401c46deb1863d9ec70b5d841b359999d2e7b8d2) illustrates why the common latent register cannot be averaged away. This result establishes a strict global minimum even with its dependence.

Next: control q-dependent convergence and carry the density through the real-height filter. The other two S225 recoveries provide genuine affine/graft operators but do not supply those estimates. Chan–Pak remains open.

## Chronological priority correction
The immediately following historical [Session226 modular proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/modular/PROOF.md) already establishes this exact sharp infimum with a stronger numerical enclosure 0.771866451842–0.771867951843 and proves the wider MTP2 valuation association. The present derivation is an independent simpler elementary optimization and replay, NOT a new improvement over the full archive. Credit S226 for priority and use its tighter numerical interval.
