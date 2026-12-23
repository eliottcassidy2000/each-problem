# KPS S27: a one-pivot membership theorem and exact ordinal-sum closure boundary

Sources: [Session 312 chart characterization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md), [S27 corrected proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s27_chart_spectrum_20261113/PROOF.md), [audit M1/M2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s27_chart_spectrum_20261113/audit/AUDIT.md). G is the ordinal/C3 grammar; C is its switching closure, equivalently chi(det) over projectively distinct Q3 points. The first draft's multiplicative equality was corrected. We give a new exact replacement for the missing ordinal-sum membership check.

**Theorem 1.** For any named vertex v, switch precisely its outneighbors to turn v into a sink, then delete v. Denote the result R_v(T). Then T in C iff R_v(T) in G. Thus one pivot suffices; no enumeration of 2^(n−1) switch sets.

Proof: membership is switching invariant. If the normalized tournament has a Q3 chart, apply an SL2(Q3) coordinate change carrying its nonzero pivot vector to (0,1). For every other vector (a_i,b_i), projective distinctness gives a_i != 0, and the arc to the sink says chi(a_i)=+1. Rescale by a_i^(-1), with positive chi, so all these vectors become (1,x_i) with no switch. Their determinant signs chi(x_j−x_i) are exactly the digit-trie orientation in G by S312. Conversely R_v in G admits adjoining a sink by an ordinal join; undo the original switch. This proves the equivalence for EVERY pivot. The membership algorithm now uses only ordinary modular decomposition for G (linear quotient or C3 quotient at every internal node).

**Theorem 2.** If T has at least two SCCs, T in C iff T in G. In fact, for any nonempty A,B, A=>B is in C iff BOTH A,B lie in G.

Proof: if A=>B in C, choose b in B as pivot. None of A is switched, so A is an induced subtournament of R_b, hence belongs to hereditary G. Choose a in A as pivot: all B is switched uniformly, so B's internal tournament is unchanged; again B in G. Converse follows by ordinal closure of G. Apply to SCC partition, or induct by splitting. This also proves the exact all-order criterion for adding either a singleton source or sink: a chart T survives iff T was in G. An ordinary grammar member may be strong and nontransitive; no claim that every strong chart member lies in G.

**Spectrum consequence.** Write P for Hamilton values of strong C members and D for those of strong G members, including singleton value 1. Then
    H(C)=P union Monoid(D).
The preceding audit's extra composite omissions arise precisely because a factor may need a strong C\G realization. A composite need not be tested over all ordinal arrangements; instead compute the ordinary multiplicative closure of strong G counts, and separately strong C counts. For target h, Busch bounds each strong component, yielding a finite exact test, now WITHOUT intercomponent checks. This is not an unrestricted Chan–Pak criterion and does not resolve infinitely many chart prime omissions.

Independent exhaustive verification: all 33,866 labeled tournaments of orders 2..6; independently test all switches against recursive ordinal/C3 decomposition and compare to a single sink normalization. Also verify no decomposable C outside G. Counts (n, |C|, |G|, decomposable C):
2,2,2,2
3,8,8,6
4,64,64,40
5,1024,760,480
6,24320,11360,7280.
For the checker, G recursion enumerates nonempty proper A with all arcs A->complement and both children G; or partition A,B,C into a directed 3-cycle of nonempty parts, each G. Cache adjacency tuples. R_0 switches by the original row 0, then deletes vertex 0. All switches are xor cut masks; use sets avoiding one fixed vertex. Reachability detects SCC decomposition. Proof not dependent on low order.

Three historical bridges: S288 canonical SCC collar inverse shows why a singleton is not always an innocent chart move; S277 aggregate Krylov rank versus hidden named orientation illustrates pivot normalization retaining a whole named board; S289 affine synchronization versus physical incidence warns against scalar multiplicative closure. Hadamard's S5956 blue-loop XOR constraints likewise require a globally consistent sign assignment; here the sink geometry fixes every sign before recognition. The direct switch/geometry proof turns previously expensive ordinal-sum membership into a structural dichotomy.
