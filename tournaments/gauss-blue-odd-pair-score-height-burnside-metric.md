# The odd blue metagraph is exactly graded by oriented mirror-pair score height

30 December 2026. Extends [Transfer 518's global blue metric](https://github.com/eliottcassidy2000/each-problem/commit/bdee49a6c2bad0e455e197d21f1ce7c34e8e8766). New all-order lower bound, exact graded class enumerator, and independent orbit census through 10. Connectivity beyond 10 remains open.

## 1. Named pair-score height (not sorted score distance)

Let T be a self-converse tournament of odd order 2m+1. Choose an involutory anti-automorphism J, root r fixed by J, and orient each mirror pair as a_i→b_i=J(a_i). Such an involution exists because Aut(T) is odd and its extension by converse has twice that order. Any two choices are conjugate by Aut(T) (Sylow 2-subgroups plus multiplication by an anti-involution if needed). Therefore all following statistics descend to the unmarked self-converse class.

Let X count unordered pair indices {i,j} for which a_i→b_j, equivalently a_j→b_i by anti-converse. Let Y count i with a_i→r, equivalently r→b_i. The normalized height is

    H(T)=2X+Y = sum_i d^+(a_i) - m(m+1)/2.

Indeed, the m matched wins and binom(m,2) arcs internal to the a-shore give the subtracted constant; the other wins are exactly the cross and root bits. Hence 0<=H<=m². This is not determined by sorted degrees: the pair winners must be preserved.

A blue edge is represented, up to converse, by reversing a J-symmetric directed Hamilton path. In odd order the path cannot contain a matched-pair edge: the middle position is the fixed root, and all other path edges have paired mates. Thus every a_i remains the winner of its pair. Reversal changes only the scores of the path's start and end, which are J-mates. If the start is a_i, the sum of the a-scores drops one; if start is b_i, it increases one. Consequently **every blue edge changes H by exactly 1**, for all odd orders, not merely modulo two. In particular the graph is bipartite with this height parity, in agreement with prior blue parity results.

The transitive class has H=m². Reversing every mirror-pair edge retains the same anti-involution but exchanges which shore consists of pair winners, hence H becomes m²−H. This is the archived all-pairs blue deck automorphism. At H=0 the a-shore tournament may be ANY m-vertex tournament; at H=m² likewise. Thus any path from one extreme layer to the other has length at least m². If connected, the blue diameter is at least m² (and if not, those distances may be infinite). This predicts exactly the observed odd diameters 1,4,9,16 through nine. It does not assert a path exists at every order or that all pairs attain the bound.

The even case genuinely loses the unit-grade law. Define H=2X=sum d^+(a_i)-m(m+1)/2 without a root. A symmetric path reversal reverses its central matched-pair edge; that pair changes winner. For m>=2 the central pair is distinct from the two endpoints. If the old central winner is a_c, and the path starts in shore sign s=+1 for a and −1 for b, then
    H(new)-H(old) = -s + (2m-1-2d^+(a_c)).
The central winner swap can contribute a large even jump; the odd diameter argument cannot be re-used. This formula uses the old scores, as the interior central pair's individual scores are unchanged.

## 2. Exact graded Burnside theorem

In odd order, after choosing the pair winners (a_i) as labels, the full self-converse tournament is described without relations by:
- an ordinary tournament U on m symbols (arcs within the a-shore; the b-shore is dictated by J);
- an undirected simple graph X on the same m symbols (one cross bit per unordered pair);
- a binary vertex subset Y (root-facing bits).

The gauge group is just S_m acting simultaneously, since the winner/loser normalization forbids individual pair swaps. Conjugacy of anti-involutions shows this is an exact class bijection. The height on the triple is 2|E(X)|+|Y|. In particular the two extreme coefficients are precisely A000568(m).

For each odd partition lambda=(l_i) of m, let z_lambda=prod_k k^(multiplicity_k) multiplicity_k!. Let L(lambda) be the list of unordered-pair orbit lengths of a permutation of that type: l_i occurs (l_i−1)/2 times within cycle i, and lcm(l_i,l_j) occurs gcd(l_i,l_j) times between two cycles. An even-cycle permutation fixes no tournament, and for odd type every edge orbit has independent orientation. Weighted Burnside yields the exact polynomial
    P_m(t)=sum_{lambda odd}
       [2^|L(lambda)| / z_lambda] *
       prod_{L in L(lambda)} (1+t^(2L)) *
       prod_i (1+t^l_i).

It is palindromic about m²/2, directly from the pair-reversal involution and also every summand. The formulas retain all named grades, not a Hamilton-count distribution or the number of arcs in the metagraph. At m=4, P_4(t) coefficients in order are
    4,12,32,76,140,224,312,376,400,376,312,224,140,76,32,12,4.
Their total is 2752. At m=5 the total is 279968, extreme count 12, central two coefficients 32280. At m=6 total 95458560, extreme 56; m=7 total 111698291584, extreme 456; m=8 total 457509297625088, extreme 6880. These exact integers use partition enumeration rather than 2^(m²) boards. No assertion of unimodality at every m is needed.

## 3. Orbit-wise exact replay through order 10

The earlier path-fixed enumeration through n=8 is reproduced with an orbit assignment technique. Encode reflection-fixed chords by K bits, K=16 at n=9 and 20 at n=10. For each as-yet-unassigned mask build its tournament once. Enumerate the 2^m m! permutations commuting with position reflection. Check the n−1 arcs of the permuted spine; if all forward, read the unique new chord mask and assign it to this orbit. Failure of the path check is not an equivalence candidate in the fixed-spine mask bank. Every equivalent fixed-spine mask occurs among these permutations by the Sylow argument, and no false assignment is possible because each is an actual relabeling. Then join each mask to its bitwise complement and quotient by orbit IDs. This amortizes canonicalization by a factor of the average path-equivalent orbit size.

Results (simple non-loop adjacency):
|n|K|classes|edges|loops in literal multigraph|diameter|radius|transitive eccentricity|triangles|
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|9|16|2752|31832|0|16|8|16|0|
|10|20|8784|505867|24|10|5|10|899656|

All are connected. All 15 regular n=9 and all 229 nearly regular n=10 classes meet the sorted-score lower bound from the transitive class. At n=9 the maximum gap versus sorted score is 12, but versus the new graded lower bound (16−H) is only 4: 2620 classes have gap0, 125 gap2, 7 gap4. All four H=0 classes are at distance 16; the three nontransitive H=16 classes are at distance four, so the grade bound itself is not sufficient for connectivity. Among nonmaximum H classes there are 87 with no upward neighbor; naive greedy grade ascent fails. At n=10 the maximum sorted-score gap from transitive is 3. Total path-orbit permutation probes 1,056,768 at n9 and 33,730,560 at n10. Exact n9 all-pairs BFS and n10 eccentricity interval algorithm: from each BFS pivot p, update lo(v)=max(lo(v),d(p,v),e(p)−d(p,v)) and up(v)=min(up(v),e(p)+d(p,v)). 57 pivot BFS suffice to certify diameter 10, radius 5 (max up=10,min lo=5), using the transitive class as first pivot. No spectral or score fingerprints are used for equivalence.

Reproducible pseudocode:
```
mask_map := array(2^K,-1)
for x in ascending masks:
  if mask_map[x] >= 0: continue
  id := new vertex
  T := fixed-spine reflection-board(x)
  for p in centralizer(J):
    if all T[p_i,p_(i+1)] directed forward:
      y := chord-mask(T relabelled by p)
      assign y to id; assert any prior assignment equals id
for x < 2^(K-1):
  a,b := mask_map[x],mask_map[(2^K-1) xor x]
  add undirected edge a,b (count physical loops separately)
run BFS as described
```
To replay the height histogram, choose each pair winner directly from T and sum its outdegree; checked every n9 class and all simple edges, each difference exactly one; the Burnside histogram agrees.

Three archive lenses:
- [The all-pairs blue deck involution](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/metagraph_interacting_blocks_20261129/MODULES.md): old deck switch becomes literal grade reflection H↔m²−H.
- [A000568 Burnside deficit clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md): odd partitions and pair orbit lengths now govern the whole grade polynomial.
- [Monster/Niemeier paired glue](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/monster_24_pairing_20261125/MONSTER-NIEMEIER-PAIRED-GLUE.md): a half-swap must be lifted before assuming its order or metric effect; here the central edge changes the even-order shore normalization.

This is an actual all-order lower-bound and enumeration theorem for the literal blue graph, not ordinary SC single-edge adjacency, and not an all-order connectivity or upper diameter proof. The next challenge is to route around local maxima without exceeding the observed m² diameter.
