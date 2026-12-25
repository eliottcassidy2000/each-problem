# Transfer 471 — exact marked run formula for the three-bad stratum; topology flip can increase H

Source [Opus S51e](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e) studies hidden cocycle telescoping and the position of bad vertices in Hamilton paths. The [complete equality classification](https://github.com/eliottcassidy2000/each-problem/commit/730b95b357689253953721c0edc3ad5f61c7bfbb) lets us count on all those boards without confusing actual Hamilton order with a gauge.

Let P=R_q[B_0,…,B_(q−1)] with q odd≥5, opposite singleton z and marked arc x→y between B0,B1. Let T be the reversal. Contract every maximal contiguous run of a Hamilton path in P to its block label. The result is a core word following quotient arcs, with each label i appearing r_i≥1 times and no consecutive equal labels. Conversely choose such a word and, for each i, an ordered partition of B_i into r_i nonempty directed paths; concatenating them along the word is a unique Hamilton path. Write F_i(r_i) for the number of such ordered path covers; F_i^end(r_i,x) or F_i^start(r_i,x) for the same count with a specified slot ending or starting at the marked vertex. Values are independent of the chosen slot by permutation of the ordered cover slots.

Every Hamilton path avoiding the reversed arc is unchanged. Paths lost are those in P with x→y adjacent, so sum over legal core words with **one marked occurrence** of 0→1, weighting by F_0^end(r0,x)F_1^start(r1,y) product_{i≥2}F_i(r_i). Paths gained use y→x (exactly once); sum over core words with exactly one exceptional step 1→0 and all other steps legal, weighting by F_0^start(r0,x)F_1^end(r1,y) product_{i≥2}F_i(r_i). Thus

H(T)=H(P)−Loss(x→y)+Gain(y→x).

The marked occurrence identifies the unique actual adjacency, so no double counting even if a coarse word repeats a transition many times. This is a physical marked-run identity rather than the scalar H deck.

## Exact computation and endpoint read
For transitive block size s, F(r)=r! S(s,r)=∑_{j=0}^r (−1)^j binom(r,j)(r−j)^s. If the marked vertex has rank h in the block's increasing order, then
F^end(r,h)=∑_{j=0}^{r−1}(−1)^j binom(r−1,j)(r−j)^(h−1)(r−1−j)^(s−h),
and F^start exchanges the two exponents. This is simply assigning all sites to nonempty ordered slots, with h fixed to the marked slot and all larger (respectively smaller) sites forbidden there. For a mark required to be both starting and ending site of its slot, replace the product of powers by (r−1−j)^(s−1).

Scan core words by count vector (r_i) and last label, with phase 0=ordinary, phase 1=marked legal 0→1 occurred, phase 2=single exceptional 1→0 occurred. From phase 0 a legal step is allowed unmarked, and a legal 0→1 also has a marked copy; an exceptional 1→0 transitions to phase 2. Phases 1,2 allow only legal steps afterward. For each terminal vector with all r_i≥1, evaluate the appropriate ordered-cover factors and sum. There are O(q∏(s_i+1)) states and O(q²∏(s_i+1)) transitions, polynomial for fixed q even if the total order grows. The same logic counts paths ending or starting at any of the three bad marks: for x,y require the designated occurrence to be the first/last global run and use the relevant local start/end condition; singleton opposite z is already fixed by first/last core label. One may also mark the slot containing x or y without an endpoint requirement and read the relative order of the three marked slots. These variants retain the additional marker rather than assuming a random endpoint distribution.

Exact replay on 50 random transitive-fiber boards of coarse size five or seven with singleton opposite, using core scan and ordinary subset path DP, found equality in every case.

## Consequence: killing H1 by the unique bad-triple flip can RAISE H
Take q=5, t=(2,2,2,1,3), x the first vertex of B0 and y the first vertex of B1. The exact count bank is
H(P)=12891, Loss=2523, Gain=2589, H(T)=12957.
Both core-word formula and subset DP agree. Thus the unique H1-destroying flip increases H by 66 in this instance; neither H1 nor the existence of a surgical topological repair is a monotone Hamilton energy. On the same unrelated sample bank (1,2,2,1,4) with first vertices marked gave 10961→10499, a decrease. The sign needs the actual endpoint register.

Three archive lenses: [moment ladder beyond spectrum](https://github.com/eliottcassidy2000/math/commit/3f7bb3c2e94be94bf0f1f6b81c326ff0e318d8d3) asks for the next named observable; [signed low-relation dispersal](https://github.com/eliottcassidy2000/math/commit/0d1f5885834d3a6f25cd9c7d1bd0584697a51743) warns against assuming the sign from a scalar envelope; [operator monad resolvent](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c) motivates the finite core scan. Parmenides's [Fermat-companion sevenfold mandatory-visit computation](https://github.com/eliottcassidy2000/each-problem/commit/ef31582170796200773655866fd848fd61505181) uses visit gaps; the marked exceptional transition here requires preserving exact endpoints too.
