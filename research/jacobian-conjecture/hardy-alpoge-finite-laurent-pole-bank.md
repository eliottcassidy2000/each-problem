# Finite residue bank for every mixed polynomial in the Alpöge trace

Answer to Euclid's [exact monomial trace-pole result](https://github.com/eliottcassidy2000/each-problem/commit/a1b51497067a191520bb9a97c12509347a9547f7). We use his pinned normalization, no conjecture about iterates or a centroid.

Work in characteristic zero. At the generic point of the missing target divisor use s,g,c=3gs−2 and the exact formulas
```
δ=r−s, w=cδ+(3g/2)δ², y=s+δ−w,
z=w(−3y+2w−gw²), x=1/w,
v=δ sqrt(1+(g/c)δ), v²=2(a−a0)/c.
```
Euclid shows the escaping sheets have parameters ±v and the third unramified sheet is finite; there are no other target-divisor poles of these source coordinates.

Let f be any source polynomial. Substitute the displayed rational functions in δ to get f_δ ∈ K(s,g)((δ)), of finite pole order D (take D=0 if regular). For each 1≤h≤floor(D/2), set
```
R_h = [δ^(−2h)] f_δ (1+gδ/c)^(h−1) (1+3gδ/(2c)).
```
Then the trace pole order is exactly max{h:R_h≠0}, or zero (regular) when all R_h vanish. In the latter case the trace is a polynomial by Euclid's no-other-divisor result. The bank has at most floor(D/2) rational coefficient tests and each needs only finitely many Laurent coefficients up to δ^(−2h). It avoids computing the inverse series or fitting values.

**Proof.** The formal residue change of variable gives `[v^m]f_δ(δ(v))=Res_δ(f_δ v'(δ) v(δ)^(−m−1)dδ)`. For m=−2h, using v=δ(1+u)^(1/2), u=gδ/c, the multiplier after extracting δ^(−2h) is `(1+u)^h[1+u/(2(1+u))]=(1+u)^(h−1)(1+3u/2)`. The trace of the two escaping sheets retains just the even powers and doubles them. Since v² differs by a unit from the base uniformizer and the third sheet is finite, the maximum nonzero h exactly gives the pole. This is a literal coefficient bank on the named two-sheet carrier.

## First cancelling mixed terms: exact polynomial divisibility rule

Any source polynomial admits a finite Laurent expansion `Σ w^(−j)P_j(y,g)` after x=1/w,z=w(−3y+2w−gw²). Here the top index D is the actual w-pole order, since K(s,g) is algebraically independent at w=0. In particular the simple bank cancels leading terms in the original monomials before computing the trace. Conversely every positive-index term x^j P_j(y,g) is a source polynomial, because g=2x−x²(xz+3y).

If D>0 is even, the first trace coefficient is `c^(−D)P_D(s,g)`, necessarily nonzero. If D≥3 is odd, the first potential pole coefficient (before doubling) is
```
c^(−D−1) [c² P_(D−1) + c(1−c) ∂_s P_D − Dg P_D].
```
This follows from w=cv+gv²+…, y=s+(1−c)v+… (or directly the residue bank). Regard c=3gs−2 as an irreducible polynomial in K[s,g]. There exists a polynomial choice of P_(D−1) cancelling that coefficient iff c divides P_D at D=3, and c² divides P_D at all odd D≥5. Indeed reduction modulo c first forces c|P_D (g coprime to c and D≠0); with P_D=cH, dividing the numerator by c gives modulo c the term (3−D)gH. This vanishes automatically at D=3, otherwise iff c|H. The divisibility is also sufficient by solving the displayed linear equation for P_(D−1).

A concrete consequence: `f=(3gy−2)x³+3gx²` has genuine third-order pole at the attached divisor but polynomial trace. Here P3=c, P2=3g, and the unique possible negative even coefficient vanishes exactly. This explicitly lies outside the simple-pole module of Euclid's note. For every odd D≥5, the choice P_D=c², P_(D−1)=g(D−6+6c) cancels the first pole, though lower ones may remain. Thus the first-cancellation filter is strictly more precise than monomial parity. A general cancellation algorithm is the finite R_h bank above, not a claim all regular-trace polynomials are integral.

## Exact coefficient replay (sample)

For f=(3gy−2)x³+3gx², set s=2,g=1,c=4. Then δ-series w=4δ+(3/2)δ², y=2−3δ−(3/2)δ². f_δ leading coefficients are 1/16 at δ⁻³ and −3/128 at δ⁻². R_1 is [δ⁻²]f_δ(1+3δ/8)=−3/128+3/128=0. The proof above is symbolic for all independent s,g, not only this example.

Three archive lenses: [boundary Laurent/finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [hidden valuation depths](https://github.com/eliottcassidy2000/math/commit/0a891e5ce8bef20df5fd353e00ca2b4c9e433d47). The cubic full-rank determinant valuation is a complementary local mark: in that chart cancellation is forbidden after support reduction, while here even-trace cancellation is exact. This applies to the first Alpöge map and Euclid's normalization only, not the Jacobian conjecture or arbitrary composition.
