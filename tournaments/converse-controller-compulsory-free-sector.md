# A converse controller has a compulsory one-free-bit sector

Use the [controlling-pair involution](https://github.com/eliottcassidy2000/each-problem/commit/c1e9b22354ead43e064ba1d58cd6cf6a2bba6fe5). There are m swapped pairs, and possibly one fixed center. Write t_i for the terminal representative of pair i (beats the center at odd order, beats its mate at even order). For controller arc i→j, write b_ij for the representative of i beating both representatives of j. Call the arc bad if b_ij≠t_i. Let F(Z) count consistent pair orders by number of free bits, with one term Z^u per order. F(2) counts reflected paths and F(0)=H(C) counts directed Hamilton paths of the controller.

**Theorem.** The coefficient [Z]F is at least the number of bad arcs. In fact F is constant iff all arcs are good. For regular odd or nearly regular even boards with the marked involution,

    [Z]F ≥ Σ_i ceil(d_i/2),
    F(2) ≥ H(C) + binom(m,2) + #{i : d_i odd},

where d_i is outdegree in C. Thus the higher sectors cannot all be suppressed once m≥2.

**A separate one-bit order per bad arc.** Fix bad i→j. In C minus i take a longest directed path P starting at j. Every leftover vertex beats the last vertex w of P, since otherwise P extends. Choose any Hamilton path R in the leftovers (possibly empty). Use the pair order

    R, reverse(P), i.

Inside R and at its join to w all tests prescribe the source. Along the reversed path each test prescribes its target; j→i in this order also prescribes i, since the controller points from i to j. Its demand is the representative opposite b_ij, exactly t_i. Thus only i is tested twice, consistently, and w alone is untested. This works also for a singleton P. The final two entries j,i recover the bad arc. In fact each different choice of a maximal-by-right-extension P and Hamilton R gives a distinct order: the maximal final run of backward edges recovers reverse(P) and the last edge. Hence the proof gives the stronger sum of the numbers of such choices over bad arcs.

Conversely if all arcs are good, the last backward edge in any non-directed order requires its target to be nonterminal. That target must be terminal by the next forward edge or the middle test. This contradiction proves the equivalence.

**Counting bad arcs from the score.** Let a_i be the number of good outgoing arcs. The terminal representative wins once against each pair controlling it, twice against each pair it controls well, and never against its bad pairs. In odd order it also beats the center and has an internal win indicator e_i. Regularity reads

    m = (m−1−d_i)+2a_i+1+e_i.

Thus e_i=d_i mod 2 and a_i=floor(d_i/2). At even order the terminal wins inside its pair and has score m−d_i+2a_i in {m−1,m}, giving exactly the same formula. Consequently the bad count is forced even though the locations can vary. Conversely choose that many good arcs arbitrarily per vertex and in odd order set the internal outcome as just prescribed. The complementary scores and the center score then follow from the involution. Both parity classes admit every controller this way.

At m=2 the controller has one arc and the polynomial in either balanced case is exactly 1+Z. No comparison of unrestricted Hamilton maxima follows.
