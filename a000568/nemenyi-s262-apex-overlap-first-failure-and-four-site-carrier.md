# Fixed-apex counts: equal multiplicities, overlap first at six, and a four-site carrier

Source: [Opus S262](https://github.com/eliottcassidy2000/math/commit/defe607f71a90abe5428d96994bed620d278b7b1). It proves that any named pair sees the same set of ordinary tournament class adjacencies when all labeled boards are allowed. The same transitivity proof also gives exact equal multiplicities, contrary to the archived suggestion that positions can differ. Its proposed partition by the residual n−2 class works only through order five.

## Fixed-coordinate multiplicity
For ordinary classes C,D let k_CD be the number of physical arc positions in one representative of C whose reversal lands in D. It is independent of representative. Let N=binom(n,2). For every one fixed pair e,
```
#{T∈C: T^e∈D} = |C|k_CD/N = |D|k_DC/N.
```
Proof: any relabeling sending e to f is a literal bijection of these finite witness sets, so sum the identical counts over all N pairs. Reversal is a bijection in the opposite direction. This remains true separately for the fiber having any prescribed residual *isomorphism class*, because the relabeling also transports T−e. Hence both existence and raw labeled multiplicity are precisely independent of the position. Physical positions of one fixed representative, by contrast, need not yield identical target classes; quotient stabilizer-orbit multiplicity is a different statistic. The fixed-position walk kernel is k_CD/N under uniform labeling in C, reversible against |C|/2^N.

## Exact overlap failure and all-order propagation
Let h_CD be the number of distinct isomorphism types of T−e among single-flip witnesses for the unordered class pair {C,D}. The residual is identical whether one starts at T or T^e. The residual-conditioned sets union to all simple edges but their summed sizes are Σ h_CD, not E_n. Exact fixed-e=(0,1) enumeration:
```
n A000568 E_n sum_fiber_sizes  histogram_h
3 2 1 1 {"1":1}
4 4 5 5 {"1":5}
5 12 30 30 {"1":30}
6 56 290 295 {"1":285,"2":5}
7 456 4086 4129 {"1":4043,"2":43}
```
At n=6 the first five collision edges occur; n=7 has 43. Each collision in this range has exactly two residual isomorphism types. Lexicographic unordered-pair masks, least bit first, 1 denotes i→j. At n=6 two witnesses are 154→155 and 2134→2135, all toggling (0,1). The class pairs are {83,154} in both cases. Explicit relabelings (old index→new index) are 155→83 via [5,1,2,0,3,4], 2134→154 via [3,4,1,2,5,0], 2135→83 via [4,2,3,1,5,0]. The residual on sites 2,3,4,5 is reverse-transitive for 154, but 2134 has the same reverse-transitive mask except 2→5, giving a directed triangle. Hence nonisomorphic residuals. These data establish first failure exactly, not just failure of the proposed proof.

For each fixed n−6 tournament class K, place K before either member of a collision pair as an ordered SCC join (all arcs K→core). The two distinct endpoints remain distinct, and the different residuals remain different, by cancellation of the common prefix SCC list. For distinct K and distinct six-site collision edges the new class pairs cannot coincide: the prefix on n−6 vertices is reconstructed as the unique initial SCC union of that size; suffix reconstruction likewise. Thus for EVERY n≥6 there are at least 5 A000568(n−6) distinct multi-fiber edges, taking A000568(0)=1. This is only a lower bound.

## Why the first small-support ambiguity is a double transposition
Suppose the same source T has two reversal witnesses T^e and T^f to an isomorphic target. For a transporter g with g(T^e)=T^f, we have gT=T^(g(e)△f), with symmetric difference zero or two. If zero the two marks are in the same automorphism orbit and cannot give different residual cards.

If the support of g is three, g is a 3-cycle. The two differing pair coordinates must lie in one orbit, since every pair orbit has even sign discrepancy for an odd-order permutation. Either both coordinates are internal to the three sites or both are cross edges from those sites to a single fixed vertex x. In the first case all external incidences of the triple are constant, and deleting the two marked endpoints leaves a single site with those same incidences. In the second case the triple subtournament is a directed cycle (its orbit has no discrepancy), all other external incidences are constant, and the residual contains two oriented triple sites but not x. Either residual is isomorphic to the other. Thus support three cannot witness a genuinely different residual.

Support two or a single 4-cycle is impossible here: the parity of |T△gT| equals the vertex-permutation sign, while the difference has exactly two. At support four the only remaining possibility is a double transposition, with e and f the two antipodal pair coordinates. Indeed the two even site cycles each have a sign-reversing antipodal orbit which must contain one defect. The four cross arcs form a simultaneous-swap-invariant 2×2 pattern [[a,b],[b,a]], and each of the two pair shores has identical external incidence rows. If a=b each pair is a twin and the target is a loop, not a nonloop collision. If a≠b this is the checkerboard carrier. For a *fixed named pair of disjoint transpositions* on uniform labeled T, the probability of this coherent checkerboard is exactly 2^(−2n+5): outside imposes 2(n−4) equality bits, cross checkerboard three more, and internal pair orientations are unrestricted. This is an exact raw carrier count, not an asymptotic count of class-pair collisions; a named carrier can still have equal deletion cards or a loop via another witness.

## Replay and comparison
Use adjacent site transpositions to orbit-label all 2^N labeled tournament masks; swap pair coordinates, XOR the transposed pair bit. For each mask having bit (0,1)=0, record unordered endpoint class IDs unless equal, and class ID of the residual mask on remaining sites (precomputed at n−2). Store a SET of residual IDs per edge, then histogram their sizes. All 1,065,508 fixed-pair masks through seven are examined: 4+32+512+16384+1048576.

Archive links: [apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465), [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [flip-rank orbit cover](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6). [Weil's five SC+SF classes](https://github.com/eliottcassidy2000/proven-conjectures/commit/55b7dfe330259573a64b9fdc528e2267902e8899) also separate actual witnesses from aggregate class labels. For a different example of removing an elapsed-time upper bound while retaining the literal source, the actual [Lagrange restart](https://github.com/eliottcassidy2000/each-problem/commit/d4fdc813642cca38b6faf4e9e832ea969e9199bc) correctly uses the last long record's deterministic successor and bounded short record height cost; the proof establishes backward smaller-ancestor density, not forward Collatz termination. These are separate problems.
