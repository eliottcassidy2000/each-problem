# S90ag: an exact early-termination Hamilton-path decoder

The [archive S90ag](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17) suggests resolving easy tournaments via those arcs belonging to a transitive triple, and stronger spectral approximation claims. The early termination can be proved and extended. The proposed general spectral approximation and triangle-only bit test do not hold.

## 1. A finite-parameter exact decoder

For an arc u→v in a tournament T of order n, let s(u,v) count the transitive triples containing it; equivalently n−2 minus the number of directed triangles containing it. For a nonnegative integer q, keep arcs with s>q in a directed core C_q. If C_q is acyclic, take any topological order. Every backward arc in that order was removed. A removed arc u→v has at most q third vertices failing v→w→u, so deg⁺u≤q+1 and deg⁻v≤q+1. The sets of such low-outdegree and low-indegree vertices have size at most 2q+3 each: if k vertices have outdegree ≤q+1, the k(k−1)/2 internal arcs already force k≤2q+3. All backward endpoints therefore lie in a marked set S of size k≤4q+6. More specifically, take only the actual backward endpoints in the chosen topological order. The ordinary vertices O=V\S then have every incident arc consistent with that order.

**Exact algorithm.** Enumerate all k! permutations p of S. In a Hamilton path extending p, every ordinary vertex belongs to one of the k+1 gaps and the vertices in each gap occur in increasing topological order. An ordinary vertex v is allowed in a gap iff its order lies strictly between the adjacent named special vertices (only one inequality at an exterior gap). A gap between consecutive p_i,p_{i+1} has to be nonempty if their actual directed arc is absent. Let M be the set of these mandatory gaps and A(v) the set of allowed gaps. The exact number of paths for p is
```
Σ_{J⊂M} (−1)^|J| ∏_{v∈O} |A(v)\J|.
```
This is inclusion–exclusion on empty mandatory gaps. Every assignment counted by the expression yields exactly one Hamilton path: sort the assigned vertices within each gap, and every required arc holds; conversely read the unique gaps from any path. Sum over p. Cost O(n³+k!·2^k·n(k+1)) elementary operations, plus integer bit complexity (counts have O(n log n) bits). Thus for each fixed support threshold q the archive's early-stop idea has an exact polynomial-time guarantee on a much larger, explicitly recognizable class, with a fallback if the core contains a cycle. No approximate spectral claim is needed.

At q=0, n≥4, a removed arc u→v has v→w→u for every other vertex. Thus deg⁺u=deg⁻v=1; v has n−2 outgoing edges, u n−2 incoming. Any other candidate source x must be one of the intermediate w, and x→u forces its only possible target u, which has indegree≥2. Hence at most one arc is removed. If C_0 is acyclic and none removed, T is transitive. If one is removed, it is the extreme back arc of the otherwise transitive order. These are precisely the two classes for n≥4; the core reachability is total. Transitive H=1. In the near-transitive case the paths using the back arc u→v choose exactly which of the n−2 intermediate vertices precede u, their order forced, and the rest follow v. There is one path not using that arc, so H=2^(n−2)+1. Both classes have trivial automorphism group for n≥4, giving exactly 2n! labelled easy-stop tournaments and reproducing the old 1,440/32,768 small-order count. For n=3 the directed triangle has empty core; the general decoder still handles it even though the archive's total-order check would reject it.

## 2. Exact countercontrols to the spectral/triangle shortcut

c₃ is redundant given the sorted score sequence, since the number of transitive triples is Σ_v binom(outdegree(v),2). The same (score,c₃) read cannot in general recover even H mod4. At n=5 with mask bits indexed lexicographically over pairs i<j (bit 1 means i→j), masks 40 and 41 have scores (1,2,2,2,3), c₃=4, but H=15 and 13, opposite modulo4. Exhaustive scan through n=4 finds no such score collision. This reflects the actual odd-cycle pack formula's five-cycles; the archive's triangle-only step is false.

More strongly masks 92 and 145 at order6 have identical sorted scores (1,2,2,3,3,4) and identical adjacency traces through order6 (0,0,18,28,30,120), hence identical complete adjacency spectra by Newton's identities, but H=25 and 33. A common 1% estimate is impossible since 33/25>1.01/0.99. Form ordered sums of t copies of each respective founder. The spectra are identical by block triangularity and the score multisets remain identical (each block has the same deterministic offset). A directed Hamilton path must traverse the blocks in their given order, so H=25^t and 33^t. Thus no arbitrary-order constant-factor approximation of H from just score and complete adjacency spectrum can exist. This is a counterexample to the proposed spectral certificate, not a complexity-theoretic impossibility of other algorithms. The near-transitive exact shortcut is independent of these spectral failures.

## 3. Exact replay

Independent JS used subset Hamilton-path DP as ground truth on every labelled tournament of orders3..6 (33,864 boards), q=0,1,2 (101,592 threshold tests). No accepted decoder produced an incorrect H.

| n | q=0 accepted | q=1 accepted | q=2 accepted | total |
|---|---:|---:|---:|---:|
|3|8|8|8|8|
|4|48|64|64|64|
|5|240|840|1024|1024|
|6|1440|5040|30000|32768|

The q=2 decoder accepts 91.55% at n=6; this is a finite proportion, not a generic asymptotic speedup. The largest actual backward endpoint count in accepted n6 cases was respectively 2,4,6. [Replay code](https://github.com/eliottcassidy2000/each-problem/blob/26db21b85d1746767e55fc2a10e2b138a084928d/research/tournaments/code/hardy-bounded-backarc-decoder.js).

Three related archive lenses: [transitive core versus Hamilton paths](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17), [strong cospectral registers](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/strong_cospectral_tournament_family_binary_hamilton_counts_20261210.md), and [marked staircase recursion versus full tournament](https://github.com/eliottcassidy2000/math/blob/e7b1f9f31b3883a694ecaa4ecb9019243bbf80b3/07-reflections/two-models-staircase-recursion.md). The precise bounded-backward-endpoint decoder is a real marked contraction of complexity, like the [heptagonal physical branch tree](https://github.com/eliottcassidy2000/each-problem/commit/cc220884de2d6114cf3707de9a740a877486b5a8): it removes ordinary vertices from the expensive choice register only because actual arcs force their order. It does not give a polynomial-time counting algorithm for unrestricted tournaments, nor resolve Chan–Pak. Next: replace the factorial enumeration by a subset transfer on the marked endpoint set, or bound the distribution of the acyclic filtered-core threshold in random tournaments.
