# S267 continuation — finite all-row weight certificate for radical carriers

2026-12-24. Proved in characteristic zero for specified radical generating families. The actual planar Keller source carrier and JC(2) remain open. This extends the rational support theorem, not the conjecture itself.

## Setup

Pinned [S267](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S267.md) and its [rational cone theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session267_gaussian_planar_20261111/planar/EXTENSION.md). For a monomial t^r x^j write weight 2j-r. The rigid debt bound is weight <=5 for the full tail at rows >=5. S267 proves a finite denominator criterion for rational functions; a rational fit to early rows does not establish rationality of the true carrier.

Let K be any characteristic-zero field, m>=1 integer, and F∈K[x][[t]], F(0,x)=1, satisfy

    F^m = P/Q = product_i f_i^{e_i}

with coprime P,Q∈K[t,x], P(0,x)=Q(0,x)=1. Factor over K into distinct irreducible nonconstant f_i, normalized f_i(0,x)=1; e_i are nonzero signed integers. This normalization is possible since each factor has nonzero constant specialization in K[x]. Such an F always exists uniquely as the formal t-adic branch with constant 1, by binomial series (or Hensel's lemma), without an analytic branch choice.

Write w_i=max(2j-r) on the support of f_i; each w_i>=0.

## Theorem: radical prime-divisor gate

There is a finite upper bound on weights in F **if and only if** every i with w_i>0 satisfies

    e_i is a positive multiple of m.

If the condition holds, the exact least bound is

    B_min = (sum_i e_i w_i)/m.

Thus all weights of F are <=B iff the gate holds and sum e_i w_i<=mB. Weight-zero factors, including poles and genuine fractional powers, are allowed. A positive-weight factor is permitted only if it occurs as an actual polynomial power in F, not merely if the leading weighted balance of the algebraic equation is favorable.

## Proof

Sufficiency: split F as product of f_i^{e_i/m}. For a weight-zero factor its fractional or signed binomial expansion in f_i-1 is t-adically defined and has weight <=0. A positive-weight factor with exponent a nonnegative integer is a polynomial of weight a w_i. Multiplication proves the claimed upper bound.

For necessity suppose F has weight <=B. Then the shear

    S=t^B F(t,u/t²)

lies in K[[t,u]], as in S267 (each coefficient has a unique original monomial; B>=0 from F(0,x)=1). Put g_i=t^{w_i} f_i(t,u/t²). These are polynomials not divisible by t; inverting t gives a polynomial ring isomorphism, so the g_i are pairwise nonassociate irreducibles in K[t,u]. In particular g_i(0,0)=0 exactly when w_i>0. With W=sum e_i w_i, the transformed algebraic equation is

    S^m = t^{mB-W} product_i g_i^{e_i}.

Multiplying out denominators verifies the equation in the fraction field of K[[t,u]]; no assumption of convergence of the unsheared infinite series is used.

We justify the local prime-divisor test, including splitting after completion. Let A=K[t,u]_(t,u) and Ahat=K[[t,u]]. For each nonunit g_i, every formal irreducible factor G divides g_i. The contraction of its height-one prime to A has height at most one by going-down for the flat completion. Since it contains the nonzero prime g_i, it equals (g_i). A formal G cannot also divide another g_j or t: contraction would imply an impossible divisibility in A. Nor can G occur twice in g_i: then it divides both formal partial derivatives of g_i, and contraction forces g_i to divide both polynomial derivatives in A. In characteristic zero at least one derivative is nonzero of strictly smaller degree, contradicting irreducibility (local divisibility of a polynomial by a nonunit irreducible is the same as global divisibility, since a denominator unit at the origin cannot contain g_i). Thus every nonunit g_i has formal prime factors each of multiplicity one. This argument allows splitting into arbitrarily many distinct formal factors; it does not assume irreducibility persists.

The UFD K[[t,u]] now makes every valuation of S^m a nonnegative multiple of m. At a formal factor G of a positive-weight g_i this valuation is e_i, hence e_i is a positive multiple of m. At the prime t, it is mB-W, giving B>=W/m. Together with sufficiency this proves the exact least bound. The rational theorem is m=1; a positive-weight denominator with negative e_i is forbidden.

## Examples and an algebraic-carrier hostile

* F=(1-tx)^3 (1-t²x)^{1/2}/(1+t³x) has exact weight bound 3. The genuine radical lives on weight zero, the first polynomial contributes 3 and the denominator is weight zero. With m=2 the exponents on the factors are 6,1,-2.
* F=(1-tx)^{1/2} has no finite bound. More strongly, replacing tx by t^N x^N makes its first N-1 rows identically harmless but still makes all-row boundedness impossible. No fixed finite prefix suffices.
* Monic algebraic equations whose *coefficients* themselves obey the weight cone need not have cone-bounded branches: F=t sqrt(1+tx) solves Y²−t²−t³x=0, all its coefficients of the defining monic polynomial have weight<=0, but F has monomials t^{k+1}x^k with weight k−1 for all k>=0. Dividing out the initial t reveals the positive-weight fractional divisor. Thus a monic Newton support test alone does not extend S267.

For a prescribed tail starting at row a, multiply a normalized radical by t^a; the least weight bound shifts by −a, while an unbounded positive-weight divisor remains unbounded. In particular for such a carrier with a>=5 the complete all-row rigid debt condition is the stated gate plus W<=m(5+a). This is an exact test, not evidence that the actual G_m tail is a radical carrier or has any specific factorization.

More general algebraic defining polynomials can have several branches with different local valuations and are not covered by the theorem. Characteristic p dividing m is excluded; squarefreeness and formal roots require a separate inseparable analysis. The proof uses only ordinary characteristic-zero local algebra (flat completion, UFD, prime valuations).

## Reproduction / cross-topic roots

Exact rational truncated binomial convolutions through t-degree36 tested 150 products (m=2..6, (r,j) in {(1,1),(2,1),(3,1),(3,2),(5,2),(5,3)}, exponent e in {-m,-1,1,m,2m}, times the fixed factor (1+t^4x)^{1/m}). All 105 bounded cases attained their proposed bound; 45 forbidden cases exceeded the first nonconstant factor's weight. The finite checks do not prove the unbounded directions; the local divisor argument does.

Three archived lenses:
- [S113 metallic means and algebraic continued-fraction correction](https://github.com/eliottcassidy2000/math/commit/a5ba62398ce7b4c1adf524f39a6466cf1159fdc1): a quadratic radical fixes an algebraic branch, not just its first coefficients. Here the formal branch is controlled by divisors rather than a finite expansion.
- [S16 antipode dodge rate](https://github.com/eliottcassidy2000/math/commit/3a1b24f0b89da8c6ba59178a929a722f32219c4e): a local margin transports only when the precise perturbation budget is met; here t-adic divisibility and weighted regularity are the exact budget.
- [S107 denominator localization](https://github.com/eliottcassidy2000/math/commit/d7383c2848ed398cfe360df0fc9692c74c7223cd): the named denominator obstruction is stronger than an observed tightness value. Here formal prime valuations replace the denominator condition; no runner rigidity conclusion follows.

[Peer's endpoint-conditioned zero-evaluation ceiling](https://github.com/eliottcassidy2000/each-problem/commit/3dbc5dba25e96944b9b2157a1f4eabca81aac0bc) likewise distinguishes exact carry recurrence from a formal bound; here the primitive formal prime factors genuinely force all-row growth. Next: characterize branch-specific regularity for an algebraic carrier not expressible by one radical relation, and first identify an actual normalized source carrier.
