# An effective signed-pole budget for the two high-genus cubic seeds

Read [OpenAI, BSD for abelian varieties over number fields, Dec 25 2026, actual TeX](https://github.com/openai/math/blob/main/preprints/The-Birch-and-Swinnerton-Dyer-conjecture-for-abelian-varieties-over-number-fields-December-25-2026/build/main.tex), Theorem 1.1, and [Synthetic arithmetic cohomology IV, actual TeX](https://github.com/openai/math/blob/main/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026/build/main.tex), Global logarithmic derivative, Quadratic growth and global factorization, equation (recentered), and Estimation from finite Euler data. The latter algorithm explicitly does not certify a starting cutoff. The new observation below reduces the analytic seed bound to two *one-sided* pole budgets, requiring neither pole locations nor separation between positive-residue near-center atoms. It is conditional on the indicated source analytic statements; it does not prove them, nor supply effective constants not given there.

## 1. Exact fixed-radius seed envelope

By restriction of scalars write A/Q of dimension g (so for A/K use g=[K:Q]dim A). Put L(z)=L(A,1+z), P=log|L|, Q=L'/L, and L(z)=z^r u(z) near zero. The cited continuation theorem gives Q meromorphic with real residues b_lambda on simple poles, no poles in Re z>0 (combine the zero-free right half-plane of the later BSD theorem with the global log-derivative theorem), and central residue r. The quadratic growth theorem gives total absolute residue mass O_A(R^2). Suppose a number C>=1 is supplied such that
```
sum_{|lambda|<=R} |b_lambda| <= C R^2       for all R>=1.
```
Define the *negative central logarithmic mass*
```
Jminus = sum_{0<|lambda|<1, b_lambda<0} |b_lambda| log(1/|lambda|).
```
It is finite for an individual A by discreteness; no effectiveness is implied by finiteness. Then the source's exact canonical expansion implies
```
log|u(0)| <= 16g + r + 260 C + Jminus.
```
We use all poles in the estimate, including fractional residues allowed by the source, and never assume global meromorphic continuation of L itself.

Proof: recenter at a=2 with genus m=2, using the exact equation (recentered), not the large-H asymptotic. Write E_2(w)=(1-w)exp(w+w^2/2). On taking real parts and subtracting the central term r log|z| and then letting z=0, we obtain precisely
```
log|u(0)| = Re T_{2,2}(0) + r(3/2-log 2)
           + sum_{lambda!=0} b_lambda K(lambda),
K(lambda)=log|E_2(2/(2-lambda))|.
```
T is the degree-two Taylor polynomial of the Euler logarithm at a. On the absolute convergence line its coefficient bound is elementary: at any prime, |τ_{p,j}|<=2g p^(j/2), and each prime power occurs once. Thus the triangle inequality on the three Taylor terms gives
```
|T_{2,2}(0)| <= 2g sum_{n>=2} n^(-5/2)[1+2log n+2(log n)^2]
             <= 14g <16g.
```
For the last bound use log n<=sqrt(n) and integrate each of n^(-5/2), n^(-2), n^(-3/2) from 1 to infinity. The central correction is less than r.

If |lambda|>=1, let w=2/(2-lambda). Re lambda<=0 implies |w|<=2/sqrt(5)<9/10 and |w|<=2/|lambda|. Expansion of log E_2 then gives |K(lambda)|<=|w|^3/[3(1-|w|)]<=4|w|^3<=32/|lambda|^3. Grouping poles in shells 2^j<=|lambda|<2^(j+1), j>=0, costs at most 32*4 C sum_j 2^(-j)=256C.
For 0<|lambda|<1, use the exact expression
```
K(lambda)=log|lambda|-log|2-lambda|+Re(w+w^2/2).
```
Since 2<=|2-lambda|<=3 and |w|<=1, the last two terms have absolute value <3. Hence b_lambda K(lambda) <=3|b_lambda| + (-b_lambda)_+ log(1/|lambda|). The small-disk mass is at most C. Adding the two shells gives 259C, and our 260C cap follows.

Consequences:
- If noncentral residues inside the unit disk are nonnegative, there is NO need for an effective nearest-zero distance. Positive zeros arbitrarily close to zero decrease the central modulus, so they cannot enlarge the regulator upper bound.
- More generally if negative-residue poles have |lambda|>=delta_- with 0<delta_-<=1, then Jminus<=C log(1/delta_-). Only a bound on this *negative* logarithmic mass is needed, not separation or individual location of all near poles.
- The proof makes the volume bound dependent on C and Jminus only. It is stronger for this purpose than demanding a certified Taylor/Padé stabilization index or a full bound on a central disk of L.

## 2. Sharp obstruction to omitting the signed near-pole mark

At any fixed integer r>=1 consider the analytic family
```
L_epsilon(z) = zeta(1+z+epsilon)/zeta(1+z)^r,   0<epsilon<1/4.
```
This is an analytic countermodel, NOT an abelian variety L-function. It has order r at zero and leading coefficient zeta(1+epsilon)~1/epsilon. Its logarithmic derivative has simple poles with integer residues in Re z<=0, uniformly bounded quadratic absolute mass (use the classical zero count for zeta, and translate by epsilon), and uniform bounds far into the absolute convergence half-plane. All these qualitative spectral properties hold uniformly while the leading coefficient grows without bound. The pole at -epsilon has residue -1, contributing exactly log(1/epsilon) to Jminus (up to the other bounded local terms). This shows why a pole-mass cap even if effective, and the right-half-plane Euler bound even if uniform, do not by themselves give the desired central upper bound. We do not assume this virtual Euler product has the precise abelian local factors; it only separates the analytic hypotheses being used in the inequality.

## 3. Arithmetic consequence for the two seeds

The [higher-rank BSD seed estimate](https://github.com/eliottcassidy2000/each-problem/commit/87b60e4aa5f599e6df9d1c0478032b5ec714c82c) and the [exact Eisenstein rank-two lattice](https://github.com/eliottcassidy2000/each-problem/commit/d1c14026e718bb49d6bbdc69955cf06d3cec50d3) reduce one non-torsion point in each final twist to an upper regulator bound. The present inequality supplies the central leading coefficient input U=exp(16g+r+260C+Jminus) from the stated two budgets. In integer primitive-recursive arithmetic we may replace exp by powers of 3 and logarithms by any rational upper bounds; if delta_- is known use 1/delta_- itself in place of its logarithm. Combined with a period lower bound, torsion cap, polarization degree and a physical coordinate/height comparison, this produces a bounded seed search and then the supplied-seed PR saturation and coprime-cycle descent. The qualitative paper establishes existence of some C and finite Jminus, NOT primitive-recursively bounded values in the input equations.

Three archive lenses: [signed Frobenius clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) distinguish signed effects that a total count misses; [pole/denominator height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguish an exact boundary from a residue grid; [rooted trace/first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates retaining the defective sector. These are connections, not theorem dependencies.

Next precise analytic target: extract a PR bound for C from the actual synthetic finite-depth projector proof, and bound Jminus by integrality/holomorphy or a one-sided central zero/pole theorem. This is substantially less than reconstructing the entire pole spectrum at a certified cutoff and does not require a global functional equation. Neither bound is established here.

Independent comparison: [Gauss's fixed disk Green identity](https://github.com/eliottcassidy2000/each-problem/commit/328d8023c1315cff8a133f6955a4b66798bf7164) prices the same negative curvature with a dyadic count, using a synthetic determinant L1 pivot budget on a small disk. The present global expansion replaces the L1 pivot budget by quadratic residue mass plus the explicit absolute-convergence Euler Taylor bound, and the two approaches agree about the missing signed near-center logarithmic datum.
