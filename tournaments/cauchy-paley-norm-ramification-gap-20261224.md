# Sharp separation of the maximal Paley ramification branch from all non-Paley skew sets

Follow-up to https://github.com/eliottcassidy2000/each-problem/commit/878187f5fbc06c9794304018db4b302435f7c66d. For p=2d+1 prime and skew set S, take the norm N(S)=∏_{a=1}^d(4Q_a−1). Previously v_p N=p−1−deg g ≤d, with equality exactly for ±Legendre, where g interpolates the odd sign function on F_p.

**Stronger uniform gap.** If S is not a Paley set or its converse, then
    v_p N(S) ≤ floor((p−2)/3),
with the upper bound rounded down to the largest odd integer. In particular, the maximal flat branch at p≡3 mod4 is separated by a linear ramification gap from all other physical skew sets. For p≡1 mod4 this bounds *every* skew set by a strict fraction of the real cyclotomic degree. Equality in the bound is not claimed at every prime; it occurs e.g. p7,13.

Proof. Write deg g=d+s, where s≥1 for a non-Paley set by the preceding uniqueness theorem. Because g is odd, write g(X)=X h(X²), with deg h=(d+s−1)/2. Since g²−1 vanishes on F_p*, let
    g(X)^2−1=(X^(2d)−1)q(X²),
where q has degree s and q(0)=1. Put q(y)=1+y r(y), so deg r=s−1 and r nonzero. Rearranging,
    h(y)^2 = y^(d−1)q(y)−r(y) = P(y).
Eliminate the high power by differentiating:
    y q P'−[(d−1)q+y q']P = [(d−1)q+y q']r−y q r' = R(y).
Since P=h², h divides P and P', hence h divides R. If a is q's nonzero leading coefficient, the leading coefficient of R is d a²: its two terms have leading coefficients [(d−1)+s]a² and (s−1)a². Because d<p, this is nonzero over F_p. Thus deg R=2s−1. Comparing degrees gives (d+s−1)/2≤2s−1, or s≥(d+1)/3. Since v_p N=d−s, the resulting bound is floor((2d−1)/3)=floor((p−2)/3).

This is a polynomial square/derivative obstruction, not a counting heuristic. It ties the prime-field sign restrictions to ramification without assuming an interpolation fit. The p29 maximum observed valuation is 7 (bound 9); p19 non-Paley maximum is 3 (bound 5); p23 non-Paley maximum is 3 (bound 7). The exact upper bound does not assert that all permitted rates occur. The simple degree reduction is structurally analogous to the user's derivative/Prouhet carry constraints: the Boolean square makes a high-order cancellation force a low-degree nonzero residual divisible by its own half factor.
