# S20 — Composite circulant mass and the Fermat free-action boundary

Transfer 317/5399; named index 2599; source [mac-mini:2026-06-29:S20](https://github.com/eliottcassidy2000/math/commit/203d2cfde3930d6db543c761fa8c04b105eece44). The archive's modular dictionary is a research program, not a literal identity of groups or a uniform LRC estimate. We extend its six computed multiplier-orbit counts, distinguish projective congruence mass from physical clearance, and obtain an exact Fermat-prime reformulation. All statements below refer to *marked cyclic coordinates modulo multipliers*, not arbitrary graph isomorphism at composite order.

## 1. All odd levels

For odd N≥3 let h=(N−1)/2, U=(Z/N)^×, and let X consist of all sign selections S of exactly one of each ± pair of nonzero residues. Let B(N)=|X/U|. For u∈U of odd order write
\[
 e_N(u)=\frac12\sum_{d|N,\ d>1}\frac{\varphi(d)}{\operatorname{ord}_d(u)}.
\]
Then
\[
 B(N)=\frac{1}{\varphi(N)}\sum_{u\in U,\ \operatorname{ord}_N(u)\text{ odd}}2^{e_N(u)}.
\]

Proof: split nonzero residues by their additive order d; the action on each of the φ(d) residues has orbit length ord_d(u). If u has odd order, no orbit can contain both x and −x, so pairs of residue orbits supply independent sign bits. If u has even order k, u^(k/2) is a nonidentity involution in U. On some odd prime-power factor of N it is −1 (the only roots of x²=1 modulo an odd prime power are ±1). Take a nonzero residue supported in precisely that CRT coordinate. Its orbit contains its negative, forbidding a fixed selection. This corrects the tempting but false shortcut that every involution in a composite unit group must equal the global −1. Burnside proves the formula. At a prime it reduces to (p−1)^−1 sum over odd d|(p−1) of φ(d)2^((p−1)/(2d)).

The action is free on every mask iff φ(N) is a power of two: in one direction all even-order elements have no fixed mask; in the other Cauchy's theorem supplies an odd-prime-order element, which fixes masks by the formula. Equivalently B(N)=2^h/φ(N) exactly iff N is a product of distinct Fermat primes. Indeed Euler's product φ(N)=∏p^(a−1)(p−1) forces a=1 and p−1 a power of two; primality of 2^k+1 forces k itself a power of two by factoring x^m+1 for odd m>1. In particular among odd N≥3 there are precisely 31 levels attaining the uncorrected mass iff there are precisely five Fermat primes: the known five supply 31 nonempty subsets, and any further Fermat prime supplies additional levels. This is a structural reformulation, not an exclusion of additional primes.

## 2. Sharp composite rare-symmetry exponent

Set g=gcd(u−1,N). For odd-order u≠1 there are g−1 fixed nonzero residues; every other residue orbit has length at least three. Thus e_N(u)≤(N+2g−3)/6 and h−e_N(u)≥(N−g)/3≥2N/9. Consequently
\[
0\le\frac{B(N)\varphi(N)}{2^h}-1\le (\varphi(N)-1)2^{-2N/9}.
\]
The exponent is attained exactly on the leading shell when 9|N: g=N/3 with odd-order u is possible only when 9|N, since otherwise CRT at 3 forces u=1 mod 3 too. For 9|N the two elements 1±N/3 have order 3 and g=N/3, so all nonfixed residue orbits have length three. Every other nonidentity odd-order element has g≤N/5, because N/g is odd and not 3. Hence uniformly over odd multiples of 9,
\[
 B(N)\varphi(N)/2^h=1+2\cdot 2^{-2N/9}+O(N2^{-4N/15}).
\]
When 9∤N the entire correction is O(N2^(-4N/15)). This is a sharper actual symmetry rate than treating every residue as primitive at composite N.

Uniform labelled-mask and uniform multiplier-class laws agree conditional on a free orbit. The exceptional labelled mass is bounded by the sum of nonidentity fixed-mask probabilities above; exceptional class mass is at most twice this bound: each stabilizer size s>1 satisfies s≤2(s−1), and class weights proportional to s under the labelled law. Their total-variation gap is therefore O(N2^(-2N/9)). This parallels [peer's actual stabilizer shell](https://github.com/eliottcassidy2000/each-problem/commit/b4f59e2d88523e1278bc4015ad43c30e5c24f589), distinct from signed spectral traces.

## 3. Projective normalization and the missing physical register

For fixed modulus M, a primitive residue vector v (gcd(v_1,v_2,M)=1) has primitive integer lifts in [1,R]^2 with density 1/(ζ(2)J_2(M)). Proof: Möbius inversion over gcd of the integer coordinates; only divisors coprime to M can contribute. For d coprime to M the count is (R/(dM)+O(1))². Summation to R costs O_M(R log R), while the main term Euler product is M^−2 ζ(2)^−1∏_{p|M}(1−p^−2)^−1. The unit action on primitive residue vectors is free, via a Bezout linear combination of coordinates. Thus projectivizing groups φ(M) residues per line, giving exactly ψ(M)=J_2(M)/φ(M) projective classes and density 1/(ζ(2)ψ(M)) for any one line. At M=14: J_2=144, φ=6, ψ=24; one direction has density 1/(24ζ(2)). This is a lattice density, **not** a physical runner floor. Han–Lee's [congruence Siegel moments](https://arxiv.org/abs/2507.05905v2) concern congruence-constrained primitive lattice transforms and averaged counting, not a uniform identification of physical masks with a single projective direction.

Indeed same residues and same modulus cannot determine physical clearance. For every even M≥2 the speed sets {1,2} and {1,2+M} have identical residue lists. For even b≥2, the latter two-speed maximum for {1,b} is b/(2(b+1)): restrict t∈[0,1/2] by reflection; t≤b/(2(b+1)) is trivial and above it bt lies within distance b/(2(b+1)) of b/2, with equality at the threshold. Their maxima are 1/3 vs (M+2)/(2(M+3)), strictly different; for M→∞ the latter approaches 1/2. This does not refute all lower bounds, but it identifies the physical information missing from the dictionary. Exact projective counts and exact circulant counts live in different quotient actions.

## 4. Archived lenses and replay
- [MRB radical multiplier phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/mrb-prime-radical-tournament-mask-fermat-criterion.md): prime-order free action extended to composite via CRT support.
- [THM-3410 projective cochain scalar hubs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3410-projective-cochain-wedge-ray-tree-tariff-and-residue-scalar-hubs.md): the projective quotient retains a separate scalar fiber, analogous to the missing physical lift.
- [October necklace differentiation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/circulant_necklace_bijection_20261020/CIRCULANT_NECKLACE_BIJECTION.md): its prime-only negacyclic bit axis splits into additive-order strata at composite levels; no arbitrary composite isomorphism assertion.

Independent exhaustive replay: 27,876 (mask,u) fixed-point tests for odd N=3..21; arithmetic and exponent bounds for all odd N≤81. Counts N=3,5,7,9,11,13,15,17,19,21,23,25,27: 1,1,2,4,4,6,16,16,30,88,94,208,472. For reproducibility, loop over units u and all 2^h masks at small N; check whether uS=S directly, compare with 0 or 2^e from divisor orders. Verify sum divisible by φ(N), and equality with bare mass iff φ(N) power of two.

Open: distinguish actual isomorphism classes at non-CI composite N; for LRC find a quantitative bound on physical lift variation within a fixed congruence direction. The exact Fermat reformulation supplies an equivalent target, not a proof of its 31-level assertion.
