# GLn: every prescribed finite syzygy height profile with pairwise-coprime near-identical coefficients

Follow-up to [the explicit two-height continuum](https://github.com/eliottcassidy2000/each-problem/commit/7079d527d630c0d6bbefee8f7a293beaa3f5525d) and the actual [Noise/Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Noise/Defs.lean), [Basic/Size](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Basic/Size.lean) and [Fibre/Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Fibre/Defs.lean) at the same pinned source. Assume the actual noise-ball theory and split rank-one chart, not the conjecture being developed in the repo.

## Theorem

Let k≥1, A>0, and any nonnegative heights a_1,...,a_k summing to A. Reorder so a_k>0. There are k+1 distinct positive indexed coefficients c_0,...,c_k such that:
- each has exact size A; all c_i/c_0 tend to 1;
- every pairwise gcd is exactly 1 eventually;
- on the equal-radius B_τ^(k+1) chart, every real τ≥0, the common row kernel is explicitly isomorphic via indexed integer linear maps to product_j B_(τ−a_j)_+, and its noise dimension is exactly ∑_j (τ−a_j)_+.

Thus even fixing the ENTIRE list of coefficient sizes, all pairwise gcd data and all normalized coefficient limits cannot determine the syzygy-height law. The same data support arbitrary prescribed finite breakpoint multisets of total height A. There is no reduction to two extreme examples or choice of LLL basis.

## 1. Mixed radix inverse

Take positive integers r_j of size a_j (constructed below), p_i=∏_{j=1}^i r_j, p_0=1, M=p_k and
```
S_0=0, S_i=∑_{j=0}^{i−1}p_j, c_i=M+S_i   (0≤i≤k).
```
For a row solution x=(x_0,...,x_k), set y_i=∑_{j=i}^k x_j. The equation is
```
M y_0 + y_1 + r_1 y_2 + r_1 r_2 y_3 + ... + p_(k−1)y_k = 0.
```
Factor the equation from the left. Set z_i to the negative of the remaining mixed radix tail beginning with y_(i+1) (including the ultimate term y_0 with the correct radix factors). These are finite indexed integer linear combinations of x and satisfy
```
r_1 z_1 = y_1,
r_i z_i = y_i + z_(i−1) (2≤i≤k),
z_k = −y_0.
```
There is no actual division step: these identities are true polynomially on solutions. Equivalently define backwards z_k=−y_0 and z_(i−1)=r_i z_i−y_i (i=k,...,2); the original equation yields the first identity by expanding this recursion. All z have finite radius by smul/bdd_iff and finite index sizes. If every x_i∈B_τ then each y_i∈B_τ. Literal Balls.cancel gives z_1∈B_(τ−a_1)_+, and induction using y_i+z_(i−1)∈B_τ gives z_i∈B_(τ−a_i)_+. Conversely the independent z boxes prescribe y_0=−z_k, y_1=r_1 z_1, y_i=r_i z_i−z_(i−1) for i≥2. Every y_i∈B_τ. Recover x_i=y_i−y_(i+1) for i<k and x_k=y_k. The displayed maps are mutually inverse, all named polynomial integer identities descend by hom_add, hom_hom and hom_congr. Nonpositive balls are zero and multiplication of zero obeys the same formula.

Pass to a common sufficiently large named projection, injective on the bounded input/output charts via Balls.div and nonpos. The product ball is the compatible split lattice chart; def_map gives definability, and dim_map identifies the dimension with the sum of its component dimensions, as in the preceding kernel proofs. No hidden integer division, additional model axiom, or determinant completion is used.

Every c_i has size A since 0≤S_i/M≤k/r_k→0, using a_k>0. The first sum in S_i is one. It remains to make the eventual pairwise gcd data equal to one.

## 2. Subexponential primorial protects every coefficient pair

Let U=I.U(i)→∞. Choose B=max(2,floor(U/log log(U+e^e))) and P=∏_{p prime≤B}p. We need only the elementary bound log P≤C B: for integer n the product of primes n<p≤2n divides binom(2n,n)≤4^n, and summing dyadic blocks gives the bound for all B. Thus P has size zero. For j<k choose r_j=P·2^floor(a_j U/log 2), exact size a_j (bounded roundoff), hence all its prime factors≤B. For any prime q≤B, every S_i with i≥1 is 1 mod q. If q divides M it divides none of c_i with i≥1; otherwise c_i (i≥1) all have the same residue mod q, which could be zero unless M is forced 0 mod q. For k≥2 the earlier radices already include P, so M≡0; for k=1 the two coefficients are consecutive and automatically coprime.

For q>B all p_(k−1) are invertible mod q. A common prime divisor of c_i,c_j must divide the nonzero difference S_j−S_i, independent of r_k. Every such q forbids at most k+1 residues of r_k modulo q (one for each possible zero coefficient); exclude those residues. Let the set Q_bad be all prime divisors q>B of the product of these differences. Fixed k and moderate earlier factors give log product ≤ C_k U eventually, including possibly tiny differences 1 which contribute no factors. Therefore
```
#Q_bad ≤ C_k U/log B,
Σ_{q in Q_bad}1/q ≤ C_k U/(B log B) = o(1).
```
Choose r_k from the integer interval [ceil(exp(a_k U)), 2ceil(exp(a_k U))], length L≈exp(a_k U). Each forbidden class removes at most L/q+1 integers. The union bound for all forbidden classes removes a fraction ≤(k+1)Σ1/q+O_k(U/(L log B))=o(1). Thus a permitted r_k exists eventually. Choose the first one (arbitrary positive value at smaller indices); its size is exactly a_k. This proves eventual pairwise coprimality of all c_i simultaneously without a prime distribution theorem or exponential CRT product. The case k=1 simply takes r_1 in the size interval.

## 3. Finite controls and source connections

Independent exact integer controls for k=2..7, 30 banks at each k: the earlier radices were 30 times deterministic powers of two; last radices chosen by direct pairwise-gcd scan above 101+sample. All 180 banks passed, max scan offset 9. For each, 100 signed integer parameter vectors were sent forward and decoded by literal mixed radix division. All 18,000 row-zero and inverse identities matched. This verifies the arithmetic construction, not the asymptotic union bound (proved separately), noise axioms or Lean compilation.

Three fresh archive lenses: [coprime radix divider lattice](https://github.com/eliottcassidy2000/math/commit/c1e21bad0c2cb3961e6b90a7fe555bcd49a98502) recovers the named carry constraint; [growing primorial wheel](https://github.com/eliottcassidy2000/math/commit/b88dc1fe94828340d704f2627494566b3aed1def) separates wheel cost from physical observation; [five-prime avoidance windows](https://github.com/eliottcassidy2000/math/commit/51d801fbc14ef5392046567a1e2ddfb5ab76aad4) retain literal forbidden residues rather than treating the primes as independent. Our subexponential common wheel and final single-integer union bound keep all pairwise coprimality, while the physical kernel remembers every prescribed height. This is a realization theorem for the same conditional source Ball model, not a global arithmetic Ramanujan or Fontaine–Mazur theorem.
