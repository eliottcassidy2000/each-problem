# The SC rib crossover has an exact paired curvature test

Transfer 1281, [Opus S237 rib profile](https://github.com/eliottcassidy2000/math/commit/8f7ba85026cf070f030880d6ddbc3fbf0b4655a4). This is the one-arc edit graph folded by converse. The archive's printed “upward overall” summary conflicts with its own table: n=5,6,7,8 have imbalances −2,−4,−103,−123. The separate broadcast correctly calls these downward. The claimed formula n!/2^(n−1) for H_max is the uniform labelled expectation, not a maximum theorem. Neither the global sign conjecture nor its asymptotic explanation follows from the census.

Let T be reversed by rho, e a nonmate arc, f=rho(e). Define A=H(T), B=H(T^{e,f}), C=H(T^e)=H(T^f). The two endpoints are SC. For a generic halo (previous [two-partner theorem](https://github.com/eliottcassidy2000/each-problem/commit/01ace52a8327e9053dc0703bc9ba0eed11fcfa0c)), these are the two SC neighbors in the simple folded graph.

## Exact local test
Permit either direction at e,f and let N_{st} count Hamilton orders using both edges with signs s,t relative to T. All other orders cancel in the four-cell difference. Hence

    A+B−2C = N_{++}+N_{--}−N_{+-}−N_{-+}.

The reflection identifies N_{+-}=N_{-+}. In the two-rib signed imbalance sign(C−A)+sign(C−B), an upward pair occurs precisely if C≥both endpoints with at least one strict (and a downward pair conversely); the middle between them gives zero. Thus both-rib curvature is a literal two-arc read, not the single score vector.

**Central-orbit one-sided theorem.** At odd order, if e,f meet the fixed point of rho, their directions in T are a→c→b or b→c→a. A Hamilton order cannot simultaneously use both as incoming arcs or both as outgoing arcs at the same site. Consequently N_{+-}=N_{-+}=0 and A+B≥2C. In particular this doubled rib can never point upward on balance (its sign sum is ≤0), even for an exceptional SC chart. At even order there is no such center. The result does not prove the sign of the full odd-order halo: disjoint contact orbits can contribute either sign.

For comparison with triangle count c3, if e and f are disjoint no triple contains both and C_triangle=(A_triangle+B_triangle)/2. For center orbits only the triangle {a,b,c} can contain both changed arcs; exactly one of the two coherent endpoint boards has that directed triangle, neither middle does. Thus 2C_triangle=A_triangle+B_triangle−1. Since all three counts are integral, C_triangle lies in the closed interval between the endpoints. No strict two-rib H curvature can be inferred from this triangle behavior.

## Actual NS middle witnesses with both signs
Bitmask convention: row i's jth bit is 1 iff i→j. At n=7 take T masks (24,9,67,100,14,23,51), rho:i↦6−i, and e={0,2}, f={4,6}. Then (A,C,B)=(129,137,133); the middle is not SC, and both ribs point upward. For the opposite type take T masks (48,77,65,37,46,6,57), e={1,4}, f={2,5}; (A,C,B)=(129,115,117), the middle has nonpalindromic score and both ribs point downward. At the central orbit take T masks (54,72,66,37,78,86,9), e={0,3}, f={3,6}; (A,C,B)=(105,91,93), and the middle has nonpalindromic score. All endpoint pairs are distinguished by H, even after folding. The first middle has palindromic score but all 5040 permutations fail the reversing-isomorphism test; it is a useful reminder that the score palindrome is insufficient.

Replay: standard subset DP D[{v},v]=1 and D[S∪{w},w]+=D[S,v] for v→w; sum at whole S. Read the three board masks and the two explicitly named toggles. The exploratory reflected chart census at n=4,5,6,7 uses 16,64,512,4096 marked founders; central sign sums are always nonpositive as proved, and disjoint contacts exhibit both signs from n=5 as physical chart occurrences (not necessarily distinct NS classes at n=5). The explicit n=7 boards above do have actual NS middle vertices.

This proves a local parity-sensitive restriction and gives an obstruction to a purely triangle-based global rib law. It does not prove a full rib sign, the Hamilton maximum or Chan–Pak realization.
