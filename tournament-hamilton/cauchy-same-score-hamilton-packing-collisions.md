# Same named scores, Hamilton count and triangle count do not encode odd-cycle packing

Transfer 1456, archive [opus S11](https://github.com/eliottcassidy2000/math/commit/a2571c623cac5c21463f0a783928c4bfa20e491f). The archived H=1+2α₁+4α₂ identity is exact through n=8 by the odd-cycle packing identity (three disjoint odd cycles need nine vertices); however the claim that its linear evaluation is injective on achievable pairs is false.

## Minimal same-triangle collision

On vertices 0,…,5 label the 15 pairs (i,j), i<j, lexicographically starting at bit zero. Bit one directs i→j; bit zero directs j→i. Masks A=61 and B=83 have these complete odd cycle lists (each starts at its smallest vertex):

| | triangles | pentagons | disjoint triangle pairs |
|---|---|---|---|
| A | 012,032,042,052 | 04312,05312,05412,05432 | none |
| B | 013,053,054,132 | 05213,05413 | {054,132} |

Their score lists are (4,1,1,2,3,4) and (3,1,1,2,4,4). Interchange B's labels 0 and 4 to obtain identical named scores. In both cases every directed cycle is accounted for by checking the remaining ordered vertices after its smallest vertex. Thus P_A(z)=1+8z and P_B(z)=1+6z+z²; both evaluate to 17 at z=2. A direct Hamilton enumeration gives 17 in both cases. Both have four cyclic triples, and both are strong: the displayed cycles cover and intersect in a connected union. At n≤5 α₂=0, so equal H determines α₁; six is the first possible order for this collision.

Replay: construct a[i][j]=(mask >> lexindex(i,j))&1 for i<j, a[j][i]=1-a[i][j]. Enumerate each k-cycle (k=3,5) by choosing a root smaller than all other k-1 vertices, checking every ordering of those vertices and closure. Enumerate unordered disjoint pairs of the resulting k=3 cycles. For H, start each of the 6! permutations at its first vertex and check each consecutive arc. This gives the above lists and counts, independent of any inferred isomorphism.

## Amplification on exactly the same named score sheet

For any r≥1 arrange r six-vertex blocks in a transitive order; direct every cross arc from earlier blocks to later blocks. In each use A or the relabeled B. Every vertex score is the fixed internal score plus 6 times the number of later blocks. Every directed cycle stays in a block. Every Hamilton path must visit blocks in order and is a concatenation of internal paths. Consequently every one of the 2^r labeled choices has the same named scores, c₃=4r, and H=17^r.

For precisely j B blocks the full packing polynomial is
P_j(z)=(1+8z)^(r-j)(1+6z+z²)^j.
Its coefficient of z is 8r−2j, and its degree is r+j. Thus the common score/triangle/H fiber contains at least r+1 distinct packing polynomials and at least r+1 isomorphism classes; the SCC decomposition in fact retains the whole ordered A/B choice, giving 2^r distinct classes (A and B are strong and nonisomorphic). No evaluation at z=2, even with the full named score sheet and triangle count, recovers the packing distribution. This is a nonstrong amplification, not a strong-tournament extremal theorem.

## Crosswalk

- [S11 achievable lattice](https://github.com/eliottcassidy2000/math/commit/a2571c623cac5c21463f0a783928c4bfa20e491f): the projection α₁+2α₂ is a scalar, not a code.
- [Peer strong padding](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b): its triangle-packing transformation is a separate possible route to strong amplification; it need not conserve H.
- [Square-sum endpoint 17](https://github.com/eliottcassidy2000/math/blob/211ab1a1c1d1cbc2ab1515142c6c22de5836fdeb/05-knowledge/results/monster_levels_square_sum_7_21_20261022.md): independent numeral occurrence only.
- The marked-read atlas distinction between exact representation and noninjective observation applies here. The question remains how much data is needed on *strong*, score-matched, H-matched families to recover the odd-pack polynomial.
