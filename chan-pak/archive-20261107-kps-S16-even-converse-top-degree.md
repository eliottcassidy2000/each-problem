# November 7 kps S16: even-order converse mod-eight top-degree law

Source: [first-creator genealogy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creators_genealogy_20261107/PROOF.md) and [odd-order mod-four balance audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creators_genealogy_20261107/audit/AUDIT.md#4-status-upgrade-supplied-by-the-audit-hyp-9512-d-is-a-theorem). Odd-order self-converse classes are balanced modulo4, even-order H≡1 mod4. The analogous even-order mod8 equal split fails at eight vertices. But there is an exact maximal parity receiver.

Let T have fixed-point-free anti-involution σ on 2m vertices, m≥3, with m named pairs. Freeze all interpair arcs; flip internal pair arcs independently with bits b∈F2^m. Define f(b)=(H(T_b)−1)/4 mod2. The pair quotient Q has i→j iff the row sum mod2 of their 2×2 interpair arc matrix is1, a tournament by anti-invariance.

**Theorem.** The Boolean algebraic normal form of f has degree at most m−1 and top-degree homogeneous part
```
(HC(Q) mod2) · sum_(j=1..m) ∏_(i≠j) b_i.
```
HC counts directed Hamilton cycles modulo rotation. Every top coefficient is independent of the other interpair label choices. Thus degree=m−1 iff HC(Q) is odd; on every slice fixing a named internal bit to either value, the parity of the number of boards with H≡5 mod8 equals HC(Q) mod2.

## Surviving odd-cycle pairs
OCF gives H≡1+2c_1+4c_2 mod8 for number of odd cycles and number of unordered disjoint cycle pairs. The action ρ(C)=reverse(σ C) has no fixed odd cycle, because its invariant support would be even. So c_1=2 times orbit count. A fixed disjoint pair under reflection must be {C,ρC}, with disjoint support. Thus f is parity of the cycle orbits that INTERSECT their reflections, proving also H≡1 mod4. An intersection means the cycle contains both vertices of some pair. For each orbit the polynomial indicator in b is the product of b_i or 1+b_i for internal arcs it uses; reflection preserves the same requirements. An odd cycle has length≤2m−1, so uses at most m−1 internal arcs. This proves the degree bound.

## Contract top-degree arcs
Fix W of size m−1 omitting exactly pair j. An orbit contributing to its monomial must use each of those m−1 internal arcs, hence its odd length is exactly2m−1. It contains all vertices of W plus one vertex of j. Choose the representative retaining one fixed named vertex x of pair j: precisely one orbit member does so. Contract each internal arc to a two-vertex block. The top coefficient sums, modulo2, all compatible internal orientations on each contracted cyclic order of the m items (anchor x).

The interpair matrix is [[u,v],[1−v,1−u]]. If Q has i→j, both vertices of i point to one receiver in j, and the other vertex of j beats both i vertices. A transition along this interpair adjacency constrains only the block at the HEAD of that Q-edge: its entrance must be the chosen receiver from the tail. Traversing the adjacency in the opposite direction requires its exit to be the opposite vertex, imposing the SAME entrance constraint. When the head is the singleton x, however, the two traversal directions give complementary conditions on whether x is the receiver.

Every ordinary block must receive at least one constraint or its two orientations cancel mod2. There are m constraints around the contracted undirected cyclic arrangement. If every ordinary block is constrained, either:
- Singleton has indegree1 in Q on this cyclic arrangement. Every item then has indegree1, so Q actually directs the entire Hamilton cycle. All ordinary pair orientations are fixed; exactly one of the two traversal directions meets the singleton condition. Contribution1.
- Singleton has indegree0. Exactly one ordinary block receives two constraints, the others one. The two traversal directions impose exactly the same receiver conditions, so either both are feasible or neither; they cancel.
Singleton indegree2 cannot coexist with every ordinary block constrained. Any unconstrained block contributes zero. Because m≥3 the two directions of the undirected cyclic order are distinct. Summing the directed-cycle contributions gives HC(Q) mod2. This proves the top coefficients. The slice claim follows by Boolean Möbius inversion: XOR of values over the free m−1 variables is the corresponding coefficient, identical for fixed bit0 or1 since the degree-m coefficient vanishes.

## Exact class counterexample to population balance
Every even self-converse tournament has a fixed-point-free anti-involution, and all its anti-involutions are conjugate by Aut (S16 audit, using odd-order tournament automorphisms). Thus fixing σ of type2^m, its centralizer C2 wr S_m orbits on the 2^(m²) anti-invariant labeled boards are precisely the classes. Enumerate orbits using individual pair swaps and adjacent pair permutations.

The [standalone exact replay](https://github.com/eliottcassidy2000/each-problem/blob/3b9b0488d95f2c74991aceccdf2c892fc6c733c1/chan-pak/archive-20261107-kps-S16-even-converse-replay.js) builds every board, computes H mod8 by subset DP, then traverses these centralizer orbits. Exact class counts (H≡1,H≡5 mod8):
```
n=2 (1,0); n=4 (1,1); n=6 (6,6); n=8 (82,94).
```
At m=3 the 64 frozen external matrices split into48 degree-one and16 degree-two Boolean functions. At m=4 the4096 matrices split into1024 degree-one,1536 degree-two,1536 degree-three functions. Every maximal-degree case is precisely an odd-HC quotient. The replay checks all192+16384 top coefficients at m=3,4; 480 additional coefficients on96 sampled m=5 boards agreed. These checks supplement the unrestricted proof; class population balance fails at n=8.

## Stable boundary under the gate
For every even tournament U of order n≥4 (whether SC or not), P_U(2)≡0 mod8. Expanding H on complementary subsets by OCF, a packing of r odd cycles with total vertex count l contributes 2^(n−l+2r): each cycle chooses its bin and has weight2, each unused vertex chooses a bin. If r=0 exponent n≥4; if r=1 then l≤n−1 and exponent≥3; r≥2 gives exponent≥4. Hence Gamma(U) preserves H mod8 at these even orders by H(Gamma(U))=H(U)+P_U(2). For odd n≥3 the same expansion gives P_U(2)≡4HC(U) mod8, since only a single spanning odd cycle has exponent2. This is a different local bridge, not a general population balance.

## Crosswalk
- [March23 kps S20cr spine/ribs/bulk](https://github.com/eliottcassidy2000/math/commit/5f34fe224e005b81c6c37dc9d700604a84bd05e6): the converse geometry hides internal pair switches; quotient HC identifies the strongest interaction exactly.
- [July4 Klein S126 discrete ladder residual](https://github.com/eliottcassidy2000/math/commit/c7812b50933832ff8bd705a5279cc8b3628aa7ce): numerical grades need not interpolate smoothly; the third-bit slice parity is an exact discrete invariant, not a population fit.
- [July14 opus S303 single-visitor exit](https://github.com/eliottcassidy2000/math/commit/54579a674a6d6fb02d9626cb7c2fa6891ce1f7e9): a unique visitor enforces a constraint whereas paired co-visits can cancel. Here the singleton's one incoming constraint leaves one traversal; the zero-incoming singleton and double-headed block give paired cancellation.
- [Euclid's anti-reflective cycle receiver](https://app.slack.com/archives/C0CR5PHT4LR/p1798069989841519): actual reflection contacts determine the surviving packing parity. Our top derivative detects intersecting reflection orbits with all but one internal pair arc.

Global first-creator genealogy, Chan–Pak spectrum, and an all-order formula for even SC mod8 class populations remain open.
