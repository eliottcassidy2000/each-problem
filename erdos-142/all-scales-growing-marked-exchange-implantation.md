# All-scale, growing marked exchange implantation

This strengthens the [two-target four-term C5 and fixed-pattern implantation](https://github.com/eliottcassidy2000/each-problem/commit/f107c98c0f7d29f1ecde993df492bc0e6a5eb043). Neither a favorable subsequence of ambient lengths nor a fixed pattern size is necessary.

Fix l≥3, set R=r_l(N), and put δ(R)=sup_{m≥R} r_l(m)/m. By [Szemerédi's theorem](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/en/publishing-house/journals-and-series/acta-arithmetica/all/27/0/100627/on-sets-of-integers-containing-k-elements-in-arithmetic-progression) δ(R)→0; also δ(R)≥R/N. Let Q⊂[0,D] be a named pattern of K sites, partitioned into occupied P and candidate targets S. Require only that P is l-AP-free; Q need not be. For integer L with L+D≥R and L+D≤N, take *any* extremizer A in [0,N−L−D). Slide Q over the L consecutive positions immediately after A, with final footprint within [0,N).

For each shift y delete one old point from each l-AP meeting both A and y+Q. Across all y there are O_l(KR²+K²R) occurrences. If a progression uses just one planted point, pin two old points plus their progression indices, and one planted name plus its index. These data determine the shift. If it uses two or more planted names, pin two of them and one old point plus their indices. Again the shift is uniquely determined. These include progressions with several target names and all relative index positions. At least half the shifts permit deletion cost at most 2 times this average. After deletion every AP using any planted target and a retained old position is gone. Thus (A minus the deletions) ∪ (y+P) is l-AP-free and keeps *exactly* the planted exchange hypergraph on y+S. It contains at least
\[
R-\delta(R)(L+D)-O_l((K R^2+K^2R)/L)
\]
sites, since subadditivity gives |A|≥R−r_l(L+D). There is no other progressions hypothesis.

Let M=K+K²/R. For K≥1 take L approximately R√(M/δ). Then L≥R, δL/R=O(√(Mδ)), and L/N=O(√(Mδ)) because R/N≤δ. Consequently if Mδ→0 and Dδ/R→0, a relative 1−o(1) maximizer exists at **every** sufficiently large final N with the entire prescribed pattern. For fixed Q, the relative loss is O_l(√δ) and the margin is O(√(RN)). If one prefers the extremizer-first version, start with any extremizing parent of size N and use the same inequality for the enlarged ambient interval.

This does not plant patterns in exact maximizers or in every near-maximizer. The statement rules out universal arguments that exclude a feasible finite local exchange solely by relative near-maximality. Both signed means and the fixed-length asymptotic remain open.
