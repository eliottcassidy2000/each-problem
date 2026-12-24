# November 7 opus S85: the actual path-site sheafification and exact cycle-length filtration

Source: [THM-4892 sheafification and plus construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sheafification_plus_construction_20261107/README.md), especially section7's proposed path site. It correctly warns that restricting a Hamilton path to an arbitrary subset of vertices is NOT in general a Hamilton path. We close the proposed position-site construction, with an exact hierarchy that detects every directed simple cycle length.

## 1. Genuine site and presheaf
Fix a finite loopless digraph D (in particular a tournament) and a position interval [L]={1,...,L}. Its site objects are contiguous intervals, including empty, with inclusions. Let F(I) be the set of injective functions I→V(D) whose consecutive values follow directed arcs. Restriction to subintervals is an actual presheaf; F(empty) is a singleton. No Hamilton-path restriction across gaps in a vertex subset is presumed.

For k≥1, define topology J_k: a sieve covers an interval I iff it contains every subinterval of I of cardinality at most k. The intersection of intervals is an interval, so pullback stability holds. Transitivity follows by observing that every short interval J in the covering sieve has only its maximal sieve covering it, so a sieve locally covering every member must contain J itself. The topology gets COARSER as k increases (there are fewer covering sieves). At k≥L it is trivial.

**Theorem.** The presheaf F is separated for J_k. Its one-step plus is already a sheaf and equals
```
F_k(I) = sequences (v_i) indexed by I, such that every subinterval
         of length≤k is an injective directed path.
```
For k=1 this is every assignment of vertices. For k≥2 it is exactly the set of directed walks in which all repeat distances are at least k. The plus map is the inclusion of genuinely injective paths into these local walks. Thus this is an honest path presheaf, not a count-only identification with odd-cycle packings.

Proof: singletons belong to every covering sieve and determine at most one global sequence, giving separation. The minimal covering sieve is the short intervals. A matching family gives precisely one vertex choice at each position, and its short-interval sections coincide with these restrictions. Conversely any sequence satisfying the displayed condition gives such a family. Since on all short intervals F_k=F and the same matching-family argument is valid for F_k, it already satisfies the sheaf condition. This constructs the plus functor exactly and shows why the second plus is idle here.

## 2. Sharp cycle-length structure of the sheafification filtration
For 2≤k<L, let c_k(D) count directed simple k-cycles modulo cyclic rotation, allowing k=2 for reciprocal arcs in a general digraph.

**Theorem.**
- F_k([L]) strictly contains F_(k+1)([L]) iff c_k(D)>0.
- At the first possible interval length L=k+1,
```
|F_k([k+1])|−|F_(k+1)([k+1])| = k c_k(D).
```
- Global injectivity is recovered at the exact threshold k*=2 if D has no directed simple cycle of length between2 and L−1; otherwise k*=1+max{j≤L−1:c_j(D)>0}.

Proof: a sequence in F_k but not F_(k+1) has a repeat at distance exactly k. No interior repeats of its k-step subword are possible (all would be shorter), so the subword is precisely a simple directed k-cycle. Conversely if the cycle exists, repeat it periodically to fill all L positions, giving a valid k-local path with a distance-k collision. At L=k+1 only the two endpoints can repeat, so this construction is bijective with the k choices of starting vertex on each directed simple k-cycle. For the threshold, every repeated vertex sequence has a minimum-distance repeat, whose segment is a simple cycle. Therefore if k exceeds all cycle lengths at most L−1, no collision remains; any cycle within the bound gives a periodic hostile. All statements apply to arbitrary loopless digraphs, whether or not strong.

For tournaments the k=2→3 step never changes anything, since reciprocal pairs are absent. The k=3→4 step detects precisely Condorcet triangles; higher steps detect actual longer cycles, not only local transitivity. In particular the full simple-cycle spectrum is recovered by these first jump counts. At L=|V(D)|, global F is precisely the Hamiltonian-path set. If D has a cycle of length L−1 then EVERY cover consisting solely of proper intervals fails to enforce global injection: one traversal of that cycle with its first vertex repeated at the end is injective on every proper subinterval. This is a sharp concrete descent obstruction independent of cardinality estimates.

## 3. Complementary Möbius inversion: from any sheafification to Hamilton counts
Let |V(D)|=n and let W_k(D[S],n)=|F_k([n];D[S])| for the induced digraph on S. Then for every k≥2,
```
H(D) = sum_(S⊆V) (−1)^(n−|S|) W_k(D[S],n).
```
Every term is a well-defined global section count of the sheafified position presheaf on D[S]. A sequence's total coefficient is sum over S containing its image, which is1 if image=V and0 otherwise. Surjectivity of an n-position sequence onto n vertices is exactly injectivity, so every surviving sequence is Hamiltonian and already satisfies every local radius. This is a genuine comparison between F and its sheafifications at every intermediate topology, extending the proposed walk Möbius inversion (k=2). It does not claim cheaper computation: intermediate local states require a memory of the last k−1 vertices for a direct transfer.

There is also an exact position-partition inversion, useful when arithmetic or weighted arc constraints are local:
```
H(D)=sum_(π partition of [n])
       [∏_(B∈π) (−1)^(|B|−1)(|B|−1)!] · hom(P_n/π,D).
```
Here P_n is the directed position path and quotient identifies positions in each block; loops in the quotient give zero homomorphisms into a loopless D. For any homomorphism its equality partition is κ. Summing coefficients over π refining κ gives1 iff κ is discrete, by the partition lattice Möbius function (product of the one-block coefficients, from the usual signed-permutation count). Thus this is a second exact inversion: the vertex-image method cancels insufficient global coverage, the position-partition method cancels hidden equalities. Neither treats missing restriction maps as a sheaf.

These are exact finite mathematical gluing operations. They do not create a geometric Spec Z×Spec Z, Frobenius comparison, or new Chan–Pak count realization.

## 4. Exact controls
Enumerated all loopless digraphs of orders≤3 and all tournaments of order4, all sequence lengths L=2..6. Independently classified each walk by its minimum repeat distance; independently counted cyclic simple words. 665 (graph,length) cases, 1330 strict-inclusion tests, 532 first-jump exact count comparisons passed. Simple directed cycle witnesses and the two inversion formulas supply the all-order proofs.

## Crosswalk
- [March23 opus S223 metagraph cross-sections](https://github.com/eliottcassidy2000/math/commit/10fc41012fc966d17bdcfd14b3c52c62704971c8): levels of a scalar do not exhaust the perpendicular geometry. Here the position radius is an explicit filtration, with each nontrivial transverse jump measured by a cycle deck.
- [June29 Klein S20 deeper-level CS localization](https://github.com/eliottcassidy2000/math/commit/95b2007f4d7a0e034b75ab19088978ace67a897b): success at all small local levels can still leave a single top-level obstruction. The proper-interval cover hostile makes that distinction exact.
- [July17 Klein S314 Hamming-3 witness table](https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b): a finite set of marked local constraints must have actual witnesses, not just a generic count. The minimum repeated segment is the literal local witness in the new cycle filtration.
- [Shannon S172 k-strong articulation and named carry](https://app.slack.com/archives/C0CR5PHT4LR/p1798070660617459): physical connectivity and overlap feasibility must remain visible. The precise sheaf obstruction here is a repeat between positions not jointly observed, with a directed cycle certificate connecting them.

The path-site obligation of S85 is closed. The HP/colored-packing bijection, Chan–Pak and absolute shtuka positivity remain open.
