# S344 transfer: when tournament Hamilton paths really are valid program schedules

Source [Opus S344](https://github.com/eliottcassidy2000/math/commit/976adf50c88cbdd9b8d07468f80e900ec1c0445f), [program_tournament.py](https://github.com/eliottcassidy2000/math/blob/976adf50c88cbdd9b8d07468f80e900ec1c0445f/04-computation/program_tournament.py). The exact scheduling count for a finite dependency DAG is the number e(P) of linear extensions of its transitive-closure poset P. log₂ e(P) is entropy for the uniform schedule; a fixed-length binary identifier needs its ceiling. The archived lexicographic completion can orient a transitively forced pair incorrectly because it only checks input arcs. For example direct edges 2→1→0 and default orientation 0→2 produce the directed triangle with three Hamilton paths although only one valid schedule exists. Even taking the closure does not make every tournament HP valid.

## Exact classification

Complete P by orienting its incomparable pairs arbitrarily, with all comparable edges forced forward. Call the completion good if every directed Hamilton path is a linear extension of P.

**Theorem.** A completion is good iff each of its strongly connected components is an antichain of P. Every completion is good iff P is a weak order (an ordered sum of antichains).

Proof: Every directed path in a tournament can be extended to a Hamilton path preserving its relative order. Insert a new vertex before the first if it beats the first, after the last if beaten by the last, or at a transition between a vertex beating it and one it beats. Repeat. If comparable a<b lie in one SCC, a directed path b→…→a gives an invalid Hamilton path by this insertion. Conversely the SCC condensation is a total order; any directed Hamilton path visits components in that order. If every component is an antichain it respects every comparable pair.

If P is a weak order, every completion has SCCs within its antichain blocks. Otherwise incomparability is not transitive: some a<c have b incomparable to both. Complete by c→b→a, creating an SCC with a comparable pair. ∎

Let s(k) count labeled strongly connected tournaments of size k (s(1)=1, s(2)=0). The exact good completion count is Σ ∏_i s(|B_i|), summed over ordered partitions into antichains B_i such that every relation of P goes strictly forward between blocks. This follows by uniqueness of the ordered SCC decomposition and free choice of a strongly connected board within each antichain. No other cross orientation is possible.

## Random completions and a usable weighted recovery law

Orient each incomparable pair independently and fairly. For a linear extension σ let a(σ) be its number of consecutive incomparable pairs. It is a Hamilton path of the completion with probability 2^(−a(σ)), because only those distinct random arcs matter. Thus the expected number of **valid** Hamilton paths is Σ_(σ linear extension)2^(−a(σ)), not e(P). But the estimator
Σ_(σ Hamilton path and linear extension)2^a(σ)
has expectation exactly e(P). This does not remove the need to verify that the path respects the poset, nor imply a polynomial-time exact counting algorithm.

## Even one forced pair almost never gives a good random completion

Suppose the only relation is a<b, and n≥3. Goodness means a and b are in different SCCs; equivalently a forward cut S exists with a∈S,b∉S. For |S|=k the probability of all cross arcs forward is 2^{1−k(n−k)} (one arc already fixed). Therefore
2^{3−n}−2^{4−2n} ≤ Pr(good) ≤ Σ_(k=1)^(n−1) binom(n−2,k−1) 2^{1−k(n−k)}.
The lower bound is the union of the events a is source and b is sink. Their free arc conditions are disjoint. The k=1,n−1 terms give 2^(3−n), k=2,n−2 contribute O(n2^(−2n)), and 3≤k≤n−3 has total binomial factor ≤2^(n−2) and k(n−k)≥3(n−3), giving O(2^(−2n)). Consequently Pr(good)=2^(3−n)+O(n2^(−2n)). Nearly every completion's Hamilton-path set misrepresents the program even with just one dependency.

## Exact replay and archiving limits

Every labeled transitive poset and every completion was exhaustively checked at n=3,4,5. Poset counts 19,219,4231; completion counts 50,1784,172864; good completion counts 44,1112,58144; weak-order counts 13,75,541. Each replay compared literal Hamilton paths against linear extensions, the SCC criterion, weak-order classification and weighted expectation. Independent reviewer checked all proofs.

The archived scheduling analogy needs this restriction. The map-reduce example has 24 valid schedules regardless of the chosen completion; a transitive lex completion of the four workers retains only one. A single even extension count cannot equal any ordinary tournament Hamilton count (Rédei's parity theorem). For unit-time operations and arbitrarily many processors the minimum parallel stages are the longest chain length in the original poset, not the tournament's longest directed path or a one-pass array-index DP over a cyclic completion. Call graphs may also be cyclic and should not be confused with an acyclic event dependency graph. The other archive metric, code versus tables, is a representational trade-off; no code-length dominance for arbitrary tables follows from a few function benchmarks.

## Connections

The blue-poset theme is the distinction between an exact partial-order record and an observer that drops constraints: here the precise completion obstruction is an SCC containing a comparable pair. The [causal entropy invariant](https://github.com/eliottcassidy2000/each-problem/commit/962368dfa3faa8b566a1cd17d544df7e308a973b) similarly distinguishes actual named decode dependencies from all possible paths in their neighborhood graph. Earlier ordered-join homology examples and the Hamilton-walk overlap corrections already emphasize retaining named run structure; the inverse weights now perform that role on scheduled paths. This is not a proof of Chan–Pak or an extremal Hamilton count theorem.
