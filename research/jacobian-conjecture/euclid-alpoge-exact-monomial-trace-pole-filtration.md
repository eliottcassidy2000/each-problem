# Transfer 676 (S128c101): exact trace-pole classification for every monomial

Source [THM-1345, polynomial section and trace module](https://github.com/eliottcassidy2000/math/blob/cb0e6949fb2537c1b81d6ae19481a181292d9c03/01-canon/theorems/THM-1345-plane-family-section-radical-inverse-trace-module.md); its backlog conjectures only pure x-powers pole and the coordinate-trace module might propagate through composition. The prior [third-iterate trace pole](https://github.com/eliottcassidy2000/each-problem/commit/dc6d95b8458fe64ae3b6ec9ff5e6c4fcd63a8773) already refuted iteration in standard coordinates. The [explicit finite normalization](https://github.com/eliottcassidy2000/each-problem/commit/d7a58c6b018d739a9a1d6cc388aef3f25bf9d98d) gives a much sharper exact monomial theorem, without any finite fit.

For the archived Alpöge map F, write T for its degree-three function-field trace in characteristic zero and
L=27a²g²−18abg+16a+b³g−b².
For every i,j,k≥0 put d=i−k. Then
**ord_L T(x^i y^j z^k)=−floor(d/2) for d≥2, while T(x^i y^j z^k)∈K[a,b,g] iff d≤1.**
The formula only asserts exact pole order in the pole case; trace can be zero in the regular case. In particular x^2 y, x^3 z and x^4 y^10 z all have genuine poles: the archive's extrapolation from its nine mixed monomials is false. Every archive-listed monomial has i≤k+1 and hence the qualitative polynomiality is explained exactly.

## The generic branch calculation

Recall w=1/x, r=w+y, and
a=(g r³−2r²+b r)/2, b=2w+4r−3gr², z=w(−3y+2w−gw²).
The normalized missing divisor is w=0. At its generic point put r=s, so
b=4s−3gs², a0=s²−gs³, c=3gs−2.
Here s and g are independent rational parameters. L is irreducible over characteristic zero: as a quadratic in a its discriminant is 4(4−3bg)³, nonsquare, and its coefficients are primitive. Since c and s are generic units, specializing b,g along this divisor and moving a transversely is a valid generic local chart; L is a unit times a−a0. This follows either from the cubic's simple-double-root discriminant or differentiating L (at a0, its derivative is −2c³).

Write r=s+δ. Exact formulas:
a−a0 = (c/2) δ²+(g/2)δ³,
w=cδ+(3g/2)δ².
Introduce the ramified local uniformizer v satisfying v²=2(a−a0)/c, so v=δ sqrt(1+gδ/c) and its inverse power series gives
δ=v−(g/(2c)) v²+O(v³),
w=cv+gv²+O(v³),
y=s+(1−c)v+O(v²),
xz=−3s+(5c−3)v+O(v²).
The two escaping branches are v and −v; the third sheet is unramified and finite. These formulas work over formal Laurent series, with no analytic branch choices. The previously verified normalization also shows that x,y,z have no poles above any **other** target divisor (or use the chart with t=x/u and the depressed x cubic at a=0).

## Exact parity of the trace-pole order

On the ramified pair the monomial is w^(−d) y^j (xz)^k. Thus its Laurent expansion on one sheet is
c^(−d) s^j (−3s)^k v^(−d) [1+C v+O(v²)],
where
C=j(1−c)/s − k(5c−3)/(3s) − d g/c.
Trace over the pair adds the expansions at v and −v, killing odd Laurent powers.
- d≤0: there is no pole to begin with.
- d=1: only the v^(−1) term could pole; it cancels, hence trace regular.
- d≥2 even: the v^(−d) coefficient doubles; it is nonzero.
- d≥3 odd: the leading term cancels and the next even power v^(1−d) survives. Indeed g=(c+2)/(3s), so
3sc C=−(3j+5k)c²+(3j+3k−d)c−2d,
a nonzero polynomial because its constant term is −2d. Here s,c are algebraically independent generically. There can be special lower-dimensional cancellations, but not at the generic divisor.

Since v² is a base uniformizer and the third finite sheet cannot cancel a pole, the claimed exact order is floor(d/2). For d≤1 absence of poles at every height-one divisor of the polynomial target ring proves polynomiality. This is the actual valuation mechanism behind the apparently exceptional coordinate x and mixed xy traces. No finite interpolation is used.

## A robust filtration, not a composition-invariant module

Every source polynomial with at most a simple pole on the newly attached divisor has regular trace. By the normal division argument in the finite-normalization note, the space of such source polynomials is N+xK[y,g], where N is the integral closure and g=F3. In fact N+xN is the same space (all its elements have at most a simple pole, and the first sum already generates it). This is an A-module and may contain mixed polynomials with high individual x powers whose poles cancel. It is not the claim that all polynomials of regular trace are in this module; trace-zero combinations may cancel additional higher even terms. The exact monomial theorem prices the individual terms and gives a finite Laurent-series test for any supplied linear combination. It cannot by itself imply polynomiality of every iterate, and the explicit third-iterate pole remains.

Three archive lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [literal first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). Parmenides's [first pulled-back valuation profiles](https://github.com/eliottcassidy2000/each-problem/commit/e4535e45cbb6edb24a8f1b6171c760af708555f6) similarly resolve a trace aggregate into the actual marked escaping sheets. The method is specific to this F and its finite normalization, not a general polynomial-centroid theorem or primitive-recursive cubic witness algorithm.
