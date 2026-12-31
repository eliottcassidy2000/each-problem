# S599f: the source's one-sided round census is a strong core plus sink tail
2026-12-31 — transfer 2007, actual1743/raw1744. Independent proof audit arithmetic_bridges.
Pinned source [S599f](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-972-from-opus-2026-06-03-opus-s599f-mining-the-solved.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-redei-solved-face-transfer-menu-s599.md), [literal code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/redei_transfer_round_tournaments_s599f.py). Its is_round procedure checks only OUT-neighborhood transitivity. Gauss's [correct two-sided antipodal class theorem](https://github.com/eliottcassidy2000/each-problem/commit/b6d101f5c39807ce0afaa2cc3632a39b8b7560fd) already establishes the true LT counts, self-converse count and the coding error. New: exact all-order classification and H-weighted law for the actually coded one-sided family, including why the self-converse count nevertheless agrees.

## Structural classification
Call a tournament OLT if each out-neighborhood is transitive, LT if both neighborhoods are transitive. For any directed triangle C in OLT let D be its common outneighbors (vertices dominated by all three). Claim D is forward-closed. Suppose u∈D and u→v. Vertex v cannot be in C. If v dominates all C, its out-neighborhood contains a cycle, impossible. If v has mixed contacts, there must be a directed arc c_i→c_(i+1) in C with c_i→v→c_(i+1) (a cyclic boundary between loss and win). Then c_i's out-neighborhood contains the directed triangle u→v→c_(i+1)→u, contradiction. Thus v∈D.

A strong OLT tournament cannot have a nonempty such proper forward-closed D; therefore no vertex has a cyclic in-neighborhood either, and strong OLT is LT. In the total ordered SCC decomposition of any OLT, a noninitial nontrivial SCC would contain a directed triangle dominated by an earlier vertex, which is forbidden. Consequently every OLT tournament is uniquely either transitive, or a strong LT first SCC of size k>=3 followed by a transitive tail of singleton sinks. Conversely such a board is OLT by concatenating its transitive out-neighborhoods with the trailing ordered sinks. A nontransitive LT tournament must be strong, since an outside vertex and a triangle in its cyclic component violate one of the two local transitivity conditions.

For a core C followed by t singleton sites, the exact number of forbidden sink-over-directed-triangle four-cards is t c3(C), with no forbidden source-over-triangle cards. Every triangle lies in C; LT excludes these four-cards inside C, and each tail site is dominated by each core triangle. This isolates the entire one-sided defect.

## Counts and self-converse classes
Let A(n)=(1/(2n))Σ_{d|n,d odd} φ(d) 2^(n/d), the established LT class count. Every nontransitive LT class is strong, so
OLT_classes(n)=1+Σ_{k=3}^n(A(k)−1).
For n=3,4,5,6 this is exactly 2,3,6,11, the source script's reported total. The true LT counts are 2,2,4,6. A nontrivial core with positive sink tail cannot be self-converse, since taking converse moves that core to the last SCC. Thus the SC OLT classes equal the SC LT classes, exactly 2^floor((n−1)/2): this explains the historical agreement of that count even with the wrong test. It does not identify these classes with speed sets.

For labeled tournaments Gauss's [planted-path law](https://github.com/eliottcassidy2000/each-problem/commit/92ab7b777bc45df7d2ddc7b51232f71557435158) gives |LT_k|=(k−1)! 2^(k−1) and Σ_{LT_k}H=k!(k−1)!. One independently checks the latter by the switching-total-order chart: each fixed label order allows exactly two global-complement sign words realizing a given named Hamilton path (a forest sign system); each labeled LT has 2k equivalent order+sign presentations by the antipodal order. Hence exactly (k−1)! LT boards per named Hamilton path.

With n! label factors, choose the k core labels, choose their strong LT board, order all trailing singletons. H on the ordinal sum is the H of its core. Put
A_n=Σ_{k=1}^n 2^(k−1)/k −n+1,
B_n=Σ_{k=1}^n (k−1)! −n+1.
Then |OLT_n|=n! A_n and Σ_{OLT_n}H=n! B_n. Explicitly the portion from k>=3 is n!(2^(k−1)/k−1) boards, with H sum n!((k−1)!−1); transitive contributes n! to each. These include all labelings, not class-uniform measures.

## Geometric padding and the exact mean effect
For a uniform labeled OLT, let t=n−k if there is a nontrivial core (and t=n for TT). For each fixed t the core mass tends to 2^(-t−1), a geometric law with parameter 1/2. Indeed the denominator A_n normalized by 2^(n−1)/n is Σ_{j=0}^{n−1} 2^-j n/(n−j) minus an exponentially small correction, tending to 2; for j<=n/2 dominated convergence applies, j>n/2 contributes exponentially little. Under H-tilting the corresponding core weights (k−1)!−1 make t=0 with probability tending to 1. Thus geometric padding is present in the uniform coded family but disappears under H-weighting.

Moreover Taylor expansion under the geometric sum gives
n A_n/2^(n−1)=2+2/n+6/n²+O(n^-3),
B_n/(n−1)!=1+1/n+2/n²+O(n^-3).
The second follows by retaining the first three factorial terms; the remaining relative sum is O(n^-3). Consequently
E_OLT H / E_LT H = 1/2−1/(2n²)+O(n^-3),
where E_LT H=n!/2^(n−1). It is not the unrestricted random tournament law. In particular the same self-converse count cannot justify substituting the one-sided ensemble in an H-statistic transfer.

## Physical phase chart does not recover loneliness
For any odd integer d>=3, compare V={1,...,d−1} and W={i if i odd; i+d if i even, 1<=i<d}. At t=1/d the entire named set of phases agrees exactly (same residue at every index), with distinct positions and no antipodal coincidence. Hence the induced forward-half-circle tournament, every marked graph statistic, and H at that chart agree. But M(V)=1/d by spacing d points, and M(W)=1/2 because all its speeds are odd. Thus this physical phase-board map is not sufficient to recover the metric maximum. An implication specific to native-floor counterexamples would require further physical data; this example is not a counterexample to LRC or a general disproof of every monotonic inequality.

## Replay
All labeled tournaments through n=6 (33,867 total across n=1..6) checked for one-sided and two-sided transitivity, exact count of sink four-cards, and Hamilton sums on OLT. OLT counts [1,2,8,56,544,6384]; H-sums [1,2,12,168,3600,107280]; LT counts [1,2,8,48,384,3840]. At n=6 OLT core tail counts t=0..6 are [3120,1584,720,240,0,0,720]. Scope: all-order one-sided classification and probability laws, not a bijection from LRC worry sets or a parity obstruction to LRC. 
