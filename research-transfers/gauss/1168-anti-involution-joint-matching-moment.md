# Transfer 1168 — the joint anti-involution count from alternating matching components
Source: https://github.com/eliottcassidy2000/math/commit/e895e97296c2ec0b3a348ae66c09b3423f83197a (S20ci).
The source now correctly counts SC classes with signed Burnside. Here we recover a different distribution: the second factorial moment of the number of anti-involutions in a uniform labeled tournament. It exposes when anti-chart multiplicity is a genuine overlap rather than counting distinct boards.

Let n=2r+f, f=0 or1. Fix a vertex involution a with r transpositions and f fixed sites. Every anti-involution of a tournament has this type. A second involution b of the same type superposes its pair matching on a. The union consists of alternating cycles on 2l vertices (including common 2-vertex matched edges, l=1), and, if f=1, one alternating path on h=2k+1 vertices joining the two fixed sites (h=1 when they agree).

## Exact simultaneous count
The permutation g=ab acts on an alternating cycle of size2l by two l-cycles; on the unique path it is a single h-cycle. If any l is even no T can admit both anti-maps, since g would have even order and cannot be an automorphism of a tournament. For all l odd, put
    O(g)=∑(c_i−1)/2+∑_{i<j}gcd(c_i,c_j),
where c_i are these g-cycle lengths. Then exactly 2^{(O(g)+r)/2} labeled T admit both a and b.

Proof: first impose ordinary g invariance; because all c_i odd, one independent oriented bit per pair-coordinate orbit. The involution a conjugates g to g^−1, so acts on that set of coordinates with possible sign. For a paired alternating component choose coordinates u_i,v_i with g increasing both and a(u_i)=v_{−i}; the l cross-orbits v_j−u_i=d are fixed as unordered orbits and reversed in oriented sign, so each gives one unconstrained bit for imposing the anti condition. Internal pair-orbits of the two g-cycles are exchanged. On the optional odd path's single g-cycle, a acts by reflection, fixing and reversing each of its (h−1)/2 internal distance orbits. Between different components any orbit is exchanged unless both cyclic vertex orbits are individually fixed by a, but there is at most one such cycle (the path). Thus the number of fixed pair-orbits is ∑ l+(h−1)/2=r, all with the required reversal sign. Remaining O−r pair-orbits are exchanged in pairs and each such pair contributes just one bit. Done.

## Enumerating the second matching
For f=0 take k=0, no path. For f=1 choose k labeled a-pairs in the path from a-fixed site, in order, with one binary orientation per pair; number (r)_k 2^k. Partition remaining r−k a-pairs into components of odd lengths l with multiplicities m_l. A given block of l pairs has 2^{l−1}(l−1)! b-matchings giving one alternating cycle (cyclic block order and orientations, modulo reversal; l=1 gives1). The number of b for that type is consequently
    N(k,m)=r! 2^k ∏_l (2^{l−1}/l)^{m_l}/m_l!,
with ∑l m_l=r−k; for f=0 interpret k=0. This formula can be summed by integer partitions only.

Set A_n=n!/(2^r r!), number of a's. Let X count anti-involutions of a uniform labeled T. Then
    E X=A_n 2^{r²+rf−M},
    E X²=A_n 2^{−M} ∑_{k,m} N(k,m)·2^{(O(g)+r)/2},
and E binom(X,2)=(E X²−E X)/2. This is exact at every order (no independence assumption). At n=3 each a has four fixed boards and its two other b have two common boards each; E X²=3. At n=4 two unequal matchings have an alternating 4-cycle, so no simultaneous T, and E X²=E X. At n=6 an a has 512 fixed boards and eight b's on one alternating6-cycle contributing 16 each, giving total ordered joint receipts15·(512+8·16)=9600. The ordinary first moment is 15·512=7680; neither is the labeled SC count7040. Thus anti overlap is physical, and the second moment gives a sharp accounting starting point for Bonferroni on the union of anti charts.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9b4721f5e2c37669bfc45f3d06a43910ed802164 — kps-2026-07-09-S125: Schur deficit formula (LRCSchurRigidity.schurCount_add_sdiff_eq_choose, sorry-free) -- E3 S + #(2-subsets {x,y} with y-x not in S) = C(k,2); the injection (a,b)->{a,a+b} bijects onto realised 2-subsets so deficit=|pc2\realised|. E3-axis structural core of the Freiman ladder = analogue of opus restrictedSum_eq_freimanChain; turns 'E3 near max' into 'few missing differences' (THM-681 W0>0.08 branch); deficit=0 recovers my rigidity. session log
- https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551 — opus-2026-03-05-S6: Tribonacci web research — interval graph structure, Chudnovsky-Seymour
- https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5 — opus-2026-03-16-S90bt: D2 should be V4 but is Q8 for fermions, D4 becomes 2D4, Bott 8 = where D4 and Q8 coincide
This extends the preceding fixed anti-involution gate (https://github.com/eliottcassidy2000/each-problem/commit/9076fc778c67a3320f1e4110fbdf04cf3bf7661d) by a signed matching overlap register. It is a moment of the chart count, not a full distribution or an ordinary Hamilton-count selector.

Exact integer partition replay, n=1..11, columns n, total single anti-involution receipts, total ordered joint receipts: [[1,"1","1"],[2,"2","2"],[3,"12","24"],[4,"48","48"],[5,"960","1920"],[6,"7680","9600"],[7,"430080","618240"],[8,"6881280","7311360"],[9,"990904320","1107025920"],[10,"31708938240","32065044480"],[11,"11161546260480","11441027727360"]].

Independent exhaustive signed-action check n=3..6: [[3,12,24,{"1":6,"3":2}],[4,48,48,{"0":16,"1":48}],[5,960,1920,{"0":320,"1":600,"3":80,"5":24}],[6,7680,9600,{"0":25728,"1":6720,"3":320}]] (n,single receipts,joint receipts,histogram of X). All agree with partition formula.
