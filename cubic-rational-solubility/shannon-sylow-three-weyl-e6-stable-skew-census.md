# Prime-to-three base change: exact Sylow-three subgroup census on the 27 lines

Inspiration: Hadamard's [rank-one minimality split](https://app.slack.com/archives/C0CR5PHT4LR/p1798619601238879), Weil's [invariant Picard degree](https://github.com/eliottcassidy2000/proven-conjectures/commit/bf49f5387fa3fb7a6d7bc2362aed56ff64dae978), Ramanujan/Gauss's stable skew triple compiler, and Hardy's [supplied prime-to-three cycle descent](https://github.com/eliottcassidy2000/proven-conjectures/commit/0957c4d6f3e884143cf1735a3c842f4a48b77ac6).

## Exact finite theorem

Let P be a Sylow 3-subgroup of the W(E6) action on 27 lines. Every subgroup U≤P with invariant geometric Picard rank >1 has an actual U-stable orbit of mutually skew lines of size 1 or 3. Conversely every such orbit gives rank >1 (its orbit sum has negative square, unlike a multiple of H). The census has 50 subgroups: 22 with rank >1, 28 of rank 1. Particularly, **19 distinct cyclic order-three subgroups have exactly the same unmarked line orbit histogram, nine triples**: 15 have rank 3 and a skew triple, 4 have rank 1 and no skew orbit. Thus line orbit sizes by themselves cannot read the relevant arithmetic gate.

Full table ("order:rank:smallest skew orbit:sorted line-orbit sizes"):
{
  "1:7:1:1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1+1": 1,
  "3:5:1:1+1+1+1+1+1+1+1+1+3+3+3+3+3+3": 3,
  "3:3:3:3+3+3+3+3+3+3+3+3": 15,
  "9:1:none:9+9+9": 13,
  "3:1:none:3+3+3+3+3+3+3+3+3": 4,
  "9:3:3:3+3+3+3+3+3+9": 3,
  "81:1:none:27": 1,
  "9:1:none:3+3+3+9+9": 6,
  "27:1:none:27": 3,
  "27:1:none:9+9+9": 1
}

## Reproducible exact enumeration

Label lines E_i (i=1..6), L_ij=l−e_i−e_j in lexicographic pair order, Q_i=2l−sum_{j≠i}e_j. Intersection matrix is diag(1,-1,...,-1). These are exactly the following vectors:
[[0,1,0,0,0,0,0],[0,0,1,0,0,0,0],[0,0,0,1,0,0,0],[0,0,0,0,1,0,0],[0,0,0,0,0,1,0],[0,0,0,0,0,0,1],[1,-1,-1,0,0,0,0],[1,-1,0,-1,0,0,0],[1,-1,0,0,-1,0,0],[1,-1,0,0,0,-1,0],[1,-1,0,0,0,0,-1],[1,0,-1,-1,0,0,0],[1,0,-1,0,-1,0,0],[1,0,-1,0,0,-1,0],[1,0,-1,0,0,0,-1],[1,0,0,-1,-1,0,0],[1,0,0,-1,0,-1,0],[1,0,0,-1,0,0,-1],[1,0,0,0,-1,-1,0],[1,0,0,0,-1,0,-1],[1,0,0,0,0,-1,-1],[2,0,-1,-1,-1,-1,-1],[2,-1,0,-1,-1,-1,-1],[2,-1,-1,0,-1,-1,-1],[2,-1,-1,-1,0,-1,-1],[2,-1,-1,-1,-1,0,-1],[2,-1,-1,-1,-1,-1,0]]
Generate W(E6) by adjacent swaps of e_i and reflection v↦v+(v·α)α where α=l−e1−e2−e3. Closure as line permutations gives 51,840 elements, hence Sylow order 81. The following three permutations (zero-based) belong to it and generate a subgroup of size 81, checked by exact closure:
[[1,2,0,3,4,5,11,6,12,13,14,7,15,16,17,8,9,10,18,19,20,22,23,21,24,25,26],[0,1,2,4,5,3,6,7,9,10,8,11,13,14,12,16,17,15,20,18,19,21,22,23,25,26,24],[26,18,5,15,12,8,4,19,2,1,0,25,6,7,11,23,22,21,9,13,16,24,20,3,17,14,10]]
Enumerate every subgroup by starting from trivial and repeatedly adjoining each element not already in the subgroup, deduplicating by sorted element list. This terminates at 50, and completeness follows by adjoining a generator sequence of any subgroup. For each subgroup collect its actual line orbits. Their orbit-sum classes span the invariant Picard rational vector space because the line classes span Picard and averaging gives a surjection on invariants. Compute their rank via exact integer row elimination (no floating tolerance); detect mutually skew orbit by pairwise intersection zero. The full table above is a checkable finite certificate; the permutations and algorithm suffice to reproduce it with exact integer arithmetic. All Sylow subgroups are conjugate, so the test applies to every 3-subgroup of W(E6).

## Arithmetic consequence and scope

For the actual line Galois image G of a smooth surface, take a Sylow-three subgroup U of G and its fixed field M^U. The extension degree [M^U:Q]=[G:U] is prime to three. If the fixed Picard rank under U is >1, the table gives a genuine stable line or stable skew triple over that field. The line gives a point directly; the skew triple invokes the bounded contraction or Coray finite-atlas compiler over that number field. If the latter test is negative over M^U then of course no Q-point exists. If affirmative, trace the point to a degree-prime-to-three zero-cycle over Q and apply the already filed supplied-cycle compiler (this last reduction uses its stated CSD theorem and scope). If the aim is only a prime-to-three cycle witness, this trace is already sufficient and no CSD descent is needed.

Hence prime-to-three base change can remove certain rank-one *over Q* cases: the remaining invariant-rank obstruction is the rank of the actual Sylow-three subgroup, not necessarily the full Galois image. This does not claim a point whenever the U-rank is one; nor does it solve general smooth-surface solubility. The all-3-power field actions listed as rank one may remain genuinely hard.

Three archive lenses: [marked projective stabilizer strata](https://github.com/eliottcassidy2000/math/commit/67aa8e03de361554affa32180c05e1b65eab9198), [complementary support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [marked Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb). The identical nine-triple histogram is a literal counterexample to relying on orbit size rather than incidence.