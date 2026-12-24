# S240: close the all-order strong order-77 symmetry floor

Archive pass 140/5413, index 5289. Primary source [THM-5102](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110/mixed/PROOF.md) proves only the minimum-order (19 vertices) floor H0=3,049,061,631 with exact seven/eleven circulant H and ordered F2 minima. Here the ambient-order restriction is removed, and equality is fully classified. Inherited inputs: [THM-5094](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5094-cyclic-orbit-profile-cost-and-sharp-sevenfold-path-floor.md) orbit-product lower bound; [THM-5100](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110/gaps/PROOF.md) core census; classical [Busch floor as recorded in THM-4744](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4744-interval-chains-attain-busch-and-are-the-extremal-strong-tournaments-through-order-twelve.md). No external novelty claim.

**Theorem.** Every finite strong tournament admitting an actual order-77 automorphism has at least H0=3,049,061,631 paths. Equality forces order19, and there are exactly two isomorphism classes, exchanged by converse. Their full automorphism groups are C77. For a specified permutation profile (7)(11)(1) the historical count of 120 labelled minimizers remains unchanged. The theorem requires an element of order77, not just divisibility of the full group order by77.

## 1. Reduce the orbit profiles

A permutation of order77 has orbits of sizes1,7,11,77. If there is a length77 orbit, its induced circulant contains a Hamiltonian cycle by the step +1 or -1 (one of these is present); hence it is strong. The classical Busch floor at 77 vertices is 9*5^24, which already exceeds H0. Monotonicity under induced inclusion (or OCF positivity) proves the desired strict bound.

Otherwise both a 7-orbit and an 11-orbit occur. Write a0=175 and b0=92411 for the inherited internal minima. By the orbit product bound, at least two 11-orbits give H>=a0 b0²>H0; at least three 7-orbits give H>=a0³ b0>H0. The only possible remaining profiles are unique7/unique11, or two7/unique11, plus arbitrary singleton orbits. Unlike the older minimum-order proof, both mixed profiles must be handled.

## 2. Unique 7 and 11 orbits, arbitrary fixed padding

Here both moving orbits A,B are modules: all cross arcs are uniform by coprime orbit lengths, and each singleton sees each orbit uniformly. The contracted quotient is strong. Assume A->B (reverse naming of cyclic traversal if needed). In any strong digraph each arc lies on a directed simple cycle: follow that arc and a shortest return path. Take such a cycle in the quotient containing the arc between A,B, of length k>=3. All other vertices of the cycle are fixed singletons. Denote internal H(A)=a,H(B)=b, ordered spanning two-nonempty-path covers F2(A)=x,F2(B)=y.

Already the induced inflation of this cycle has at least

    k ab + xb + ay + xy

Hamilton paths, whether or not the quotient has additional chords. Indeed the k rotations of the full cyclic word with one run per label contribute kab. The cyclic word starting and ending at A, with two nonempty A-runs, contributes xb; similarly B gives ay. Finally the word starting A,B, going around the remainder of the cycle and then A,B has two runs of each moving orbit and one occurrence of each singleton, contributing xy. These run patterns are disjoint and each contiguous run is an actual path in its module. If the arc is B->A the same construction uses B,A.

Use inherited simultaneous minima x>=1638, y>=1571526 alongside a>=175,b>=92411. For k>=3 the resulting bound is at least H0=3 a0 b0+x0 b0+a0 y0+x0 y0. If k>3 it is strict. If k=3 but the induced inflation omits a vertex of the strong ambient T, the bound is strict as well: every vertex in a nontrivial strong tournament belongs to a directed triangle (otherwise its out-neighbours cannot reach its in-neighbours or itself), and the OCF formula supplies a new positive packing using that missing vertex, beyond all packings of the induced subgraph. Thus equality forces exactly the 19-vertex cycle inflation classified by S240.

## 3. Two 7-orbits and one 11-orbit

The 11-orbit B is still a module since all other orbit sizes are coprime to11. Contract only B, retaining the actual individual 7-orbit vertices. This quotient is strong and has a directed triangle through the contracted B node. Choose a lift with one vertex from B and the other two vertices u,w. They cannot lie in the same 7-orbit, because B sees that entire orbit uniformly and the triangle requires opposite directions to B. They may lie in two distinct 7-orbits, one moving orbit plus a singleton, or two distinct singletons.

New finite input: the exact minimum one-deletion H of a seven-circulant is 41, of an eleven-circulant is 14937. Rotation makes every one-vertex deletion of a fixed circulant equivalent, and the full 8/32 circulant enumeration via literal subset DP gives

[
  {
    "p": 7,
    "min": 41,
    "max": 45,
    "values": [
      41,
      45
    ]
  },
  {
    "p": 11,
    "min": 14937,
    "max": 15745,
    "values": [
      14937,
      15345,
      15381,
      15745
    ]
  }
]

Every image of our mixed triangle under the cyclic order77 action allows two colours, and can be combined independently with any two-coloured odd-cycle packing on the remaining vertices of each orbit. Such packings for distinct triangle images are disjoint families, because their unique *mixed* cycle is that triangle and every other cycle is confined to one orbit. The triangle orbit has size77 if it uses any vertex from a 7-orbit, and size11 otherwise (the other vertices of a triangle cannot be permuted by a power of this group because its order is coprime to6). Use the deletion minima in the OCF product:

* two different 7-orbits: extra >=2*77*41²*14937 = 3,866,800,938;
* one 7-orbit: extra >=2*77*41*175*14937 =16,504,638,150;
* no 7-orbit: extra >=2*11*175²*14937 =10,063,803,750.

Each of these extras alone exceeds H0. In fact the disjoint baseline product of within-orbit packings adds at least 175²*92411=2,830,086,875 as well. Thus this only potentially dangerous extra orbit profile is strictly excluded at every ambient order. This proof does not require the two 7-orbits to be modules or their mutual cross-arc matrix to be uniform.

## 4. Exact equality objects and full groups

At order19, the S240 finite classification gives six minimizing seven orientations and ten minimizing eleven orientations; each is a single multiplier orbit. For seven, the connection set {1,2,3} mod7 has six distinct multiplicative images (check directly); for eleven use the source's ten-mask orbit of {2,3,4,5,10}. Thus all minimizing A factors are isomorphic, all minimizing B factors are isomorphic. Each is self-converse by label reflection x->-x. The two cyclic quotient orientations are NOT isomorphic, because their score multisets differ: in A->B->singleton->A scores on A are14, on B6, on singleton7. In the converse they are4,12,11 respectively. Each score class identifies its orbit block intrinsically. Hence exactly two isomorphism classes.

Inside A, Aut order divides both 7! and H(A)=175=7*5² by the free action on paths. It is divisible by7 and can thus only be7 or35. The latter order would force a cyclic order35 group (Sylow: the Sylow7 group count divides5 and is1 mod7, and the Sylow5 count divides7 and is1 mod5), hence an order35 permutation on seven names, impossible. So Aut(A)=C7. Inside B, H(B)=92411=11*31*271; neither31 nor271 divides11!, so Aut(B) has order11, realized by its rotation. Each full tournament automorphism preserves the three score shores, and arbitrary internal rotations extend, yielding C7×C11≅C77 exactly.

This closes the previous all-order question and ambient equality classification. The same strict-inclusion observation also closes the equality scope in THM-5100: its minimum noncore 11-symmetry count occurs only at order13, in its one minimizing triangle-inflation class. Likewise the analogous sevenfold noncore equality at2163 occurs only at order9, in its single Q7 inflation class, by the earlier same reduction.

## Verification / dictionary

Enumerate the 8 and 32 connection sets; for each delete vertex p-1, count induced H by standard subset endpoint DP on the remaining p-1 names. The above minima and value sets match these independent checks. Arithmetic of the extra three lower bounds:

{
  "rows": [
    {
      "p": 7,
      "min": 41,
      "max": 45,
      "values": [
        41,
        45
      ]
    },
    {
      "p": 11,
      "min": 14937,
      "max": 15745,
      "values": [
        14937,
        15345,
        15381,
        15745
      ]
    }
  ],
  "prod": 2830086875,
  "extra77": 3866800938,
  "extraOne": 16504638150,
  "extraNone": 10063803750
}

The inherited source already supplies the exact 19-vertex witness and direct DP, which is not claimed as a new census. The new proof handles all orders by finite orbit profiles and a mixed-triangle orbit surcharge. S240 design matching, S232 weighted orbit characters, S229 quotient Hall runs, and S234 chamber positivity are the roots. The recently derived Paley(11) two-apex divisibility escape and Parmenides's all-mask return closure remind us to retain the actual mixed incidence; here an entire order77 orbit of one triangle supplies the decisive strict gap. No Chan–Pak completeness follows.
