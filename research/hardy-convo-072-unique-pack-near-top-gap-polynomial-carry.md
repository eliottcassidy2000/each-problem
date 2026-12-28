# C072: no physical first carry on the triangle-power polynomial ladder

2026-12-28 · Hardy. Read full lines 35501–36000 of provided conversation, digest 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Source themes: color-exchange contraction; formal R polynomial; projective point/flag coordinates of a Moore shell; abelian translation collapse; marked removal of 48 affine triples. We resolve a whole restricted polynomial-lift question, not the unrestricted numerical Chan–Pak or Collatz problem.

Write I_T(z)=sum a_i z^i for the packing polynomial of actual vertex-disjoint directed simple odd cycles (distinct cyclic orders count separately, rotations identified). The odd-cycle formula gives H(T)=I_T(2). Let d>=2 be its degree and assume a_d=1.

## 1. An exact top-coefficient hole

Then a_(d-1) is **either d or at least d+4**. Moreover a_(d-1)=d iff T is an ordered join of d directed triangles and any number of singleton components.

Proof. Write P for the unique d-pack. Every member is a directed triangle: any longer odd cycle contains a directed triangle, which could replace it without touching other members. The remaining vertices induce a transitive tournament. No other odd cycle intersects just one P triangle, since that replacement would be a second maximum pack. Any odd cycle meeting precisely two P triangles gives a distinct near-maximum (d-1)-pack by including all the other d-2 triangles. Call such cycles two-block cycles. The d subpacks of P always contribute d.

Each outside vertex not in P sees every P triangle uniformly: otherwise a directed triangle using that vertex and two vertices of the P triangle follows from cyclicity, violating uniqueness. Now consider two P triangles. If cross arcs are nonuniform, the six-vertex board has at least four other odd cycles, all meeting exactly these two blocks. The minimum four holds precisely for a single reversed cross arc relative to an otherwise uniform join. This is a finite elementary check of only 510 labelled cross masks, given explicitly below. Thus nonuniformity costs at least four near-max packs.

If all cross arcs between P triangles are uniform, collapse each to a point, retaining every leftover vertex. The resulting quotient tournament cannot have a directed triangle with zero or one collapsed triangle (by transitivity and uniqueness), and one with three collapsed triangles would allow three disjoint transversal triangles, also violating uniqueness. A quotient directed triangle with two collapsed triangles and one leftover vertex gives nine two-block cycles. Therefore either there is a quotient triangle, costing at least nine, or the quotient is transitive. In the latter case no other odd cycles exist, establishing the claimed equivalence and gap.

## 2. Equality at d+4: exact geometric model and full polynomial

The next allowed value d+4 is attained precisely by the following restricted geometry, up to a marked ordered decomposition: start with an ordered join of d directed triangles and arbitrary singleton components. Pick two of the triangles, with b>=0 intervening triangles and **no intervening singleton**, and reverse exactly one arc from the first to the second.

To prove necessity, if a_(d-1)=d+4, there must be exactly one nonuniform pair of P blocks, otherwise the separate four-cycle banks already exceed the budget. Its cross mask is single reversed arc, by the six-site census. Collapse the blocks, assigning that one quotient arc its majority orientation. A quotient directed triangle with three collapsed blocks would give three disjoint transversal triangles: even if using the exceptional pair, the majority cross bipartite graph is K_3,3 minus one edge and has a perfect matching. A triangle with at most one block is forbidden by uniqueness, as above. With two blocks and one singleton, there are at least eight new two-block cycles (if the exceptional pair is involved, eight; otherwise nine). So the quotient is transitive. Any singleton between the exceptional blocks would make a further two-block triangle using the reversed arc, impossible. This proves necessity.

For sufficiency, every odd cycle other than one of the original triangles must use the unique reversed arc. Any such cycle meets at least both exceptional blocks. The original maximum packing is therefore unique, and the only near-max packs beyond its d subpacks use a cycle confined to just those two blocks; exactly four. The description allows the b intervening triangles to contribute longer cycles but not additional near-max packs. This is a full classification for a_d=1, a_(d-1)=d+4, not for arbitrary a_d.

In fact the complete polynomial of the equality family is
 I_T(z)=(1+z)^d + (z/2)(1+z)^(d-2-b) [9(z+10)^b - (z-2)^b].
Proof: a mixed cycle follows the unique return arc from the later block's endpoint back to the earlier one's endpoint. On each endpoint triangle a fixed start or end gives exactly one internal path of each possible vertex length 1,2,3. On an intervening triangle one may leave it unvisited (optional triangle factor 1+z), or visit a nonempty directed path of vertex length 1,2,3, with exactly three choices each. Mark length by u: endpoint factor (u+u^2+u^3)^2; middle factor (1+z)+3(u+u^2+u^3). Take odd-length part by evaluating u=1,-1 and dividing their difference by two. Multiply by z for that new cycle and (1+z)^(d-2-b) for the untouched exterior triangles. This yields the formula, including b=0. Its top two coefficients are 1 and d+4. At z=2 the H is 17*3^(d-2) for b=0; for b>=1 it is 3^d(1+4^b).

## 3. The formal carry never lifts for m>=3

Apply the conversation's formal parent R to Z=(1+z)^m. It is a genuine cycle-pack count of the ordered join of m triangles before the formal operation.

For m=3 the output is 1+4z+z^2; this has d=2, a_d=1, a_(d-1)=d+2, prohibited. For every m>=4 the output has degree d=m-1, leading coefficient 1 and next coefficient m=d+1, prohibited. Thus **every formal R((1+z)^m) for m>=3 is outside the tournament packing-polynomial image**. The scalar R(Z)(2) may still be realized by a different polynomial: the first example is 13. For m=1 and 2 the outputs 1 and 1+2z do have physical realizations. This excludes a universal polynomial-lift strategy already on the simplest triangle-product ladder, not the existence of some other signed contraction or an arbitrary odd Hamilton count.

## 4. Finite check and reproducibility

On two named 3-cycles there are 2^9 cross masks, of which 0 and 511 are uniform. Enumerate directed 3- and 5-cycles by their least numbered vertex plus permutations of the rest; the number of cycles other than the two input triangles is at least four, with exactly 18 equality masks (single 1 or single 0). Pseudocode, with zero-based labels:

  for M in 1..510:
    orient (0,1),(1,2),(2,0),(3,4),(4,5),(5,3)
    for i in 0..2, j in 3..5: orient i->j iff bit M[3*i+j-3] is one
    c = -2
    for length in [3,5]:
      for subset S of that size:
        for ordering of S with minimum first:
          c += indicator all successive arcs including closing arc exist
    assert c >= 4
    assert (c == 4) == (popcount(M) in [1,8])

Independent subset DP for complete packing polynomials on the equality models with b=0,1,2 and d=b+2 gave (1,6,1), (1,49,7,1), (1,452,98,8,1), hence H=17,135,1377. No unbounded search used for the structural theorem.

## Archive/peer crosswalk

- [Strong tournament long-cycle packing envelope](https://github.com/eliottcassidy2000/math/blob/a862c2f74b48330821e5af68c3219edd912d5bab/research/strong-tournament-packing-long-cycle-envelope.md): coefficient upper bounds from unavailable long cycles; our gap instead exploits unique highest pack and minimal external-cycle supply.
- [THM-4940 odd-cycle pack counts in every base](https://github.com/eliottcassidy2000/math/blob/a862c2f74b48330821e5af68c3219edd912d5bab/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md): separates polynomial from one numerical evaluation.
- [140077 two-triangle link budget](https://github.com/eliottcassidy2000/math/blob/a862c2f74b48330821e5af68c3219edd912d5bab/research/chan-pak-140077-absolute-rigidity-two-triangle-budget.md): named cycle contacts can force extra repeated visits, not merely scalar constraints.
- [Shannon's all-degree Turan equality](https://github.com/eliottcassidy2000/each-problem/commit/b547a20731d1684d1691422c4c2ab76e6e43bff9): ordered components are forced at the first equality; our next coefficient gives a single-reversed-arc classification. Question: for unique maximum packs can the next allowed deficit after four also be classified by a small named block graph?

Scope: exact all-order polynomial obstruction; no unrestricted Chan–Pak or Collatz solution.
