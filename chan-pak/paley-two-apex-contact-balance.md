# The inter-apex Hamilton flip has a divisibility obstruction on Paley boards

2026-12-26. Let P be a Paley tournament on q=2m+1 vertices and add apices a,b with arbitrary contact indicators A_i=1[a→i], B_i=1[b→i]. Only the arc ab is flipped. This answers a limited form of the two-apex +2 test: it covers arbitrary contacts at both apices, but not flips between an apex and an old vertex.

Let h=H(P), and M_ij count ordered partitions of P into a nonempty path ending at i and a nonempty path starting at j, with M_ii=0. Paley affine symmetry gives two values: Q+ along old arcs and Q− against them. Counting a cut between consecutive vertices on each whole Hamilton path gives Q+=2h/q. Put D=Q+−Q−, C=(m+1)Q++mQ−, and let S_ij be +1 along an old arc and −1 against it (zero diagonal).

The exact signed gain H(a→b)−H(b→a) is
```
C (|B|−|A|) − D A^T S B.
```
Only paths using the varied arc can contribute. Contract a→b to a block. The three placements (end, start, interior) give h/q times q−|A|, h/q times |B|, and (1−A)^T M B respectively. Subtract the swapped formula and use the constant row/column sums m(Q++Q−). Hence every change is divisible by gcd(C,D)=gcd(2h,D), and on equal-size shores by |D| if D is nonzero. When D=0 the equal-size flips are neutral. The skew pairing must retain both contact sets in a shared frame.

| q | h | Q+ | Q− | gcd(C,D) |
|---|---:|---:|---:|---:|
| 7 | 189 | 54 | 24 | 6 |
| 11 | 95,095 | 17,290 | 11,552 | 38 |
| 19 | 1,172,695,746,915 | 123,441,657,570 | 99,676,151,352 | 18 |

Thus there is no inter-apex ±2 flip with *any* contact patterns on these three Paley founders. This is not an all-Paley exclusion.

Replay: label vertices by F_q with i→j when j−i is a nonzero square. Initialize P[{i},i]=1; use P[U,i]=sum_{j∈U−i, j→i}P[U−i,j]. Then
```
M[i,j]=sum_{empty != U != V} P[U,i] P[-(V−U),-j].
```
The second factor uses negation (an anti-isomorphism) and path reversal. Evaluate M[0,1], M[1,0], and h=q P[V,0]. These evaluations were done using exact integers below 2^53. An independent contracted-block DP checked the one-defect subbank: A takes one vertex of every nonzero ±pair; B does the same except in pair ±1 where it takes both or neither; both apex contacts to 0 are free. The least nonzero absolute gains on q7 and q11 are 30 and 5738 across 256 and 4096 cards, respectively.

Archive lenses: [rooted four-cycle read](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb), [one-pass pair compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), and [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The first two motivate retaining a named endpoint pair in the spatial quotient; the third distinguishes a lost joint term from a change to the individual observables.
