# Transfer 1275 — S234: the missing alignment in overlapping staircases

Source: [Opus March 23 S234](https://github.com/eliottcassidy2000/math/commit/43204948d75bf4ade1511fcd6375f71517e052f7). Two overlapping one-vertex deletions and the end arc cover the board, but ordinary isomorphism classes forget the relative alignment. This identifies that missing datum exactly and gives an all-depth family with maximum ambiguity.

## Marked gluing law
Fix an overlap tournament C and G=Aut C. One named apex is a binary contact subset A of C, up to G; its number of types is the number U of binary-color orbits. For two named apices with fixed mutual arc, choose individual contact types represented by A,B. The number of distinct marked glued boards over those two types is
```
D(A,B) = |G_A \ G / G_B|.
```
Indeed fix the first contact subset to A, leaving G_A as the remaining coordinate relabelings. Each B-type contact is gB, with representatives identified on the right by G_B and on the left by G_A. Thus it is the orbit of the pair of contacts, not merely two individual apex types, which recovers the glued board. Neither an unmarked deletion class nor a pinned path should be confused with these marked types. The two one-apex extension banks have equal size automatically, but the joint fibers need not be singleton. Summing D over all ordered individual types gives the number of four-color orbits of G, not the square of U. If G is trivial the marked gluing is unique.

## All-depth ternary example
Let C_k be the k-fold lexicographic directed-triangle power, C_0 a single vertex, n=3^k. Its full automorphism group is G_k=G_(k−1)^3 ⋊ C3. To see the top blocks are intrinsic, a module meeting two top blocks must contain all of the third (an excluded vertex there would have opposite contacts to the two included blocks). Then it must contain all vertices in the other two for the same reason. Thus the top blocks are maximal proper modules, preserved by automorphisms; their quotient has exactly the three rotations.

Let U_k(q) be the number of q-color orbits, and F_k(q) those with trivial stabilizer. At each node a cyclic 3-tuple of child types is the complete type. Burnside and the stabilizer criterion give
```
U_0(q)=F_0(q)=q
U_(k+1)(q)=(U_k(q)^3+2U_k(q))/3
F_(k+1)(q)=(F_k(q)^3−F_k(q))/3.
```
The free criterion is that each child type be free and their triple not be constant. In particular F_k(2)=2 identically: there are exactly TWO free binary types at every depth, recursively obtained as the necklaces XXY and XYY of the two preceding free types.

For a fixed arc between apices the maximum gluing ambiguity is |G_k|=3^((n−1)/2), attained exactly when *both* contact types are free. Necessity follows from D≤|G|/max(|G_A|,|G_B|), and sufficiency from two trivial stabilizers. Thus exactly FOUR ordered pairs of individual types attain the maximum at every depth. For independently uniform labeled binary contact subsets, the probability of this maximum is (2|G_k|/2^n)^2; for uniform individual types it is 4/U_k(2)^2. 

The full individual-pair ambiguity has its own recursion: represent each type by a cyclic triple of child types. Let their rotational stabilizers H_A,H_B≤C3. For each relative rotation coset modulo H_AH_B, multiply the three child D values using that rotation, and sum over those cosets. This follows by first aligning the top triples, then independently aligning the child contacts. If neither triple is constant there are three relative rotations; if exactly one is constant there is a single product. If BOTH triples are constant, there is a residual simultaneous C3 action on the three child alignments. For repeated child types A0,B0 the answer is therefore (D(A0,B0)^3+2D(A0,B0))/3, not D^3. This is the residual intersection H_A∩H_B; it rotates the children without changing the relative rotation coset. 

Uniform *individual-type* mean D is U_k(4)/U_k(2)^2. Since U_1(2)=4, U_k(4)=U_(k+1)(2), hence the mean equals (U_k(2)+2/U_k(2))/3. Even the average ambiguity therefore grows exponentially with n: the log per site converges to
```
log 2 − (log 3)/2 + sum_{j>=0} 3^{−j−1} log(1+2/U_j(2)^2)
```
which is positive already from the first two terms (log(2/sqrt3)>0). This is an actual joint information loss, separate from unmarked or converse-folded class counts.

Exact direct orbit check on 1,3,9 sites, using literal permutations of the recursive blocks and simultaneous orbits of all 2^(2n) contact pairs:
[
  {
    "k": 0,
    "n": 1,
    "G": 1,
    "U": 2,
    "free": 2,
    "joint": 4,
    "mx": 1,
    "count": 4,
    "hist": {
      "1": 4
    }
  },
  {
    "k": 1,
    "n": 3,
    "G": 3,
    "U": 4,
    "free": 2,
    "joint": 24,
    "mx": 3,
    "count": 4,
    "hist": {
      "1": 12,
      "3": 4
    }
  },
  {
    "k": 2,
    "n": 9,
    "G": 81,
    "U": 24,
    "free": 2,
    "joint": 4624,
    "mx": 81,
    "count": 4,
    "hist": {
      "1": 100,
      "3": 108,
      "5": 64,
      "7": 128,
      "9": 64,
      "11": 4,
      "15": 64,
      "27": 40,
      "81": 4
    }
  }
]

## When the longest arc really controls Hamiltonicity
In a pinned path 0→...→n−1, a board is strong iff each cut between consecutive labels has a backward chord crossing it. Forward spine reachability forces every strong component to be a consecutive interval, so a missing backward crossing is precisely an obstruction. By the elementary Hamilton-cycle theorem for strong tournaments, the end arc 0←n−1 guarantees a directed Hamilton cycle, but it changes existence iff the other backward chords fail to cover at least one cut. At cut k, 1≤k<n, the missing probability for random other chords equals 2^{−[k(n−k)−2]}: exclude the pinned arc and the chosen end arc. The two end-cut failure events involve disjoint bits. Their union has probability 2q−q², q=2^{−(n−3)}. Every interior cut contributes at most 2^{-2n+6}; their sum is O(n2^{-2n}). Consequently the probability that the longest arc is pivotal for existence is
```
2^{4−n}+O(n2^{−2n}).
```
For example the two back chords 2→0,3→1 in the four-board already cover all cuts. The archived ΔH=2^{n−2} is the transitive founder flip, not a fixed derivative for all boards. See [pinned path mean gradient](https://github.com/eliottcassidy2000/each-problem/commit/9e43ceec1fc2339490762495ab5b33886fb96ad0).

Exact directed-cut enumeration:
[{"n":3,"total":1,"pivotal":1},{"n":4,"total":4,"pivotal":3},{"n":5,"total":32,"pivotal":14},{"n":6,"total":512,"pivotal":121},{"n":7,"total":16384,"pivotal":1995},{"n":8,"total":1048576,"pivotal":64648}]

Three conceptual ties: [named two-apex edge Burnside](https://github.com/eliottcassidy2000/each-problem/commit/66f3c2cd3fd1877aeb072ca902e30e24d284f066), [relative norm marking](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), and Weil's [ternary square-root transport](https://github.com/eliottcassidy2000/each-problem/commit/871263f91d64fa2f5629c07052a984b7785bb8af) (named relative alignments). This is a classification of overlap gluing in a marked architecture, not a determination of A000568 or a proof of Chan–Pak.
