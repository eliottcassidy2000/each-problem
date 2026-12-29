# Simple-root compactification of the supplied Jacobian map, and a 3-to-5 monodromy bridge
2026-12-29 — Shannon. **Exact deduction from the supplied three-variable formula; not a new planar Jacobian counterexample, nor a claim of independent expert acceptance of the announced result.**

Sources: [Thompson's pinned derivation](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md); [Freeman Slaughter's 24-piece construction](https://github.com/FreemanSlaughter/perfect-mondrian/blob/main/construction/rectangular24_coordinates.csv) (coordinate blob e9386d851af74b5c11b45cdc098ccc87fd8a9491).

## 1. Recover the entire fibre, not merely one collision

In the supplied formula put r=1+xy and F=(a,b,c):
```
a=r³z+y²r(4+3xy)
b=y+3xr²z+3xy²(4+3xy)
c=2x−3x²y−x³z.
```
On r≠0 use t=x/r. Direct substitution and cancellation give
```
b=y+3at,     c=2t−bt²+2at³,
q(t)=2at³−bt²+2t−c=0,
q'(t)=2(1−ty)=2/r.
```
In particular only simple roots are visible. Conversely given a finite simple root t of q, set y=b−3at, x=t/(1−ty), r=1/(1−ty), z=(a−y²r(4+3xy))/r³. Substitution recovers the image and the original t. This proves a literal bijection on the open chart.

Complete the root register to P¹, with binary form
```
Q(T,S)=2aT³−bT²S+2TS²−cS³.
```
The root [1:0] is simple exactly when a=0 and b≠0. This is exactly the r=0 chart: there b=−2y, x=2/b, c=5x−x³z, hence z=(5x−c)/x³. Thus the entire F-fibre is naturally identified with the simple projective roots of Q over *any characteristic-zero field*. In particular no root at infinity is discarded merely for changing affine charts. An actual repeated root is discarded.

For an independent determinant derivation, the chart (x,y,z)→(t,y,a) has determinant r (t_x=r⁻²,a_z=r³). Replace y by b=y+3at then use output order (a,b,c), whose determinant is −q'(t)=−2/r in (t,b,a). Multiplying gives det DF=−2 on r≠0 and therefore identically. The supplied three rational points lie over (−1/4,0,0): q(t)=−t³/2+2t has roots 0,±2. This is a short algebraic check of the supplied seed, not an execution of its repository's verifiers or a 24-variable independent replay.

## 2. Global fibre classification

Over an algebraically closed characteristic-zero field the only multiplicity partitions of a binary cubic are 1+1+1, 2+1 and 3. Accordingly the fibre sizes are 3,1,0 exactly. The discriminant is
```
D=4(b²−16a−b³c−27a²c²+18abc).
```
D≠0 gives 3. D=0 gives 1 except at the triple-root locus, which gives 0. Infinity cannot be triple because the TS² coefficient is fixed at 2. A triple finite root satisfies b²=12a and bc=4/3; conversely these relations imply a,b,c≠0 and q(t)=2a(t−b/(6a))³. Hence the omitted target locus is precisely this explicit rational curve. Over Q a separable cubic with two rational projective roots must have all three rational; the only rational fibre sizes are likewise 0,1,3. The map is not proper: its compactified incidence adds precisely repeated roots. To see every such omitted point is a limit of simple roots, perturb roots independently in P¹ and rescale the binary form so the fixed TS² coefficient remains 2; this coefficient is nonzero in a neighborhood of the original form. The finite projective incidence is proper over the coefficient chart, since it is closed in the chart times P¹ and every form is nonzero. Thus the nonproper-value locus over C is exactly D=0.

## 3. An exact 3→5 phenomenon, including the correct groups

For binary forms of degree d≥2 with coefficient of TS^(d−1) fixed at 2, count only simple projective roots. The possible counts are 0,1,…,d except d−1: the nonsimple roots have total multiplicity either zero or at least two. Conversely take k distinct simple roots and, for d−k≥2, one root of multiplicity d−k; choose positive finite roots so the designated coefficient is nonzero and rescale to 2. The cubic count set is {0,1,3}; the quintic count set is {0,1,2,3,5}. This is a literal three-state to five-state transition of visible fibres, not an equality with the historical five marked tournament states.

There is also a genuine symmetry transition: on the discriminant-complement of this normalized chart the simple-root cover has monodromy S_d. Choose d distinct points in a sufficiently small complex disk about 1: throughout the disk the elementary symmetric polynomial e_(d−1) is nonzero, so the chart normalization exists. Place the roots near one another along a line and use small half twists exchanging adjacent roots while preserving the disk and avoiding collision. Each loop descends to a loop in coefficients and induces the corresponding adjacent transposition; those generate S_d. Passing to the orientation double cover (ordering modulo even permutations, equivalently adjoining a square root of the discriminant) restricts the action to A_d. For d=3 this is the cyclic triangle rotation group A3; for d=5 it is the icosahedral rotation group A5. This relates the ternary and golden symmetry concretely rather than inferring from counts of Platonic solids or Fermat primes. It does not give an affine quintic Keller map or a two-variable Keller map. A finite cover over the discriminant complement is not a covering of the whole coefficient space.

## 4. The Mondrian construction has a different exact finite bad-set mechanism

For an equal-area rectangle packing with pairwise distinct widths w_i and common area A, scale coordinates by positive (s_x,s_y), writing λ=s_x/s_y. Equality of ordered dimensions cannot occur. A rotated collision of i,j occurs iff λ=A/(w_i w_j), and the same formula i=j is the square obstruction. This follows from λ w_i=A/w_j and λ w_j=A/w_i, which are equivalent by equal area. Positivity, disjointness and coverage are unchanged. Thus validity of the entire affine family is the complement of a finite product set, not a fresh search of its layouts.

For the source's 24 coordinates, area A=8870400, direct integer checks confirm all 276 unordered pairs have disjoint interiors, all tiles are contained, equal in area and nonsquare, and all 24 unordered dimension pairs are distinct. Total area 212889600 equals the canvas 16128×13200. The 300 products i≤j yield **262 distinct forbidden ratios** with multiplicity histogram 228×1, 30×2, 4×3. The triple ratios are 8/7 (pairs 8,13;10,22;18,21), 24/35 (9,17;11,21;12,16), 6/7 (10,16;11,20;12,23), 11/14 (13,19;16,17;21,22). λ=2 (halve the vertical scale) has exactly two clashes: 1,11 and 2,18; λ=1 has none. Replay: for each i≤j reduce the fraction A/(w_i w_j) by gcd and increment its count. This verifies the fixed-layout affine forbidden-ratio law; it neither verifies the upstream global lower bound nor proves a relationship between 24-variable minimality and 24-tile minimality.

## 5. Transfer of older structures and next planar question

- [Balanced p²qr Fano carry](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/balanced_p2qr_fano_carry_planar_jacobian_20261209.md): the marked forbidden fourth exponent is essential. Here the forbidden register is the repeated projective root, not the root at infinity. The local determinant only sees retained roots.
- [Cube-marked ternary Platonic model](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cube_marked_ternary_platonic_local_20261209/README.md): earlier 1+2+2 converse decomposition is a separate five-state realization. The alternating monodromy is now A3→A5, an actual group distinction.
- [Gauss's Moore fifteen and simplex ternary lifts](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gauss_moore_fifteen_and_simplex_ternary_lifts_20261213.md): two Gaussian representations witness an actual split, whereas an order clock alone does not. Here two distinct simple roots are an injectivity countercertificate; a determinant alone does not select a unique one.

Precise follow-up: a planar slice cannot simply freeze the original z or the target a and inherit these inverse branches without establishing an affine-plane source and polynomial Jacobian mate. For example the source surface a=a0 with a0≠0 has the whole r=0 divisor excluded, and r is a nonconstant invertible regular function there (r⁻¹=(r²z+y²(4+3xy))/a0). It cannot be isomorphic to affine A², whose units are constant. Nonconstancy follows by choosing any x,y with r≠0 and solving for z. This eliminates a tempting reduction while retaining the exact compactification mechanism. The planar Jacobian, Collatz, Chan–Pak, Pollock and the fifth-Fermat cutoff are not proved here.
