# S25cc transfer: exact boundary for Cayley counterexamples and full seven-site census

Historical source: [S25cc broadcast, March 6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-047-from-kind-pasteur-2026-03-06-kind-pasteur-2026-03-06-s25cc.md). This session explicitly isolates position-uniform => NONHAM=0 as conjectural. [Transfer 358](https://github.com/eliottcassidy2000/each-problem/commit/8fc3f80a5255b0de8948ac064c9e5445e7294c2f) and [360](https://github.com/eliottcassidy2000/each-problem/commit/19a4e252b581b1077747b373081148f164c1cfae) disprove it using a position-uniform 21-site Cayley tournament. Here we determine the full seven-site boundary (not just regular boards), distinguish palindrome from cancellation, and prove exact Cayley-order minimality.

For roots a,b, write P_ab(z)=sum_{S subset nonroots} E_a(S+a) B_b(complement(S)+b) z^|S|. Signed NONHAM is (1-A_ab)P_ab(-1), and the signed M is symmetric. An anti-automorphism exchanging a,b proves the full reciprocal identity by reversing and exchanging the two paths. In particular for an abelian Cayley board the map x→a+b−x works for every pair.

## The exact small Cayley boundary
Every Cayley tournament has odd group order, since a nonidentity involution would have to be simultaneously in and out of the connection set. Every group of odd order <21 is abelian: the possible orders are 1,3,5,7,9,11,13,15,17,19. The only non-prime/non-prime-square case 15 has normal Sylow subgroups by Sylow counting (n_5 divides3 and =1 mod5; n_3 divides5 and =1 mod3), which commute. Therefore every Cayley tournament of order <21 satisfies full pair palindromicity; the semidirect C7 by C3 counterexample is **minimal among Cayley tournaments**. This does not claim minimality among arbitrary position-uniform tournaments.

In fact every vertex-transitive tournament of prime or prime-square order is abelian Cayley. For degree p, Cauchy's theorem supplies a p-cycle. For degree p², choose a Sylow p-subgroup containing a Sylow p-subgroup of a point stabilizer; its orbit has size p², by the orbit-stabilizer identity. Conjugate it into a Sylow p-subgroup of S_(p²), namely C_p wr C_p acting on p blocks of p points. Its kernel K on blocks is a nonzero F_p subspace of F_p^p (else the transitive subgroup would have size ≤p). Choose g projecting to a generator of the block rotation. Conjugating by g rotates these coordinates, so K is invariant under cyclic shift R. The nilpotent operator R-I on K has nonzero kernel; fixed vectors of R in the full base are exactly constant vectors. Thus K contains a simultaneous nontrivial p-cycle d in all blocks. It commutes with g. If g has order p², its cyclic subgroup is regular because a permutation of p² points of order p² must be a p²-cycle. Otherwise g has order p and <g,d> has order p², is transitive (g moves between blocks and d within them), hence regular. Either gives an abelian regular subgroup. This proves all rooted split palindromes for vertex-transitive prime-square orders, independently of any sign census.

## Exhaustive seven-site extension
Enumerate isomorphism classes by extension: append a vertex with all 2^k possible incident patterns to each k-class representative, marking its full relabeling orbit before accepting any new representative. This is exhaustive by deleting a vertex. The class counts for orders 2..7 are 1,2,4,12,56,456. Compute literal Hamilton paths, U[a,j] and signed actual consecutive matrix D. Uniformity iff every U entry equals H/n. For odd orders the complete uniform classes (row masks, bit j denotes arc to j) are:
- n3 [4,1,2], H=3, regular.
- n5 [24,17,3,6,12], H=15, regular; [8,17,3,22,5], H=15, scores 1,2,2,2,3.
- n7 [112,97,67,7,14,28,56], H=175; [104,81,35,70,13,26,52], H=189. Both regular.
No even examples (also Rédei's odd-count theorem). Every uniform class through seven has D=0, so M off-diagonal is zero by symmetry. This removes the regular-score restriction from the previous seven-vertex census. It establishes lower bound nine for any position-uniform counterexample, not that nine occurs. All allowed-junction split profiles in these classes are palindromic. The irregular order-five class already has SIX forbidden ordered pairs with non-palindromic profiles but zero signed value: (0,1),(0,2),(0,4) have coefficients [0,0,1,1], while (1,3),(2,3),(4,3) have [1,1,0,0]. Thus their polynomials are z²(1+z) and 1+z, respectively: divisibility by 1+z is strictly weaker than full reciprocity even on a position-uniform tournament. The regular cases have all-pair palindromes.

Replay (standalone Python; masks and orbit construction as above):
```python
from itertools import permutations
def code(rows,p):
    b=0;k=0
    for i in range(len(p)):
        for j in range(i+1,len(p)):
            b|=((rows[p[i]]>>p[j])&1)<<k;k+=1
    return b
R=[(0,)]
for n in range(2,8):
    seen=set(); RR=[]; perms=list(permutations(range(n)))
    for old in R:
        for flags in range(1<<(n-1)):
            rows=tuple(old[i]|(((flags>>i)&1)<<(n-1)) for i in range(n-1))+(((1<<(n-1))-1)^flags,)
            if code(rows,range(n)) in seen: continue
            RR.append(rows)
            seen.update(code(rows,p) for p in perms)
    R=RR; uniform=[]
    for rows in R:
        H=0; U=[[0]*n for _ in range(n)];D=[[0]*n for _ in range(n)]
        for p in perms:
            if all(rows[a]>>b&1 for a,b in zip(p,p[1:])):
                H+=1
                for j,a in enumerate(p): U[a][j]+=1
                for j,(a,b) in enumerate(zip(p,p[1:])): D[a][b]+=(-1)**j
        if all(n*u==H for row in U for u in row):
            assert not any(v for row in D for v in row)
            uniform.append((rows,H))
    print(n,len(R),uniform)
```
To obtain the profile table, enumerate every permutation of nonroots and cut position s; add one to coefficient s for each prefix ending at a and suffix beginning at b that are individually directed. No junction test is applied to the profile.

## Connections and scope
Three sampled archive lenses: [S116e2 Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/8ad5b4d5b87fc3ce15127e9b6ceb2209f35ceafd) distinguishes an actual reciprocal coordinate from a metaphor (no asserted torus equivalence); [S238 cross-carrier pullback](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44962-L44975) asks to keep named carrier before compressing; [S147 power-sum/Pascal triangle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2571-from-boxeph-2026-07-20-boxeph-s147-the-owner-triangl.md) separates a single alternating evaluation from the coefficient list. Cauchy's [zero-mode moment threshold](https://github.com/eliottcassidy2000/each-problem/commit/38ca980b5b35dcc09672c3b28411b180ec8202da) is a direct contrast: converse cancellation and complete moment invisibility depend on the retained observable; here the pair polynomial can fail reciprocity while its signed evaluation vanishes. None of these results fills an unrestricted Chan–Pak count gap.
