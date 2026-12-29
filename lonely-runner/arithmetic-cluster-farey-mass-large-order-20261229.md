# Exact all-clearance arithmetic-cluster mass and large-order correction

Let A_m(b) be the mass of pairs (X,Y) uniform on the two-torus for which all m phases X+jY, j=0,...,m−1, avoid a fixed circular interval of length b, 0<b<1. This is the two-phase model in the [exact 14-sheet study](https://github.com/eliottcassidy2000/each-problem/commit/021a4460f022017954619e8541b1ef79a15bdf23). Its older divisor formula assumed (m−1)b<1.

For a fixed Y the available X mass equals the sum of (gap−b)_+ over the circular gaps of {jY}. On a Farey cell a/q<Y<c/r of order m−1, put U=qY−a and V=c−rY. The usual [three-gap description](https://www.mathstat.dal.ca/FQ/Scanned/28-3/vanravenstein.pdf#page=3) gives m−q copies of U, m−r copies of V, and q+r−m copies of U+V. An elementary verification uses proposed next-index steps +q on i<m−q, −r on i≥r, and +q−r in between. These form a permutation and all their positive circular lengths sum to rU+qV=1, so the permutation is the genuine cyclic successor: every cycle winds a positive integer number of times, and the entire length is one.

Integrate the piecewise-linear positive-part expressions over the cell. The integrals are exact: the cell length is 1/(qr), the endpoint pairs of U,V,U+V are respectively (0,1/r), (1/q,0), (1/q,1/r). Thus an arbitrary clearance is handled without inclusion–exclusion and without the small-span assumption.

## Uniformly bounded sum at large m

Write Q=max{q≥1:q b<1}; if the strict cutoff coincides with a reciprocal integer, that denominator contributes zero, so it can be excluded. For m≥2Q+1, any contributing cell has exactly one denominator q≤Q; the other r lies in [m−q,m−1]. By symmetry count only those cells with q on the left, then double. Each r in this range coprime to q occurs once (including q=1). For d=1/q−b the left-cell integrated mass is

d²/2 * [(m−r)/r +(q+r−m)/(r−q)] = d² q(2r−m)/(2r(r−q)).

The reason is that U never reaches b, while V and U+V cross b once and start at 1/q. If r=1/b at the right endpoint, the same positive-part formula holds. Therefore
```
A_m(b) = sum_{q=1..Q} sum_{m-q<=r<m, gcd(q,r)=1}
           (1/q-b)^2 * q*(2*r-m)/(r*(r-q)).
```
This is a bounded number of fractions for fixed b, independent of m. Here the condition m≥2Q+1 ensures r>Q and r>q.

Put j=m−r. Expansion gives
```
A_m(b)=C1(b)/m + C2(b)/m² + C3(m,b)/m³ + O_b(m⁻⁴)
C1 = Σ_q φ(q) q (1/q−b)²
C2 = Σ_q φ(q) q² (1/q−b)²
C3 = Σ_q Σ_{1≤j≤q, gcd(m−j,q)=1} q(q²+qj−j²)(1/q−b)² .
```
At clearance 1/14, b=1/7, the first two coefficients are 48/35 and 129/49. The third is periodic modulo 60 and nonconstant: C3(0)=411/49 and C3(1)=1899/245. Exact masses at m=13,14 are 8599/67914 and 255833/2207205. The asymptotic polynomial decay is therefore very different from the independent-phase value (1−b)^m.

## Physical approximation

The actual speed family 1+jL has phases (t,Lt) fed into the same model. Write t=(k+Y)/L with k uniform on {0,...,L−1} and Y uniform independent. Couple with X=(k+V)/L for independent uniform V, so (X,Y) is Haar and the displacement of the common coordinate is at most 1/L. A success indicator can differ only within 1/L of one of the two band endpoints on some Haar phase; the absolute probability error is at most 4m/L. In particular the expansion through the periodic third coefficient transfers when L≫m⁴. This is a shared-phase arithmetic-progression theorem, not an unrestricted runner result or an extremality claim.
