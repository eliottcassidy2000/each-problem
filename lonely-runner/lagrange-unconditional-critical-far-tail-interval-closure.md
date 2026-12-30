# Critical far-tail closure on every fixed interval, without a commensurability assumption

Let q>=2 and h=1/(2q). For every L in (0,1] there are effectively computable W(L,q) and epsilon(L,q)>0 such that, for **every** interval I of length L on the circle and every q positive integer speeds w_i>=W(L,q),
```
|{t in I : ||w_i t|| >= h for every i}| >= epsilon(L,q).
```
Speeds need not be distinct. The main case q=7, h=1/14 extends the peer [named pair/forest refund](https://github.com/eliottcassidy2000/each-problem/commit/e40037f2a68cbb32f98099b0d1d90638a73725f9) even when no edge has a large common divisor or small ratio. It closes the region of a fixed positive-length core and all seven tails sufficiently large. It is NOT a uniform result for shrinking core intervals, all mixed-speed cases, or unrestricted LRC. The constants below are effective but very large; no small numerical cutoff is claimed.

## 1. Why vanishing safety would force a single common rapid phase

Each marginal open danger set on I has mass at most 2h L+2h/w_i. If the safe mass is small, every named pair overlap is small, since the union bound with that single pair subtracted gives
```
|B_i cap B_j cap I| <= safe_mass + sum_i 2h/w_i <= safe_mass+1/W,
```
using q*2h=1. This elementary inequality is the critical threshold.

For a pair u,v, let f(x)=max(1-||x||/h,0), the periodic tent supported on the danger arc. Its absolutely convergent Fourier coefficients are c_0=h and c_k=h(sin(pi k h)/(pi k h))^2 for k!=0, nonnegative with sum 1. For integer K=ceil(32/h^3), the omitted total mass is at most 2/(hK)<=h^2/16. Truncation of the product has uniform error at most h^2/8. On any I, the normalized integral of exp(2pi i m t) has absolute value at most 1/(pi L |m|). Take M=ceil(4/(L h^2)). If all nonzero coefficient pairs |k|,|l|<=K give |ku+lv|>M, then the constant product contribution h^2 dominates the total oscillatory and truncation errors (<=h^2/4+h^2/8). The overlap is strictly larger than h^2 L/2.

Thus if W>M and safe_mass<=h^2 L/4 and also 1/W<h^2L/4, every pair must have a bounded integer relation. Anchor w_0 and select for every other i a relation
```
q_i w_i - p_i w_0 = c_i,  1<=p_i,q_i<=K,  |c_i|<=M.
```
Neither coefficient can be zero and they have opposite signs since w_i>M. This is a FINITE bank of marked relations, not just a gcd test.

Let D=lcm(q_i), choose r=w_0 mod D, and write w_0=D n+r. Then all w_i=a_i n+d_i, with a_0=D,d_0=r and a_i=p_i D/q_i>0, d_i=(p_i r+c_i)/q_i. Use only integral d_i. There are finitely many such integer (a,d) charts independent of n. Their common rapid phase is s=nt mod 1; crucially the individual offsets are d_i t, not arbitrary fixed circle phases.

## 2. Exact geometric obstruction to a critical tiling on a whole time interval

For a fixed chart define
```
G(t) = integral_0^1 1[ ||a_i s+d_i t|| >= h for every i ] ds.
```
Every individual danger set in s has measure 2h=1/q. If G(t)=0, these q open danger sets tile the circle up to their endpoints: any positive overlap would contradict total mass 1 and full coverage.

Exclude the finite set of t in [0,1] where a right endpoint of one phase strip and a left endpoint of another coincide modulo 1 despite distinct slopes d_i/a_i. Finiteness follows from the literal boundary lines
```
s=(j +/- h - d_i t)/a_i mod 1.
```
There are finitely many relevant j and circle translations on the compact square. For generic t, a tiling would require any right endpoint to be matched by a left endpoint of another strip. It cannot be the same strip because h<1/2. Matched slopes must be equal by our exclusion. But two strips of equal slope d_i/a_i have the common center s=-(d_i/a_i)t mod 1; their open danger sets then overlap on a positive-length neighborhood of that center. This contradicts the tiling. Thus G(t)>0 away from finitely many t in each chart. This argument needs neither universal strict LRC nor a common-factor lower bound.

The integral over any nondegenerate interval is therefore positive. G is periodic and continuous: for each fixed t the finitely many s-boundaries have measure zero, so dominated convergence applies. More explicitly G is rational piecewise affine in t because its interval endpoints are affine rational functions and change ordering only at their crossings. Hence min_{a in [0,1]} integral_a^(a+L) G(t)dt is positive. For rational L it is effectively computable from piecewise quadratic antiderivative differences, testing breakpoints and stationary points. The same is true over the finite chart bank. Denote this common positive minimum by delta.

## 3. Uniform return from the phase average

Partition I into complete n-period cells of length 1/n and at most two partial cells. For each complete cell choose its left endpoint t_*. Phases s=nt sweep the circle once on that cell. Replacing d_i t by d_i t_* can only change the indicator for i where ||a_i s+d_i t_*|| is within |d_i|/n of h. For uniform s the measure of this boundary band is at most 4|d_i|/n, because a_i is a nonzero integer. The same bound holds when comparing G(t) and G(t_*). Sum over cells, using L<=1, and charge the partial cells. The total discrepancy between actual safe mass and integrated G is at most
```
(8 sum_i |d_i| + 4)/n.
```
Take W sufficiently large that every chart realized by w_0>=W has n large enough to make this error <delta/2. Choose epsilon=min(h^2 L/4,delta/4). If actual safe mass were <=epsilon, the pair Fourier test forces a finite chart, but the phase average and error bound give actual mass >=delta/2, contradiction. All quantities are effective for rational L. For arbitrary real L>0 use a smaller positive rational length and monotonicity of interval inclusion. This proves the theorem.

For q=7 and a fixed core with any positive-length component this rules out counterexamples with all seven new runners above the computed threshold, regardless of their ratios. The proof does not give the unresolved cases where some speeds stay below the threshold and the safe component itself depends on growing speeds.

## Connections
- [Compactness and forest cover](https://github.com/eliottcassidy2000/abstract-structures/commit/bf29f5bec5b2dbde897bc8e9d4ac8c0f8cec530e) and its [global proof](https://github.com/eliottcassidy2000/each-problem/commit/9060c31b44a8e1fb4df5a4842b37fe42eca6140e) retain torus annihilators. The new local theorem is unconditional at the critical density: the affine offset lines themselves obstruct a tiling, not an assumed universal strict LRC.
- [Farey core tent and phase fence](https://github.com/eliottcassidy2000/abstract-structures/commit/2745c589dba070435b397a5d4c853d16c501756e) separates phase and endpoint discrepancy; the finite chart bank now forces the common phase when all pair overlaps are tiny.
- [Farey clearance mixture and boundary layer](https://github.com/eliottcassidy2000/abstract-structures/commit/0d78be9c8c2d7cca723eed93503e118dd653717c) keeps literal tents and physical chamber boundaries. Here the endpoint crossing bank produces a computable positive minimum without a statistical phase-independence assumption.
