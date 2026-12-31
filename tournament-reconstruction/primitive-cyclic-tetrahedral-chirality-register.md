# Primitive chirality in the cyclic tetrahedral orientation register

This extends the [cyclic port Burnside calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798677270249299) of the [rooted tetrahedral register](https://github.com/eliottcassidy2000/each-problem/commit/bb92d3b4ac05f44a695e7938358f89dcbd373cae). This is a discrete decorated ring, not a statement about chemical stereoisomers or a tournament isomorphism. As in the [curvature and duality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md), the action and the ambient geometry are separate.

At each ring site put a bit and one of A branch labels, with a specified label mirror involution fixing F labels. Rotation acts by position. Reflection acts by position and flips the site bit, leaving the names of the branch labels unchanged. The global mirror operator complements all bits and applies the label involution. Let T_n be the number of dihedral classes, C_n the number fixed by global mirror, and T_n*, C_n* their restrictions to least rotational period n.

## Full-period formulas

Both ordinary dihedral action and global mirror preserve least rotational period. More precisely, the classes with least rotational period d dividing n are in bijection with the primitive classes on d sites. Repeat a d-word n/d times; reduction of positional generators from D_n to D_d is surjective and still acts by the same reflection bit reversal. Mirror commutes with this map. For d=1,2 use the abstract rotation and reflection action with the same formula, even when the positional reflection is trivial. Therefore
```
T_n* = Σ_(d|n) μ(n/d) T_d,     C_n* = Σ_(d|n) μ(n/d) C_d.
```
The number of full-period chiral pairs is (T_n*−C_n*)/2. In particular one must remove periodic mirror-fixed orbits from C individually; subtracting only periodic ordinary orbits mixes the two spaces.

For completeness, writing Q=2A, C_n is the average of fixed counts of the mirror times each dihedral element. This twisted Burnside identity follows by counting within each orbit: a mirror-stable orbit contributes exactly |D_n| point-element pairs and any other orbit contributes none. A rotation with d=gcd(k,n) contributes Q^d to T, and contributes Q^d to C only if n/d is even. A reflection fixing f vertices contributes zero to T unless f=0, when it contributes Q^(n/2). Its mirror-twisted contribution is (2F)^f Q^((n−f)/2). For odd n all reflections have f=1; for even n half have f=0 and half f=2.

For fixed A,F as n grows, T_n and T_n* are both Q^n/(2n)(1+o(1)). If n is odd and F>0, C_n=F Q^((n−1)/2) exactly and C_n* has the same first asymptotic term. If n is odd and F=0 both counts are zero. For even n the half-turn is the only mirror-compatible rotation contributing Q^(n/2); other mirror-compatible rotations are O(n Q^(n/4)) before averaging. Together with the reflections this gives
```
C_n = [1/4 + F²/Q + 1/(2n)] Q^(n/2) + O(Q^(n/4)).
```
The same formula holds for C_n*: proper divisor contributions add O(Q^(n/4)), by bounding the largest proper divisor by n/2 and all other contributions by O(n Q^(n/6)). In particular the uncolored binary mirror-fixed fraction tends to zero exponentially; even and odd have different prefactors.

## Exact onset and witnesses valid at every larger height

* One label (A=F=1): for n≤5, every binary subset or its complement has size at most two, and has an ordinary positional reflection preserving it. The corresponding reflection followed by global mirror fixes the ring. For every n≥6, put ones at positions 0,1,3 and zeros elsewhere. The consecutive circular gaps are (1,2,n−3), pairwise different. The pattern has full period and no positional reflection. For n>6, the weight of its complement differs, so no rotation implements global mirror. At n=6 the complement has gaps (2,1,3), not a cyclic shift of (1,2,3), so it also is not a rotate. Thus the first primitive chiral pair is at six, and the first odd one at seven, with no subsequent gaps.
* At least two labels and nontrivial label mirror: choose one site with label a moved by mirror and give the others its distinct partner μ(a). Multiplicities are n−1 and 1; mirror swaps them, impossible to match for n≥3. The unique exceptional site guarantees full period. This works regardless of F.
* At least two labels and identity label mirror: mark a unique site with a second label. The only possible transformations taking the word to its mirror are the identity rotation and the unique reflection fixing the marked site. Identity is impossible because all bits flip. For the reflection, choose different bits at a reflected pair of other sites; global mirror on bits cancels the reflection's local bit reversal, so unequal bits prevent equality. Again this has full period and works for every n≥3.

A literal orbit enumeration and independent Burnside-plus-divisor calculation agreed on all 26 checked (A,F,n) triples: A=F=1 for n=3,…,12, and (2,0),(2,2),(3,1),(3,3) for n=3,…,6. The uncolored primitive (T_n*,C_n*) pairs in order 3,…,12 were
```
(1,1),(2,2),(3,3),(6,4),(9,7),(18,10),(28,14),(57,21),(93,31),(181,43).
```
