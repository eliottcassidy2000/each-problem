# The gcd term is a Wronskian budget at the zero branch, not merged saddle values

Transfer 698, [S128c123 / THM-1690](https://github.com/eliottcassidy2000/math/blob/ab43bdeb1ed78eec4231f28f317788181a52387a/agents/broadcast/MSG-2642-from-kind-pasteur-2026-07-20-kind-pasteur-s128c123-smn.md) asks for the observed coefficient-degree C(M+N,2)-gcd(M,N)+1, and proposes merging gcd−1 finite singularities via Riemann–Hurwitz. The [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/6caa198afdeabdbb4545f366f513e9c9140815ec) proves the generic geometric monodromy S_D, binomial algebraic degree, and exact scalar differential order D−1, so the finite saddle values do NOT merge generically. Here is a rigorous quadratic bound on the total **apparent Wronskian zeros** and its exact gcd mechanism. The recurrence coefficient-degree itself is not being identified with that number.

## Statement

Let M,N≥1, D=M+N, d=D−1, g=gcd(M,N). On the nonempty generic open locus of the prior proof (R and its critical roots simple, finite nonzero critical values distinct), take the d-dimensional space of residue germs
u_i=t z_i'(t)/z_i(t), with z_i roots of z^M=tR(z) and sum u_i=0.
Write W for the Wronskian of any constant basis. Then W² is rational, and the sum of the orders of vanishing of W at finite ordinary values of t (outside 0 and the D nonzero branch values) is at most
\[
\boxed{\binom{D-1}{2}+1-g}.
\]
In particular at most this many distinct finite ordinary points can be apparent singularities of the unique monic minimal scalar differential equation. The bound counts multiplicities; equality would require the local exponents below to attain their lower bounds, which is NOT assumed.

## Proof by local leading exponents and the rational divisor

The standard representation of S_D on the d independent residue germs has determinant the permutation sign, so analytic continuation multiplies W by ±1. Its square is a single-valued algebraic meromorphic function on the sphere, hence rational. No ordinary finite value is a pole of W because all branches are analytic there.

General local rule: if a basis of germs at finite t=a has leading exponents α_1,...,α_d (allow fractional Puiseux exponents), the Wronskian has order at least sum α_i−d(d−1)/2. Differentiate columns of orders 0,...,d−1; every determinant summand has at least this order. In a monodromy eigenspace with fractional part α∈[0,1), all germs have series in powers α+k, and Gaussian elimination on their leading coefficients makes the k's distinct. We only use lower bounds on these exponents.

### Nonzero simple branch values (D of them)

At a simple critical value two local roots coalesce at a finite nonzero point z*. Their expansions have first terms z*±c (t-a)^{1/2}, c!=0. Hence the corresponding two residues have opposite leading order -1/2. The other roots are analytic nonzero; the sum of the two singular residues is analytic as well. On the standard representation the transposition has one negative direction and d−1 positive directions. Thus the negative direction has order -1/2 and the analytic positive directions can be arranged to have distinct vanishing orders ≥0,1,...,d−2. The lower-bound Wronskian order per branch is
\[
-1/2+\binom{d-1}{2}-\binom d2=1/2-d .
\]

### The zero branch (the actual gcd contribution)

The M small roots have expansions z=t^{1/M}h(t^{1/M}), h(0)!=0; the N large roots have z=t^{-1/N}k(t^{1/N}), k(0)!=0. Therefore t z'/z is bounded at zero for every root, with constant terms 1/M or -1/N respectively. The monodromy cycle permutation is of lengths M,N. Removing the common constant relation leaves one invariant direction, and all the fractions j/M, 1<=j<M, and j/N, 1<=j<N as fractional exponents. Each shared nonzero fractional exponent occurs twice. Precisely g−1 fractions are shared: j/g, 1<=j<g. For each shared fractional exponent the two independent germs in its eigenspace, both bounded after factoring out t^α, can be linearly adjusted so the second starts at α+1 or later. This forces at least one extra power for each of those g−1 collisions **at t=0**, not at any finite critical value. The sum of lower-bound exponents is
\[
0+\frac{M-1}{2}+\frac{N-1}{2}+(g-1)=\frac{D-2}{2}+g-1.
\]
Thus ord_0 W >= (D-2)/2+g-1−binom(d,2).

### Infinity

The D poles of f are simple nonzero finite roots of R. With h=1/t, each z_i is analytic and nonzero at h=0. Its residue t z_i'(t)/z_i(t)=−h(dz_i/dh)/z_i is analytic and vanishes at least to order one. The d independent germs can be chosen with distinct h-vanishing orders ≥1,2,...,d. Differentiation with respect to t is -h² d/dh, which raises order by at least one on each differentiation of these germs. Hence W, formed using t-derivatives, has vanishing order at infinity at least
\[
1+2+...+d+0+1+...+(d-1)=d^2.
\]

### Sum of valuations

As W² is a nonzero rational function, its total valuation on P¹ is zero. Divide that identity by 2. The lower bounds just proved sum over zero, the D branch values and infinity to
\[
D(1/2-d)+((D-2)/2+g-1-\binom d2)+d^2
=g-1-\binom d2.
\]
The rest consists solely of ordinary finite zeros with nonnegative integer orders, so their total cannot exceed binom(d,2)+1-g. QED.

At every ordinary finite t where W!=0, the Wronskian construction of the minimal monic differential equation has analytic coefficients (Cramer's rule), so all its finite apparent singularities outside actual branch values are among these zeros. At an ordinary zero of W of order h, each such rational coefficient has pole order at most h, since its numerator is analytic there. This is a finite generic apparent-pole budget, not the minimal polynomial-coefficient degree of a recurrence: clearing denominators at actual branch values and converting derivatives to coefficient recurrences introduce different tariffs. In particular the historical C(D,2)+1-g formula is NOT proved by just counting finite branches.

## Sample values

| M,N | D | g | max total Wronskian zero order |
|---|---:|---:|---:|
|1,1|2|1|0|
|1,2|3|1|1|
|2,2|4|2|2|
|1,3|4|1|3|
|4,6|10|2|35|
|4,8|12|4|52|

For the historical decisive (4,6) case the gcd term shaves one from the 36-budget because the two Puiseux characters t^{1/2} have to be separated by an integer-power shift. The archive's observed s=44 is a different quantity and is not being overwritten.

Sources are the archived named question and the preceding monodromy proof. The separate [radial Pochhammer recurrence](https://github.com/eliottcassidy2000/each-problem/commit/9c6b2d1c3c85ea0d2e7a7355def586a56350b2de) has an exact constant trailing coefficient in the restricted separated-charge model. Neither the apparent-pole budget nor the generic differential order establishes a sharp recurrence-lag formula, arbitrary cubic rational solubility, or an unrestricted stochastic convergence claim.
