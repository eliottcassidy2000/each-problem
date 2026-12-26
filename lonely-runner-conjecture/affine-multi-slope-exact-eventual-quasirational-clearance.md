# Exact eventual clearance for affine multi-slope runner families

2026-12-26. This answers the [affine multi-slope question](https://app.slack.com/archives/C0CR5PHT4LR/p1798306281102799): the shared two-phase register is enough not only for a limiting witness, but for an exact finite compiler, including imposed CRT restrictions on the affine parameter. It does not resolve the continuous optimization for all shape banks simultaneously.

Let fixed integers a_i,b_i give positive speeds v_i(N)=a_i N+b_i for sufficiently large positive integer N. Put
```
G(x,y)=min_i ||a_i x+b_i y||,    G∞=max on [0,1]² of G.
```
Then M(v(N))=max_y G({Ny},y), and 0≤G∞−M(v(N))≤(max_i |b_i|)/(2N). For the latter choose a maximizing (x*,y*) on the torus, keep x*, and choose y=(k+x*)/N closest to y* on the circle. Thus all fixed-shape strict torus witnesses transfer eventually.

More exactly, there is a computable period D such that on each residue class of N mod D the function M(v(N)) is **eventually a single rational function of N** of the form C or C−c/(dN+e), with rational coefficients. The compiler supplies the exact maximizing time as well. One does not need to sample the high-speed bank.

## Polytope proof and compiler

Use one bounded rational polytope in (x,y,r) for each possible integer strip tuple z:
```
0≤x,y≤1,    0≤r≤1/2,
z_i+r ≤ a_i x+b_i y ≤ z_i+1−r.
```
There are finitely many strips because the unit square is bounded. An actual trajectory restricts to slices Ny−x=k with k an integer. In each slice the maximum of r is attained at a vertex of the slice. A vertex is an original vertex or lies on an original edge: if its smallest original face has dimension ≥2 then cutting that face by one hyperplane leaves at least one local direction. Degenerate polytopes cause no problem if vertices and edges are both included.

For each edge endpoints A,B, project their values to k_A=Ny_A−x_A and k_B=Ny_B−x_B. The attainable k are exactly the integers in that interval. The intersection height r is affine in k, so choose the integer nearest to the projected endpoint with larger r, approaching it from inside the interval. If none is available omit the edge. If the edge lies on an integer slice, use its upper endpoint. The resulting value, when the projection is nonconstant, is
```
r_A − (r_A−r_B)·dist_inward(k_A,Z)/|k_B−k_A|,
```
where A is the endpoint chosen by height. Take the best among these and the integer-slice vertices. This gives both height and rational time y by interpolation.

Let D clear the denominators of all vertex y coordinates. Then every projected fractional endpoint (and hence its rounding loss) is constant on a residue class modulo D. Eventual edge availability and the sign of each affine projection width stabilize there; if the width is constant, availability is constant there already. Candidate heights are now the claimed fixed rational expressions, and comparing finitely many of them eventually selects a single expression on each class (compare numerator polynomials). If a sieve prescribes N≡r modulo M, use the common progression modulo lcm(D,M); no residue owner's label is discarded. The geometry is continuous; requiring the output time to have a separate bounded denominator would need extra constraints.

## A genuine parity split, including exact witnesses

For the three speeds (N,2N+1,3N+2), the limiting optimum is 1/2, realized on the torus at x=y=1/2. For odd N the three speeds are all odd and time 1/2 gives clearance 1/2. For even N≥2 the exact value is N/(2N+1), at t=1/2+1/(2N+1).

For the upper bound in the even case let the three phases differ from 1/2 by A,B,C in [−ε,ε]. To beat the proposed witness one would have ε<1/(4N+2)≤1/10, so the modular relations give C=2B−A and t=1/2+B−2A without a wrap ambiguity. Since N is even, N(B−2A)−A is a half-integer. But under |A|,|B|,|2B−A|≤ε, the absolute value of NB−(2N+1)A is at most (2N+1)ε: if B≤0 use A≥−ε for the upper bound; if B>0 use A≥2B−ε; use central symmetry for the lower bound. This forces ε≥1/(4N+2), a contradiction. Direct substitution verifies the stated time. Thus the shared limiting phase alone does not determine the finite optimum or even whether the limiting height is reached.

Three archive lenses: [tent-power overlap kernels](https://github.com/eliottcassidy2000/math/commit/80a5f765623b39a8558c479fe158031a70a0418b) motivate retaining all named tent slopes; [isothermal pentagon chart margins](https://github.com/eliottcassidy2000/math/commit/5e4f707b819e82cb270ed143934d8f1a1f33c2e1) separate an exact chart boundary from a favorable symmetric placement; [the skipped integer rung in the 2–3 algebra](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) prompts preserving the integer phase projection rather than a freely rounded relaxation.
