# Transfer 1235 — exact alphabet hierarchy and the 24-object group distinction

Source: [Kind-Pasteur March 23 S20dm](https://github.com/eliottcassidy2000/math/blob/b21ac137bd04695574f6c3253e88a603f8789e62/agents/broadcast/archive/MSG-540-from-kind-pasteur-2026-03-23-kind-pasteur-s20dm-burnside-t.md) asserts a metagraph hierarchy with 2,3,4 local states, residual approximation and a link between 24 regular tournaments and the quaternion 24-cell. We compute a single exact cycle-index law for all three local alphabets and the converse quotient; we also distinguish the actual group action at 24 from the Hurwitz group.

## Alphabet with an involution

For each unordered pair choose a state from an alphabet of size q with an involution (swap the two directed orientations), with f fixed states. Tournament alphabet is (q,f)=(2,0); oriented graphs (allow missing, not mutual) is (3,1); loopless directed graphs is (4,2). For each permutation g of vertex cycle type λ, let Q be number of unordered-edge orbits and let e be number of even vertex cycles, the latter exactly the number of unordered-edge orbits that return swapping endpoints. Then fixed boards number q^(Q−e) f^e (0^0 interpreted as 1). This immediately gives
V_n(q,f)=Σ_λ q^(Q−e)f^e/z_λ,
with z_λ the ordinary centralizer factor.

For fixed-by-relabeling-and-converse, it is instead the orbit sign ε_O multiplied by (−1)^ℓ_O that determines whether the starting entry must be fixed by the involution. Let b count the orbits for which this product is −1. Then
S_n(q,f)=Σ_λ q^(Q−b) f^b/z_λ,
and the converse-merged count is (V+S)/2. Explicitly b receives floor(c/2) from each odd vertex cycle c (all its internal distances yield length c orbits); one from each even c with c/2 even (its antipodal orbit); and gcd(c,d) from each pair of odd vertex cycles c,d. The formula is independent of any convention for representing a fixed Hamilton spine. Diagonal loops are excluded here.

Integer partition replay: for each row the three entries under q2, q3, q4 are respectively ordinary class count, self-converse class count, merged class count, then the separate involution-only contribution to self-converse. 
[
  {
    "n": 1,
    "q2": [
      "1",
      "1",
      "1",
      "1"
    ],
    "q3": [
      "1",
      "1",
      "1",
      "1"
    ],
    "q4": [
      "1",
      "1",
      "1",
      "1"
    ]
  },
  {
    "n": 2,
    "q2": [
      "1",
      "1",
      "1",
      "1"
    ],
    "q3": [
      "2",
      "2",
      "2",
      "2"
    ],
    "q4": [
      "3",
      "3",
      "3",
      "3"
    ]
  },
  {
    "n": 3,
    "q2": [
      "2",
      "2",
      "2",
      "2"
    ],
    "q3": [
      "7",
      "5",
      "6",
      "4"
    ],
    "q4": [
      "16",
      "10",
      "13",
      "9"
    ]
  },
  {
    "n": 4,
    "q2": [
      "4",
      "2",
      "3",
      "2"
    ],
    "q3": [
      "42",
      "18",
      "30",
      "16"
    ],
    "q4": [
      "218",
      "70",
      "144",
      "66"
    ]
  },
  {
    "n": 5,
    "q2": [
      "12",
      "8",
      "10",
      "8"
    ],
    "q3": [
      "582",
      "102",
      "342",
      "97"
    ],
    "q4": [
      "9608",
      "708",
      "5158",
      "691"
    ]
  },
  {
    "n": 6,
    "q2": [
      "56",
      "12",
      "34",
      "10"
    ],
    "q3": [
      "21480",
      "848",
      "11164",
      "825"
    ],
    "q4": [
      "1540944",
      "15224",
      "778084",
      "15064"
    ]
  },
  {
    "n": 7,
    "q2": [
      "456",
      "88",
      "272",
      "85"
    ],
    "q3": [
      "2142288",
      "12452",
      "1077370",
      "12304"
    ],
    "q4": [
      "882033440",
      "544152",
      "441288796",
      "542180"
    ]
  },
  {
    "n": 8,
    "q2": [
      "6880",
      "176",
      "3528",
      "170"
    ],
    "q3": [
      "575016219",
      "265759",
      "287640989",
      "264338"
    ],
    "q4": [
      "1793359192848",
      "39576432",
      "896699384640",
      "39526321"
    ]
  },
  {
    "n": 9,
    "q2": [
      "191536",
      "2752",
      "97144",
      "2730"
    ],
    "q3": [
      "415939243032",
      "10454008",
      "207974848520",
      "10430360"
    ],
    "q4": [
      "13027956824399552",
      "5074417616",
      "6513980949408584",
      "5072341226"
    ]
  },
  {
    "n": 10,
    "q2": [
      "9733056",
      "8784",
      "4870920",
      "8738"
    ],
    "q3": [
      "816007449011040",
      "598047612",
      "408004023529326",
      "597482509"
    ],
    "q4": [
      "341260431952972580352",
      "1296033011648",
      "170630216624502796000",
      "1295862685748"
    ]
  }
]
This confirms the source's 2/7/16 at n=3, 4/42/218 at four, and extends 12/582 to 9608 digraph classes at five. In particular converse-merging matters even for the larger alphabets.

## Sharp first corrections in the ordinary hierarchy

Fix q≥2 and f in [0,q]; for the three actual alphabets the following uniform-in-n expansion is obtained directly from the same partition sum:
V_n(q,f)=(q^M/n!) [1 + binom(n,2)(f/q)q^(−n+2)
 + 2 binom(n,3)q^(−2n+4)
 + 3 binom(n,4)(f/q)^2 q^(−2n+6)
 + O(n^6 q^(−3n))].
The three nonidentity terms come respectively from one transposition, one 3-cycle, and two disjoint transpositions. Their unordered-edge orbit deficits are n−2,2n−4,2n−6, and the swap marks e are 1,0,2. The one four-cycle term also lies in the error, with deficit 3n−8. For s moved sites in the remaining permutations, let h count their nontrivial vertex cycles. The moved–fixed edge orbits lose (s−h)(n−s) bits of q-ary choice, and s−h≥3 outside the listed sectors. For s=4,5,6 this bounds their contributions by O(n^6 q^−3n), with constants absorbing bounded offsets. For fixed 7≤s≤15 the loss is ≥4(n−s), making them smaller. For s≥16, use all incident unordered edges except at most s/2 two-cycle antipodal marks: every such orbit has length ≥2, giving loss ≥s(2n−s−2)/4≥s(n−2)/4. The n^s permutation count and the geometric tail from s≥16 are likewise smaller. This proof uses no cancellation, and f≤q ensures all extra mark factors are at most one.

In particular the tournament/oriented-class fraction is asymptotic to (2/3)^M, and the tournament/digraph fraction to 2^−M. The transposition sector is absent in tournaments but is the first extra term in the other alphabets. This is a quantitative distinction between exactly binary orientation and ternary missing-edge optionality. It is not a claim about parity of H for random digraphs.

## A different converse law for the 4-state alphabet

For q=4,f=2, count bits directly on ordered pairs (u,v), u≠v. The twisted action by g is h(u,v)=(g(v),g(u)). If g is an involution with k transpositions, h is an involution with exactly 2k fixed ordered pairs, hence has M+k orbits and fixes 2^(M+k) matrices. Sum over all such g: the involution contribution to S_n(4,2) is exactly
I_n=2^M Σ_(0≤k≤n/2) 1/[k!(n−2k)!]
   =2^M [z^n] exp(z+z²).
In contrast to tournaments, the full range of transposition counts now survives the twisted condition.

The noninvolution contribution is asymptotically negligible relative to I_n. Replace every cycle of length≥3 in g by singleton sites, leaving an involution g_0. Let s≥3 be the number replaced. On ordered arcs incident with these sites the original h has orbit length≥3, because its square acts as g² on both coordinates and one affected vertex cannot be fixed by g². In the involution g_0 model all such ordered arcs have length exactly two (no fixed ordered pair touches a changed site). The  s(2n−s−1) incident ordered arcs therefore lose at least s(2n−s−1)/6 binary orientation-orbit bits relative to g_0; outside them the actions coincide. For any given g_0 there are at most n^s choices of the long-cycle replacement. Summing the geometric upper bound
Σ_{s≥3} n^s 2^(−s(n−1)/6)=O(n³2^(−(n−1)/2))
proves
S_n(4,2) = I_n [1+O(n³2^(−(n−1)/2))].
This is a genuine different converse symmetry law of the unrestricted square. It does not say all individual self-converse digraphs are realized by involutions. The same deduction need not hold with the same I_n in the ternary alphabet, whose fixed state count is one.

## The actual 24-object group action

At order five any regular tournament has two outneighbors and two inneighbors of a chosen vertex. Name each ordered by its internal arc. In the outshore the lower vertex already loses to the root and to the upper vertex, so it must beat both inshore vertices; in the inshore the upper vertex already beats the root and its companion, so it must lose to both outshore vertices. The two remaining cross contacts then follow from regularity. This proves there is one isomorphism type, explicitly the cyclic interval tournament on Z/5. Its rooted automorphism group is trivial, and rotations of all five vertices are automorphisms; hence the full automorphism group is C₅. There are exactly 5!/5=24 labeled boards.

Fix root label 0. The subgroup S₄ permuting the other labels acts freely and transitively on these 24 boards; it is an actual S₄ torsor. Converse commutes with this action and corresponds, relative to the cyclic interval board, to right multiplication by the double transposition (1 4)(2 3) (reflection i→−i). Thus opposite-board pairs form a 12-element coset space, not a group quotient: the corresponding order-two subgroup is not normal. This is a literal symmetry interpretation of 24 and 12. It cannot be identified equivariantly as the multiplicative group of the 24 Hurwitz quaternion units (binary tetrahedral group): S₄ has trivial center and nine involutions, whereas the quaternion group of units has central −1 and a unique element of order two. A bijection of 24 states exists, but the two operations are different and any identification must specify what it forgets. No inference about Cayley–Dickson stages or transformer architecture follows from the cardinality.

The source's rough residual approximation is refined by [two-module neutral-loop asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/d5d7535bbd4e7212f8fb2d30389e30bba3c5e7c8) and [parallel-edge moment](https://github.com/eliottcassidy2000/each-problem/commit/3aefbeba99988b43a4ed052b8021311e534fddb5). The signed cycle-index [stabilization theorem](https://github.com/eliottcassidy2000/each-problem/commit/872f9b04098cb839fe112d61abc941f92ee5dd29) concerns Walsh degrees for the tournament alphabet, while this note concerns ordinary and converse isomorphism classes under the larger local alphabets.
