# Exact prime-adic precision of trace-to-characteristic-polynomial recovery

2026-12-30. **Unconditional algebraic theorem**. This is a local observer theorem for integral matrices; it does not prove the existence of motivic companions or of a coherent Tannakian functor.

## 1. Source and scope

At pinned gln revision [9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451), [CompatibleSystems.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/AllFields/ProperMotives/CompatibleSystems.lean) states `Motive.eventually_charpoly`. It starts from a finitely supported combination of commuting endomorphisms, rational traces of all Frobenius powers of its components independent of the auxiliary prime at cofinally many places, and supplied cohomological realizations. It concludes a common coefficient-field polynomial for realizations at primes away from the place. The subsequent `motive` proof compares ranks by polynomial degree, establishes purity, and invokes other automorphy results.

The elementary trace-to-polynomial move is independent of the arithmetic hypotheses that provide the traces. For a rank-r integral matrix on a marked lattice, we quantify its exact precision cost. Working over Z_p avoids any ambiguity about denominator integrality or residue field.

## 2. Sharp theorem

Let p be prime, r≥1, h≥1, and A,B be r×r matrices over Z_p. Put

    D_A(T)=det(I-TA),   w_n(A)=tr(A^n),   S=floor(log_p r).

1. **Uniform reading:** equality of the r traces modulo p^(h+S) guarantees equality of D modulo p^h. No smaller common exponent suffices for all A,B.
2. **Nonuniform reading:** requesting w_n at precision p^(h+v_p(n)) for 1≤n≤r suffices. If h≥2, every coordinate's stated precision is individually necessary even if every other trace through r is supplied exactly.
3. **Special first layer h=1:** it suffices to read only the maximal members n>r/p of the ×p chains in {1,…,r}, with respective precision p^(1+v_p(n)). There are r−floor(r/p) such reads. Every one is individually necessary at its stated precision even when every other trace through r is exact. No claim is made about more general nonlinear mixed observations.

These statements are about recovery of the **whole marked determinant polynomial**, not simultaneous conjugacy of a family of matrices.

## 3. Proof by triangular Witt factors

Every series D(T) with constant term 1 has a unique factorization through degree r:

    D(T)=product_(d≤r)(1-a_d T^d)  mod T^(r+1),

where a_d are in Z_p if the coefficients are integral. Indeed, choose each a_d successively to fix the coefficient of T^d while retaining lower coefficients. For matrix determinants, the logarithmic derivative gives

    -T D'(T)/D(T) = sum_(n≥1) w_n T^n,
    w_n = sum_(d|n) d a_d^(n/d).

This identity is integral, so no division by n is used in its construction.

For any integers (or p-adic integers) u,v with u≡v mod p^h, h≥1, the binomial expansion gives

    u^m-v^m ≡ 0 mod p^(h+v_p(m)).

For clarity, first factor powers of m prime to p, which preserves the p^h congruence, and then successively take p-th powers. In each binomial term the additional factor of p follows from h≥1, including p=2.

Suppose the ghost values at n agree modulo p^(h+v_p(n)). Induct on n. For every proper divisor d|n, the already-recovered a_d and b_d agree modulo p^h, so

    d(a_d^(n/d)-b_d^(n/d)) ≡ 0 mod p^(h+v_p(n)).

Subtract these proper-divisor contributions. The remaining term gives n(a_n-b_n) divisible by p^(h+v_p(n)); hence a_n≡b_n mod p^h. Multiplying the factorizations proves coefficient equality. This gives the nonuniform sufficient budget and therefore the uniform sufficient budget.

## 4. Sharpness, with explicit companion matrices

Every degree-at-most-r polynomial D with D(0)=1 over Z_p is realized as det(I-TA) by taking the companion matrix of the reversed monic polynomial x^r D(1/x); zero roots are allowed. Consequently polynomial counterexamples transfer to exactly rank-r matrices.

For uniform necessity, take D=1−p^(h−1)T^(p^S) and D'=1. All ghost differences through r are either zero or

    w_n−w'_n = p^S (p^(h−1))^(n/p^S)  when p^S | n.

They all vanish modulo p^(h+S−1), but D differs from D' modulo p^h. This also handles S=0.

For h≥2, fix any n≤r. Take the truncation through degree r of exp(−p^(h−1)T^n), compared with 1. Its coefficients are integral: v_p(k!)≤k−1 and h−1≥1. Through degree r its logarithmic derivative is exactly n p^(h−1)T^n. Thus every other trace is identical while the n-th trace agrees modulo p^(h+v_p(n)−1). The coefficient at T^n differs modulo p^h. No individual uniform improvement at that coordinate is possible.

## 5. Why the first layer is different

For every n≥1, the ghost identity implies

    w_(pn) ≡ w_n mod p^(1+v_p(n)).

For divisors d|n, use a_d^p≡a_d mod p, followed by the power lemma with exponent n/d. The resulting difference multiplied by d is divisible by p^(1+v_p(n)). Divisors of pn not dividing n have p-adic valuation exactly 1+v_p(n), so their contributions vanish at this precision as well.

Thus earlier members of each ×p chain are recoverable to their required precision from its maximal index n>r/p. Apply the induction in Section 3 with h=1.

To prove that a maximal read cannot be omitted or weakened, take D=trunc_(≤r) exp(−T^n), D'=1. Since pn>r, all factorial denominators k! occurring have k<p and are p-adic units. Only the n-th ghost differs, by n, at precision v_p(n); the coefficient at T^n differs modulo p. In particular no other available trace can replace this maximal-chain read.

The several optimalities proved are coordinatewise and for a fixed rank: we do not infer that all possible adaptive oracle questions must have these budgets.

## 6. Exact enumeration spot-checks

Enumerate D=1+c_1T+…+c_rT^r with 0≤c_i<M, M=p^(h+S). Use the integral Newton recursion w_n=−nc_n−sum_(j=1)^(n−1)c_jw_(n−j) modulo M. For each polynomial compare (i) the optimal nonuniform bank, (ii) the full uniform bank, (iii) the one-digit weaker uniform bank. Results:

| p | r | h | polynomials | nonuniform bank values | full uniform bank values | weaker uniform collision? |
|---|---|---|---:|---:|---:|---|
|2|4|1|4,096|16|512|yes|
|2|4|2|65,536|256|8,192|yes|
|3|3|1|729|27|243|yes|
|3|3|2|19,683|729|6,561|yes|
|5|2|1|25|25|25|yes|
|5|2|2|625|625|625|yes|

For every row, equal optimal or full uniform banks gave equal coefficient vectors modulo p^h. The independent JavaScript enumeration is reproduced in Python:

~~~python
from itertools import product
def vp(n,p):
    s=0
    while n%p==0: n//=p; s+=1
    return s
def check(p,r,h):
    S=0
    while p**(S+1)<=r: S+=1
    M=p**(h+S); good={}; full={}; weak={}; fail=False
    for c0 in product(range(M),repeat=r):
        c=(1,)+c0; w=[0]
        for n in range(1,r+1):
            w.append((-n*c[n]-sum(c[j]*w[n-j] for j in range(1,n)))%M)
        out=tuple(a%p**h for a in c0)
        key=tuple(w[n]%p**(h+vp(n,p)) for n in range(1,r+1)
                  if h>1 or p*n>r)
        uniform=tuple(w[1:])
        smaller=tuple(x%(M//p) for x in w[1:])
        assert good.setdefault(key,out)==out
        assert full.setdefault(uniform,out)==out
        fail |= weak.setdefault(smaller,out)!=out
    return M**r,len(good),len(full),fail
for p,r,h in [(2,4,1),(2,4,2),(3,3,1),(3,3,2),(5,2,1),(5,2,2)]:
    print(p,r,h,check(p,r,h))
~~~

## 7. Transfer boundary

The first-layer redundancy is a literal p-power-chain contraction; it is not a loss of the labeled Frobenius matrix, and it cannot recover a missing tensor or orientation mark. At greater depth the individual traces regain independent sharp precision requirements. With a marked integral realization and supplied traces this yields a bounded local compiler in rank and requested digits. Obtaining those traces across all coefficient primes, identifying actual motivic projectors, and matching coherent G-conjugacy remain separate obligations. The number-field source above uses all powers in its hypotheses; this theorem reduces the *local finite recovery* of the characteristic polynomial, not those arithmetic hypotheses.

Archive lenses: [Frobenius Gram versus integral gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [named Smith alignment](https://github.com/eliottcassidy2000/math/commit/ecdd62099fc73c63f0deb757d3d81fcdc37a585e), and [prime-transversal recovery](https://github.com/eliottcassidy2000/math/commit/8dcf2f9591f1387976f1d76ebe90ce920918661e) are distinct exact observer mechanisms, not dependencies of the present elementary proof.
