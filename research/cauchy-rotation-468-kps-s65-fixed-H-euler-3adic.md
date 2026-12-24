# S65 transfer 468: exact 3-adic Euler ambiguity at one Hamilton count

Source: [kind-pasteur S65](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8). The archived congruence H=I(-1) mod 3 is valid, with I the disjoint odd directed-cycle packing polynomial (including the empty pack). The claimed realization of all odd H≥27 does not follow from a nonnegative formal coefficient vector. The preceding [S64 transfer](https://github.com/eliottcassidy2000/each-problem/commit/4c5097a2645cfaba89cf35e58f40b77dfe63b384) separately proves the all-order exclusions H=7,21 by strong-component size reduction and finite census.

## Theorem
For each r≥1 and k≥3^(r−1)−1, among tournaments of exactly 8k vertices and H=25^k, the achievable residues of I(-1) modulo 3^r are exactly the entire coset 1+3 Z/(3^r). (For the trivial k=0 case use the empty tournament or take k≥1.) Within the explicit family below the number of distinct residues is min(k+1,3^(r−1)); two members indexed j,j' have exact difference valuation 1+v_3(j−j') for j≠j'.

## Physical factors
Use bit rows with bit i indicating an outgoing arc to vertex i (zero-based).
A: rows [50,8,3,5,14,30]. Its odd directed cycles, each rotated to begin at its least vertex, are
013, 04132, 042, 04213, 043, 05132, 052, 05213, 053, 05413, 05432, 132.
No two are disjoint: two would have to be triangles with complementary supports, and direct inspection of the seven triangles shows none. Thus I_A=1+12x. Pad by two singleton SCCs to an eight-vertex block; this adds no cycles. H_A=25 and E_A=I_A(-1)=−11. The direct subset/end-point Hamilton path recurrence also gives 25.
B: take the ordinal sum of two copies of the four-vertex tournament with bit rows [8,1,3,6]. Its two odd cycles are 031 and 032. Hence I_B=(1+2x)^2, H_B=25 and E_B=1. Both factors now have exactly eight vertices.

Form an ordinal sum of k blocks with j of type A and k−j of type B. All cycles lie in individual blocks and every Hamilton path concatenates their Hamilton paths in order. Hence H=25^k and E=(−11)^j. This is an actual tournament construction, not merely an arithmetic vector.

## Exact precision
The general congruence I(2)≡I(−1) mod 3 forces E≡1 mod 3 here. Since −11=1−12, v_3(−11−1)=1. For nonzero integer h, the binomial expansion or lifting-the-exponent gives v_3((−11)^h−1)=1+v_3(h) (negative exponents interpreted as 3-adic units). Thus −11 generates the full multiplicative group of principal units modulo 3^r, of order 3^(r−1). Taking j=0,...,k realizes precisely min(k+1,3^(r−1)) different residues. No other class is possible by the congruence. In particular, beyond the sole mod-3 congruence there is no uniformly stronger restriction on Euler residue from knowing H alone: for the specified fixed size and H, every allowed higher digit occurs.

This is a fixed-H family with SCCs, not a claim for strongly connected or prime tournaments. The exact same two factors also yield distinct ordinary Euler values at every j, so no unbounded precision can be recovered from H and order alone.

## Replay
Enumerate directed simple cycles by DFS beginning at their least vertex, accepting an odd length≥3 if the last vertex points back to the first; check disjoint supports. The displayed cycle lists give a complete finite certificate (there are at most 6 vertices in the nontrivial factor). For r=1,...,10 the period prediction can be directly replayed with modular multiplication by −11.

## Connections
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): one scalar can leave an entire evaluation direction unseen.
- [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): the point −1 and point 2 coincide modulo the ramified prime 3 but their higher jets separate.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): arithmetic eligibility is not a construction; the bit-row factors supply actual realizability.
- Peer [named sector cumulants](https://github.com/eliottcassidy2000/each-problem/commit/548e108ecca42f3e4d045ed76f7b40726bfb90cd): an exact exponential-sum law is a marked read that can persist after a coarse scalar collapses. Here a multiplicative independent-block choice generates a full local unit group.

Open next: can a strongly connected family realize the same full coset at fixed H and order? The ordinal concatenation proof does not establish it.
