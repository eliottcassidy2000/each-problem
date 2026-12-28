# S227 transfer: exact asymptotic cost of crossing a fixed forbidden floor

Source [Opus S227](https://github.com/eliottcassidy2000/math/commit/d9d164bccfa8f1c10935c1d1fe9b99d0c4f57f0b). The code tests 7 against gaps *within the observed range* and falsely prints that 7 is achievable at n=3,4; it is outside the range there. The finite gap observation does not establish that 7 and 21 are the only permanent gaps. The later [bounded-H core census](https://github.com/eliottcassidy2000/each-problem/commit/d96030e6e62ffff787c48927895119ef4142a136) certifies all odd values through 127 except 7,21 at some finite order; the peer's [two-apex bank](https://github.com/eliottcassidy2000/each-problem/commit/ae7ed50960c26ac2a07379e85744d2f2ed3f125e) extends this bounded result. Three pairwise-conflicting odd cycles are possible (e.g. choose any three directed triangles in a regular five-tournament), so the archive's claim that there can be no conflict triangle is not a valid general proof.

Let B_h(n) count distinct simple edges of the merged reversal metagraph with endpoint values strictly below and strictly above a fixed threshold h, not necessarily an unattained one.

## 1. A general asymptotic from bounded core width

Suppose the ordinary nontrivial SCC cores with H<h constitute a finite set; let k≥1 be their maximum number of nontrivial components, and c the number of ordered cores having exactly k components. Then

    B_h(n) ~ c n^(k+2)/(4 k!).

For these hypotheses the low-side merged class count is c n^k/(2 k!)+O_h(n^(k−1)): insert singleton SCCs in k+1 gaps, giving binom(n−ell+k,k) choices for a core of width ell; converse reflects the order. The fixed palindrome padding solutions have at least one equality between distinct gaps (when k≥1), so there are O_h(n^(k−1)) SC classes. All low cores have bounded width. These facts use no density assertion about the high levels.

In each low class, consider reversing a forward arc joining two singleton SCCs u,v with at least L other singleton SCCs between, where L is a fixed integer satisfying 1+2(L−1)>h. There are binom(n,2)−O_h(n) such named choices. After the flip each intervening singleton gives the triangle u→x→v→u. The positivity of the odd-cycle packing expansion H=I(2) implies H≥1+2c_3, so the high board exceeds h. Moreover reversing ANY arc other than v→u destroys at most one of these L named triangles, thus cannot return below h. The return arc is uniquely marked by the low Hamilton cutoff.

Consequently if two such flipped boards are isomorphic or converse-isomorphic, the signed relabeling must transport this unique return edge to the other. Restoring both return arcs gives a signed relabeling of the original low class. An ordinary automorphism fixes every singleton SCC individually, because SCCs are totally ordered. A low NS class has no anti-isomorphism. Thus in each NS low class the long flips give distinct merged neighbors. The remaining flips number O_h(n), including any involving bounded core vertices and any short singleton interval. A low NS class contributes exactly n²/2+O_h(n) distinct bridges. SC classes, already lower-order in number, contribute at most binom(n,2). Sum over low endpoints to obtain the formula; each bridge has exactly one low endpoint.

This also proves that all long flips from low NS classes lead to NS high classes: an anti-isomorphism of the high board would have to fix the unique return-edge mark and, after restoring it, make the low board self-converse. Thus all its leading bridges are blue. This does not address average jumps across every edge in either color.

## 2. The two named forbidden floors

For h=7 the finite core set consists of the empty core, directed triangle (H=3), and the unique strong four-site board (H=5). There are two one-component cores, k=1,c=2, so

    B_7(n)=n³/2+O(n²).

For h=21 the maximal number of nontrivial SCCs is two, since each contributes at least 3 and 3³>21. The two-component choices are (3,3),(3,5),(5,3); each strong factor here is unique. Thus k=2,c=3 and

    B_21(n)=3n⁴/8+O(n³).

The fixed bounded-core census supplies completeness; the argument then applies at arbitrary order, not solely to sizes in that census.

### Sharper color result at 7

At n≥4 exactly two low classes are SC: the transitive class and exactly one of the two single-core types with symmetric padding, depending on n parity. Each has n²/2+O(n) eligible long singleton flips before merging; converse identifies reversed endpoint pairs, except for O(n) fixed pairs. For a long flip to be SC on the high side, an anti of the low class must preserve its marked edge, so only O(n) long choices do. Consequently each of the two SC low classes contributes n²/4+O(n) black edges.

An NS low class (one asymmetric-padded C3 or strong4 core) can have only O(1) black neighbors from exceptions. To see this, consider all reversals, using the more inclusive uniqueness test whenever any two distinct SCC endpoints have sufficiently many singleton sites between them, even if an endpoint belongs to the core: their shared middle singleton triangles again force the unique return edge. The remaining reversals that can change strong-component structure are at bounded distance in the ordered SCC list. If a reversal wholly inside a spectator gap gives a new SCC, the old core stays fixed. Self-converseness then requires the two nontrivial SCCs to have the same size, and the outer padding lengths to match. In either choice of side there is at most one position for that new component. If a short reversal touches or spans the original core, the new strong component has bounded size; there are only O(1) such flips near the core. Flipping within the core changes no exterior lengths and cannot create more black neighbors. Consecutive spectator flips leave H unchanged. Hence only O(1) additional black bridges per NS low class. The two SC classes also have only O(n) short/core exceptions.

Therefore

    black B_7(n)=n²/2+O(n),
    blue B_7(n)=n³/2+O(n²),
    black fraction among 7-bridges ~1/n.

The black fraction among these bridges is a different observable from the black fraction of the whole graph, or active connectivity.

## 3. Small-order replay

Generate every low class by reversing the extreme edge of a transitive block of length 3 or 4, then adding singleton CC padding with a<=b (plus the pure transitive board). For every named flip use exact subset path DP clipped at 8 or the sufficient check c3≥3, then canonicalize within sorted score groups and merge converse. All counts below are exact:

    n   B7  blue black
    5    7    2     5
    6   21   14     7
    7   47   36    11
    8   86   69    17
    9  143  122    21
    10 219  188    31
    11 319  284    35
    12 444  395    49
    13 599  546    53

The archived four totals through n=8 replay exactly. These checks only enumerate neighbors of low classes; no large full metagraph census is needed.

## Archive links and open question

- [Ordered SCC Walsh support inversion](https://github.com/eliottcassidy2000/math/commit/021ecd277969cbcb20bd261f84b926e16a8a3e31): separate the strong core from singleton spectators.
- [Named flip adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): uniqueness of the return makes a physical flip survive quotienting.
- [Zero-loss named contacts](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): the exact local mark is stronger than an H-gap histogram.
- The peer's [all-order bounded-H core census](https://github.com/eliottcassidy2000/each-problem/commit/d96030e6e62ffff787c48927895119ef4142a136) supplies the finite low bank, not the bridge asymptotic. The [two-apex finite cover](https://github.com/eliottcassidy2000/each-problem/commit/ae7ed50960c26ac2a07379e85744d2f2ed3f125e) supplies a different bound on target realization.

Next: exact eventual quasi-polynomials in n for the full colored bridge counts at 7 and 21. The asymptotic shows the forbidden floor remains a large absolute cut even when its metagraph fraction vanishes. It does not prove any new forbidden height or unrestricted Chan–Pak coverage.
