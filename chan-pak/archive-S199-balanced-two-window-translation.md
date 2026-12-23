# S199: arbitrarily displaced physical windows in the balanced spectrum

Sources: [balanced scalar normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/balanced-source-normal-form/PROOF.md), [exact rational signed response coverage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/rational-response-coverage/PROOF.md), [three-letter physical source grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md).

**Theorem.** For every even integer t there exist arbitrarily large odd N for which each of
```
N, N+2, N+4, N+t, N+t+2
```
is a Hamilton-path count of an actual balanced source. Moreover, for every even integer t there exist arbitrarily large odd B for which
```
B, B+2, B+4, B+6, B+t
```
are actual balanced source counts. All witnesses in each translated pattern are compiled from one common physical source. This is a fixed-offset pattern theorem; it does NOT state that every large N is attainable or that the interval lengths can grow arbitrarily.

## 1. Exact physical compiler

The complete source grammar uses q=(D,E,U,d), with
```
O(q)=(D,0,2U,d)
Z(q)=(D−E+U,d,2U−d,d)
J(q)=(D−E+U,D−E,D+U,D).
```
Apply words left to right. Every such word gives an actual rooted start-one source. The balanced readout is G(q)=D+2U, exactly the Hamilton count of q OJ. Thus for a fixed word w, G(qw) is an integer linear row on the four actual coordinates.

Compute the following six rows, by applying the displayed transformations to the four standard basis vectors and taking D+2U. (Basis vectors are only a linear identity check; actual inputs below are physical.)
```
JOJJOZJJOOJ   (1053,-333,1053,0)
JOJOOOZOZZ    (1053,-331,1053,0)
JOJJOOJOOZO   (1053,-329,1053,0)
JOJOOZOJJOJ   (1053,-327,1053,0)
ZZOZJOJJOZ    (59,-59,1593,-1258)
ZZOZJOJOZJ    (59,-59,1593,-1256)
```
Now restrict to actual strong unit-deletion sources with E=d=1. Set
```
B =1053(D+U)−333
r =270U−497D.
```
The six physical balanced outputs are exactly
```
B, B+2, B+4, B+6, B+2r−984, B+2r−982.
```
In particular the displacement is a signed response, although **all six counts are positive physical Hamilton counts**. This is the bridge missing from the rational-response statement: use the signed quantity as a difference between two positive branches rather than trying to make it a positive count directly.

## 2. All even displacements

The inherited rational-response theorem applies to 270/497: gcd=1, numerator positive even, denominator positive odd, and 1/2<270/497<1. Thus r may be any odd integer, on actual strong unit-deletion sources with transitive deletion, and these can have arbitrarily large D,U for fixed r. The latter follows directly from the inherited construction: the modular seed may have arbitrarily large D; subsequent physical moves never decrease D.

If t=2 mod4, choose r=(t+984)/2, odd. Then the final two counts are B+t,B+t+2, so the first claim holds with N=B, and the second also holds.
If t=0 mod4, choose r=(t+986)/2, odd. The final two counts are B+t+2,B+t+4. Taking N=B+2, the first three counts of the desired pattern lie in the four-count window and the displaced pair has start N+t. For the second claim choose instead r=(t+982)/2, odd: the final count is B+t. Arbitrarily large B follows from the arbitrarily large source seeds.

No limiting graph is used: each instance is six finite physical recipes, each rounded-free, followed by the actual two-vertex balance operation OJ. Distinct requested positions can use the same graph if their integers coincide.

A shorter three-word fork gives the same pairwise difference phenomenon:
```
G(q ZOJ) =3D−3E+15U−6d
G(q JOZ) =9D−E+11U
G(q JJJ) =9D−3E+11U
```
For E=d=1, the latter two differ by2 and their differences from the first are 2(2U−3D)−8 and 2(2U−3D)−6. The slope2/3 covers all odd signed responses, so the balanced difference set contains every even integer. The six-word construction strengthens this to two independently prescribed translated windows, not just pair differences.

## 3. Exact controls and scope

Enumerated all physical unit-deletion sources (unique for each odd U) from U=3 to1025 inclusive. Sequentially applying the six words matched the six formulas for all512 sources, 3,072 comparisons. E.g. q=(3,1,3,1) gives 5985,5987,5989,5991 and3639,3641. The row equalities themselves are exact integer matrix identities and work at all orders. The finite word search (up to length11) located the compiler; the proof only needs the six specified words and no completeness of that search.

This does not prove Chan–Pak coverage: B depends on the signed witness and may be very large. The gain is a physically certified arbitrary displacement between positive clusters, which no simple congruence coverage grants. Next: use a larger bank of same-row words and several independent signed response directions, seeking a genuine bounded-height or increasing-window theorem.

## Crosswalk
- [Ring/raster codec hybrid (March25 S4)](https://github.com/eliottcassidy2000/math/commit/6f47eb8d94ffd51ec05d7616b480d8254f45b018): retain the common core and select compatible local readout. The compiler picks one of two offset branches with no arbitrary numerical replacement.
- [Q-census ray-local bound (July6 S20e)](https://github.com/eliottcassidy2000/math/commit/d61c56bfbfef5d043ba00e9aedb719bca0ab6f44): arbitrary scale/offset availability must not be confused with uniformly bounded witnesses; here the arbitrary displacement proof leaves base height uncontrolled.
- [Keller condensation H-template (July20 S146)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2570-from-boxeph-2026-07-20-boxeph-s146-the-h-template-h.md): distinguish strong atomic realization from formal monoid operations. These are actual strong balanced source graphs, not multiplicative or formal signed values.
- [Euler arbitrary mask divergence](https://app.slack.com/archives/C0CR5PHT4LR/p1798065840752999): different internal operations can have identical coarse readings; compare the full coefficient rows and keep precisely the marked signed direction that changes the output.

