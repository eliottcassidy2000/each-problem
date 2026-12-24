# S266: integral path-puncture content and the odd-power-sum Smith lattice

Archive pass 197. [S266 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/SYNTHESIS.md) derived a universal parity test for path-block completion fibers. We replace parity by the **exact universal integral content**, with a small physical spanning family, and obtain a closed formula for all two-block punctures. This also connects the integral-defect/Smith theme to the full tournament path-cover algebra.

## 1. The integral spanning theorem

For r ordered path slots (empties allowed), let
```
K_T(x_1,...,x_r) = sum_{V=S_1 ⊔ ... ⊔ S_r} prod_i H(T[S_i]) x_i^|S_i|.
P_j = sum_i x_i^j.
```
An odd-cycle packing F of distinguishable actual directed cycles, lengths ell_i≥3 odd, contributes 2^k P_1^u prod_i P_(ell_i), where u unused vertices and k cycles. Indeed apply the inherited odd-cycle packing identity for H in each slot; each packed cycle lies wholly in one slot, and each unused vertex may be assigned independently. Thus K_T is the sum of precisely these monomials over F. Ordinal joining multiplies K (each path concatenates its restrictions).

Define L_n to be the Z-span of K_T over all n-vertex tournaments. Let L'_n be the Z-span of the weighted power-sum monomials
```
 B_mu = 2^(k(mu)) P_1^u prod_{ell in mu, ell>=3} P_ell,
```
where mu runs over odd partitions of n, u number of ones, k(mu) number of non-one parts. **L_n=L'_n at every degree and every number of slots.**

One inclusion is the packing formula. For the other take B_lit(ell), the transitive tournament on odd ell≥3 with its single extreme edge reversed. Every directed odd cycle uses that same return edge; choosing j−2 of the ell−2 interior vertices determines its unique increasing cycle. All cycles intersect, so
```
K_(B_lit(ell)) = P_1^ell + 2 sum_{3<=j<=ell, j odd} binom(ell−2,j−2) P_1^(ell−j) P_j.
```
Its leading term in the odd-cycle-length grading is exactly 2P_ell. Induct on odd ell, subtracting the lower terms, to express 2P_ell as an **integer** linear combination of path-cover polynomials of actual ordinal words of these return blocks and singletons. Products remain such integer combinations by the ordinal product rule. Hence every B_mu lies in L_n. The signed integer combination is an integral relation between physical measurements, NOT a claim of realizing arbitrary signed polynomials as a single tournament.

## 2. Exact integral defect, not just a determinant

For r≥n, the unscaled power-sum monomials P_mu for distinct partitions mu are linearly independent over Q. In their odd-partition subspace the comparison lattice L0=⊕_{mu odd} Z P_mu has exact quotient
```
 L0/L_n ≅ ⊕_{mu odd} Z/2^(k(mu)),
```
with trivial factors omitted. The rank is the number of odd partitions (equivalently distinct partitions) and the exponent of the index is Σ k(mu). Its generating function across n is
```
 (prod_{j odd≥1}(1-z^j)^(-1)) (sum_{j odd≥3} z^j/(1-z^j)).
```
This is the Smith decomposition relative to the **specified power-sum lattice**, not a claim that L0 is saturated in the full monomial symmetric-function lattice. For degree8 the six odd partitions have k=0,1,1,1,2,2, so quotient (Z/2)^3 × (Z/4)^2, index128. This links the original 64/128-address tilings to a specified integral state comparison, not an identity of the two counts. For fewer slots the span theorem still holds, though power-sum relations prevent claiming these independent Smith factors.

## 3. All-order sharp puncture valuation, effective content formula

Let lambda=(lambda_1,...,lambda_r) be positive block sizes summing to n, and C_lambda(T) the number of ordered directed path covers with exactly these lengths. This is the coefficient [x^lambda]K_T. The number of labeled completions of the prescribed directed-block graph in the isomorphism class T is C_lambda(T)/|Aut(T)| (an action free on fully ordered block words). Since |Aut(T)| divides H(T), it is odd; 2-adic valuation is unchanged.

The exact raw content over all tournaments is
```
 D_lambda = gcd_{mu odd partition n} [x^lambda] B_mu.
```
It is the precise gcd, not merely a divisor: taking a coefficient is an integer linear functional, and the two spans are equal. In particular the exact minimum valuation of the actual completion fibers is v2(D_lambda); it is attained by at least one actual ordinal word of return blocks and singletons. No general claim about the odd part after dividing by automorphism orders is implicit.

The explicit coefficient is 2^k times the sum over allocations of the k distinguishable cycles to slots respecting their capacities, of multinomial(u; residual capacities). This is an exact algorithm without any tournament isomorphism enumeration. The transitive-only value is multinomial(n;lambda) and can be much too divisible by2. At power-of-two n every nontrivial puncture is even, as S266 already proved; now the exact carry loss is computed. E.g. lambda=(7,1) at n8 drops universal v2 from3 to1, while (2,2,2,2) has v2=3 unchanged.

For sizes only 1,2,3 let a,b,c be the counts of blocks of sizes3,2,1. Only triangle cycles fit. For k=0,...,a, the weighted coefficient is
```
 2^k (a)_k (n−3k)! / [6^(a−k) 2^b].
```
Here (a)_k is the falling factorial, because the k distinguishable triangles occupy distinct length-three slots. Writing s2 for binary digit sum, the exact minimum v2 is the minimum over k of
```
 n−a−b−s2(a)+s2(a−k)−s2(n−3k).
```
This is a closed one-dimensional carry calculation for arbitrary multiplicities, not a parity-only statement.

## 4. Closed answer for EVERY two-block puncture, including automorphisms

For a≥b≥1, let g be the gcd of the actual completion fibers C_(a,b)(T)/|Aut(T)|. Then
```
 a>b:  g = 1 if a+b has no binary carry, else 2;
 a=b:  g = 2^min(s2(a),2).
```
In the first case “has no binary carry” means the addition of the specified a and b, equivalently a & b=0.

Proof for unequal blocks: all values have parity binom(a+b,a), inherited or from the packing formula. It suffices to show raw content divides2 except three tiny cases.
* a odd≥3: mu=(a,1^b) has coefficient2 (the cycle cannot fit in b).
* a even, b odd≥3: mu=(b,1^a) has coefficient 2(1+binom(a,a−b)), with binomial even because a is even and a−b odd. Thus v2=1. The two-cycle monomial mu=(a−1,b,1) gives a power of2, namely4 or8 according as the lengths differ or coincide: they must occupy distinct slots. Combining gives raw gcd dividing2.
* a even, b=1, a≥4: mu=(a−1,1,1) gives coefficient4, while the transitive coefficient a+1 is odd; gcd1.
* a,b even, a>b: mu=(a−1,1^(b+1)) gives 2(b+1), valuation1. If b≥4 use also mu=(a−1,b−1,1,1), giving8 (distinct forced allocation; two residual singletons). If b=2 and a≥6 use mu=(a−3,1^5), giving20, coprime to6 apart from2. Thus raw gcd divides2.
The small unequal pairs (2,1),(4,2) have raw gcd3, but normalized gcd1: the directed triangle with |Aut|=3 realizes1 for (2,1); ordinal C3⇒TT3 has C_(4,2)=21 and automorphism order3, giving7, coprime to the transitive15. The remaining (3,1) is already covered. Thus all unequal cases follow.

For a=b, the no-cycle coefficient binom(2a,a) has valuation s2(a). Every one-cycle coefficient is divisible4 by interchange of equal slots; two or more cycles are divisible4 immediately. If a odd≥3, mu=(a,1^a) gives4 and mu=(a,a) gives8. If a even≥4, mu=(a−1,1^(a+1)) gives4(a+1) and mu=(a−1,a−1,1,1) gives16. Hence raw content is a power of2 with the asserted valuation. a=1 gives2, a=2 raw6 while the triangle-plus-singleton with automorphism order3 yields2. Since automorphism order is odd the exact valuation survives in all cases; when raw gcd is a power of2 no odd factor can appear in normalized gcd. This completes the formula.

In particular at every n=2^j with j≥1, ANY split into two nonempty blocks has universal normalized content **exactly2**, regardless of gap location. It is finer than S266's parity statement and describes the sharp common divisor, not uniform count equality.

## 5. Exact controls and archive crosslinks

19,710 allocation coefficients evaluated over every partition of n≤16. Independently, 7,569 literal C_lambda evaluations over all532 tournament isomorphism types n=1..7 agree with the raw-content formula; automorphism divisibility checked. At n8 12 of22 block profiles have strictly smaller universal valuation than the transitive multinomial; at n16, 208 of231. The analytic result is all-order; these controls are checks rather than extrapolation.

* [March S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3): signed path counts on even-component linear forests yield a factorial and 2^components. Here the positive odd-cycle packing analog gives 2^cycles times a residual multinomial and, by triangular inversion, exact integral content.
* [June S4](https://github.com/eliottcassidy2000/math/commit/a6836357fdb6e98f0e88de3a2e4321a855c38e10): dominance condensation separates existence from quantitative within-core behavior. Here ordinal composition supplies multiplication of the entire cover response and the return blocks generate its integral span; this is an exact algebra, not the conjectured LRC resonance factorization.
* [July S356](https://github.com/eliottcassidy2000/math/commit/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b): varying comparable scales defeats naive independence, while fold reflection gives an exact independence locus. Here equal block sizes impose an extra reflection factor2 in every one-cycle correction; the equal versus unequal formula is a concrete correction to independence.
* [Euclid S5998](https://github.com/eliottcassidy2000/each-problem/commit/541d13625d301aeccd4f2e5b184bcdddf2a85780): cyclic spacing Smith slots emerge from a monic integral basis. Our analogous exact comparison basis is the odd power-sum family scaled by 2^cycles; the return-edge triangular relation establishes the full lattice rather than only determinant.

The result does not identify a specific Collatz orbit's chord choices or prove the full Chan–Pak spectrum. It supplies an exact all-order completion-fiber divisibility and integral state comparison.
