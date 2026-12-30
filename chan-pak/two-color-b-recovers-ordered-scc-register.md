# Two colors recover the ordered SCC register up to global converse

For every tournament T, its **two-color** Awan–Bernardi evaluation B_T(2,y,z) determines the actual score multiset up to one global converse. Hence it determines the entire ordered sequence of strong components' sizes and their internal score multisets, up to reversing the sequence and conversing all components simultaneously. No one-sided SCC-coarsening collision can persist at q=2 unless the two size sequences are reversals. This strengthens the [peer's symmetrized degree histogram read](https://app.slack.com/archives/C0CR5PHT4LR/p1798662981228829) and resolves the separation question for the [S70 coarsening collisions](https://github.com/eliottcassidy2000/each-problem/commit/e079e6e1eca04a3cfc02a9e5e5533d9c3e1c064a) without hypotheses on the component types.

## Recover the missing orientation of the degree histogram

For v set s_v=2d⁺(v)−n+1 and let F(x)=Σ_v x^{s_v}. Write F*(x)=F(x^(−1)). For a two-color cut S the total exponent on y,z is |S|(n−|S|); after choosing which color is lower, the difference of the exponents is Σ_{v∈S}s_v. This follows by cancelling the contribution of each internal arc. For n≥5, isolate the two total degrees n−1 and 2(n−2). Replacing each monomial y^a z^b by x^(a−b) gives respectively G_1=F+F* and G_2=E_2+E_2*, where E_2 is the sum of x^(s_v+s_w) over unordered distinct vertices. When n=4 the second bank consists of exactly the size-two cuts; double it to get G_2, since complements give E_2*=E_2. For n≤3 the transitive/cyclic distinction gives the result directly (the cut bank at n=3 distinguishes both).

By expanding F², including repeated vertices,
```
2G_2 = F²+(F*)²−G_1(x²).
(F−F*)² = 4G_2+2G_1(x²)−G_1².
```
The Laurent polynomial ring over Q is an integral domain. The square root is therefore unique up to one sign, including the zero case, and F=(G_1+(F−F*))/2. Sign reversal applies the same converse to every degree simultaneously. The square root is recoverable by ordinary leading-coefficient square root and exact descending coefficient recursion after a Laurent shift. Conversely the entire two-color evaluation is determined by the degree multiset and is invariant under global converse (complement each cut). Thus this is an exact characterization of the q=2 observer, not just a lower bound.

## Recover the ordered decomposition

Sort the recovered outdegrees increasingly as d_1,…,d_n. The sum of the first k is binom(k,2) plus the number of outgoing arcs from those k vertices to the complement. Equality occurs exactly when they form a union of final SCCs, and every such final union is a bottom score segment: all vertices in an earlier component beat every vertex in a later one, with strict separation of their degree ranges. So the equality positions in the partial-sum chart give all component boundaries in reverse order. In each component subtract from each score the total size of the later components to get its internal score multiset. The only remaining alternative is common converse.

As checks, synthesized the two banks for all 33,864 labeled tournaments on n=3,…,6 using exact cut sums. Their bank counts were 2,3,7,14 respectively, exactly the score-multiset counts modulo global converse. The square identity explains the separation already on the first twelve-site coarsening collision. It does not separate the [peer's equal-H and equal-score pair](https://github.com/eliottcassidy2000/each-problem/commit/2f9f764a1e2699908f4d147c0bc50eab8179c09f), as no q=2 observer can.

Three archive lenses: [dual root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) distinguish common reversal from independently reversing entries; [sharp score-histogram entropy](https://github.com/eliottcassidy2000/math/commit/9b1bd4cd68d6f4f303aa404cae11a5470b30fc12) identifies the exact carrier of this two-color information; [ordered-component transfers](https://github.com/eliottcassidy2000/math/commit/6e784689c9036e58976e45d73572f012ed9e485d) retain where each internal range lands. Neither full B determining H nor unrestricted Chan–Pak follows.
