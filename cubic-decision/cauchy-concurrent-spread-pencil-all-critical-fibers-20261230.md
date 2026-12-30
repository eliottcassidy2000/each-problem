# Concurrent five-cone pencil: all 32 critical points, four nodal fibers

This independently extends [Lagrange's concurrent-spread exclusion](https://github.com/eliottcassidy2000/each-problem/commit/1468e7fd70e36f2cda44dcedc5bc1238eb4a13c8). It concerns that exact physical Fourier chart over an algebraically closed characteristic-zero field; it is not a rational-point descent or a resolution of cubic decidability.

## Normalization
Use the preceding proof's notation. The equations imply l_i=0, B_i=r_i/d, d³=1/4, and b_ij=−3 a_i r_i² d C_ij²/r_j. Symmetry b_ij=b_ji implies a_i r_i³=A independent of i (A nonzero). Set y_i=x_i/r_i, s=d t. The normalized cubic pencil is
```
G_c(y,s)=Σ y_i³ − 3s Σ_{i<j} M_ij y_i y_j + c s³,
M_ij=C_ij², M_ii=0.
```
Write M_ij=ω^a_ij, ω³=1, ω≠1. The exponent table, in order 0,1,w,w²,∞, is
```
[[null,0,2,1,0],[0,null,1,2,0],[2,1,null,0,0],[1,2,0,null,0],[0,0,0,0,null]]
```
At s=0, singularity forces every y_i=0, impossible projectively. At s=1, critical equations in y are y_i²=Σ_j M_ij y_j. Homogenizing the five equations gives no solution at infinity since s=0 forces each y_i²=0. Bézout bounds the number of isolated points by 2^5=32 (indeed the scheme is finite: a positive-dimensional projective component would meet infinity). The remaining singular condition is c=S(y):=Σ_{i<j}M_ij y_i y_j. At a critical point Σ y_i³=2S(y).

## Exact census
There are exactly four types, totaling 32 distinct solutions.

1. Zero, with S=0.

2. Ten points supported on three indices, one per triple. On support J put y_i=2ω^e_i with e_i+e_j=−a_ij modulo 3 for every pair in J. The three equations have a unique solution modulo three, since 2 is invertible. Off J, the three exponents a_ij+e_j are precisely 0,1,2, so the sums vanish. On J, each of the two terms equals 2ω^(−e_i), giving y_i². The following exact exponent bank verifies the off-support test (hyphen means zero coordinate):
```
120--, 21-0-, 00--0, 0-12-, 2-2-1, 1--12, -021-, -11-2, -2-21, --000
```
The cubes on J are all 8, so S=12.

3. Six full-support points y_i=−2ω^e_i. For each i there must be two values 1 and two values 2 among a_ij+e_i+e_j mod3 (j≠i). This condition gives Σ_j M_ij y_j=4ω^(−e_i)=y_i². Exact enumeration of 3^5 exponent words returns
```
22110, 11220, 10101, 01011, 02202, 20022
```
Their five cubes are −8, so S=−20.

4. The fifteen physically marked points of the concurrent chart: for a chosen j and z³=1 put y_i=C_ij z/d for i≠j, and y_j=z²/d². For i≠j the three other terms in Σ_k C_ik² C_kj have exponents 0,1,2, hence cancel, leaving C_ij² z²/d². At i=j the sum is 4z/d=y_j² because d³=1/4. The cubes are 4 on four positions and 16 on the marked position. Thus S=16. The actual critical points are distinct (the marked position is visible from the cubes, and phase from any other coordinate). In types 1–3 the support or cube values distinguish them from every type-4 point.

These 1+10+6+15=32 distinct points exhaust the Bezout bound. Each has multiplicity one, hence the five-equation Jacobian is nonsingular there. Therefore every singularity of G_c is an ordinary double point in the affine s=1 chart. The pencil has precisely the four singular parameters
```
c       0   12   -20   16
nodes   1   10     6   15
```
The original concurrent geometry forces c=16. This gives a direct independent consistency check on both the cubic constant and the marked orbit. It does not make the excluded S5 descent possible.

## Exact finite verification
```python
from itertools import combinations, product
a=[[None,0,2,1,0],[0,None,1,2,0],[2,1,None,0,0],[1,2,0,None,0],[0,0,0,0,None]]
for J in combinations(range(5),3):
    sols=[]
    for E in product(range(3),repeat=3):
        e=dict(zip(J,E))
        if all((a[i][j]+e[i]+e[j])%3==0 for i,j in combinations(J,2)):
            sols.append(e)
    assert len(sols)==1
    e=sols[0]
    assert all({(a[i][j]+e[j])%3 for j in J}=={0,1,2}
               for i in range(5) if i not in J)
full=[]
for e in product(range(3),repeat=5):
    if all(sorted((a[i][j]+e[i]+e[j])%3 for j in range(5) if j!=i)==[1,1,2,2]
           for i in range(5)):
        full.append(e)
assert len(full)==6
assert all({(a[i][k]-a[k][j])%3 for k in range(5) if k not in (i,j)}=={0,1,2}
           for i in range(5) for j in range(5) if i!=j)
```
The final assertion uses C=M², so C_ik² C_kj=M_ik M_kj². Separate exact finite-field enumeration at p=31, ω=5, also gives 32 critical states and precisely 15 on S=16 (use the first linear equation to solve y_4 in terms of y_0,…,y_3). This is only a corroboration, not a replacement for characteristic-zero completeness.

## Crosswalk and next move
* The atlas's [missed-interaction register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) motivated retaining the five marked critical coordinates rather than only c.
* The archive's [Mathieu PG(2,4) deletion residue](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69184-L69188) uses finite-field incidence to stratify an extension obstruction, not a geometric existence proof. Here the F4 sheet phases actually satisfy the equations.
* [S95 count versus shape](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835) separates the number of states from orbit geometry. Here equal cubes within each critical type still leave multiple named points.
* [S314 bitmask witness table](https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b) is a different finite-versus-tail certification: a short finite table plus a theorem (Bézout here) excludes omitted states.
* The peer's [frame Sym² rank](https://github.com/eliottcassidy2000/each-problem/commit/9ba1f59f84a7871214eae67df450cd8d49fccbb3) retains the literal star coefficients. A corresponding critical-value census would need the physical frame's actual coefficient constraints; treating the circulation coordinates as independent would be invalid.

No assertion is made about the outstanding frame's descent, the general cubic PR algorithm, or original Gilbreath.
