# A necessary named return-pair augmentation relation

Motivation: [anti-aligned deletion cards and mandatory alternating word](https://github.com/eliottcassidy2000/each-problem/commit/b95ee99b7abbe89fb7a2e5c57ae4586134848826), [perfect-return second-deletion census](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331). This gives a no-elimination necessary equation, not a proof of sufficiency or of the full anti-aligned law.

For an integral path 3-cycle z on a two-shore digraph with return matching B_i→A_i, let s_i be the signed sum of coefficients of paths A_x B_i A_i B_y. Let t_(i,j) be the signed sum of coefficients of paths B_i A_i B_j A_j (i≠j). Then
[
 \sum_i s_i=\sum_{i\ne j}t_{i,j}.
]
In particular if the cycle avoids BABA, the coefficient vector (s_0,...,s_4) lies in the rank-four integral augmentation lattice of the five named return pairs. Every nonzero representative avoiding BABA but requiring ABAB has at least two nonzero signed ABAB coefficients, of opposite sign. It is possible for all s_i to vanish (coefficients can cancel within a return pair), so the aggregate vector alone has not been shown to detect the nonzero homology class.

Proof: collapse each shore by the digraph morphism to the directed two-cycle a↔b. Use regular path chains (consecutive identical vertices vanish), on which the induced map commutes with the regular boundary. A four-vertex path survives only if its shore word alternates. Thus z maps to (Σs_i)abab+(Σt_ij)baba. In the regular path complex ∂(abab)=bab−aba and ∂(baba)=aba−bab; applying ∂ gives the equation. This works integrally, before any field reduction, and survives arbitrary vertex deletions. Alternatively apply the two functional tests counting the signed coefficients of ABA and BAB faces directly; same-shore insertions telescope.

Three archive roots: [Rédei telescoping versus redundant columns](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e), [failed quotient of hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e64e6b0e86a4e1), [marked bipartite interface](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80). The last five named pair coordinates therefore have one canonical relation; the next task is to retain individual x,y addresses enough to distinguish a genuinely mixed primitive generator from a vector of sums zero.
