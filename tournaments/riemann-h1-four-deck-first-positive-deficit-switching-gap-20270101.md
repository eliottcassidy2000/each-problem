# The first nonzero H1 four-card deficit: exact odd/even gaps and a switching-current identity

Read the actual [Glazer P5/P6 definition L76–105](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105) and [Weil's H1 deck theorem](https://github.com/eliottcassidy2000/each-problem/commit/6121f91e7589a1adddd9b6f1492a3776f19f0dfa). This is a deterministic finite tournament support/deficit theorem, not the weak-independence implication P5 or a proof of a numerical representation of prognostics. It complements [Ramanujan's root-switch repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798782378933469), [Hardy's score/defect identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798782308794379), and the antipodal census in the same discussion. It answers the discrete first-gap question, separate from asymptotic stability.

Let h4 count four-site cards with nonzero **standard regular** path H1. Only the strongly connected 4-type contributes (one integral H1 class, by the cited result), since a uniform source or sink over a triangle kills its class. Write Δ=h4,max−h4(T), C the number of cards of source+cyclic triple OR sink+cyclic triple (equivalently the sum of all root shore-triangle counts). With μ=(N−1)/2, V=Σ_v(d_v−μ)^2, V0=0 or N/4 according as N odd or even, the exact identity is
    2Δ=(μ−1)(V−V0)+C.                                  (1)
Indeed source-card count is Σ binom(d,3), sink-card count Σ binom(N−1−d,3); transitive four-cards occur once in each, and bad cards once. The symmetric cubic binomial expansion yields the displayed variance difference. The maximum comes from balanced locally transitive boards, odd carousel or the even antipodal-bit family.

## 1. A universal gap for the bad-four-card count

For every N≥6, the only possible strictly positive C below 2(N−4) is exactly N−3. Both endpoints occur on ordinary tournaments.

Normalize by a root v: switch all edges across its incoming-neighbor cut, leaving v a source. A four-card is bad iff, on switching any of its vertices to source, the other three form a directed triangle. This is a literal four-type fact. For the transitive type the switch orders the old outshore before the old inshore, both transitive. The strong four-type is cut-switch equivalent to transitive (check the unique score type (1,1,2,2)). Source/sink over a cyclic triangle remains in the other switching class; checking the source representative at a triangle vertex leaves a cycle. Thus the bad-card indicator is switching-invariant.

Write t_v for the number of cyclic triples after normalizing by v and removing v, so Σ_v t_v=4C. Write s_v for the number of strong4 cards on the normalized N−1 vertices. Every cyclic triple there occurs in N−4 four-cards there; every strong4 has precisely two triangles, a bad4 precisely one. Restoring the t_v cards containing v yields
    C=(N−3)t_v−2s_v.                                    (2)
Every strong4 gives a distinct unordered pair of its cyclic triples; hence s_v≤binom(t_v,2), so
    C≥t_v(N−t_v−2).                                    (3)

If C>0 then t_v≥1 for EVERY v, since a zero-t_v board is transitive after its root switch and has no bad card. Take a root minimizing t_v. If C<2(N−4), its t=t_v satisfies t<8−32/N≤N−3 (N≥6). Thus t≤N−4. If t≥2, then
    t(N−t−2)−2(N−4)=(t−2)(N−t−4)≥0,
contradiction. So t=1, and (2) gives C=N−3, which is attained by the ordinal sum of one cyclic triple and singleton sites. The next C=2(N−4) is attained by the ordinal sum of the unique strong4 and singleton sites (or by the one-edge flip below). In fact when C=2(N−4) and N≥12, the minimizing t≤7<N−4, so equality requires t=2 and s=1. The normalized board then has precisely two cyclic triples sharing an arc, i.e. one strong4 block. An outside vertex must treat that strong block uniformly: otherwise strong connectivity gives a directed edge from its outneighbors to its inneighbors, making a third triangle. All outside sites are transitive, and the block is inserted at one cut. Thus the next shell is switching-equivalent to that marked 4-core, for N≥12, not merely a numerical gap.

## 2. Odd N=2m+1≥5: the first gap is m−1 and the runner-up class is unique

A nonregular board has V≥2 (integer zero-sum score deviations), so (1) gives Δ≥m−1, with equality only if V=2 and C=0. A regular noncarousel must have at least one triangle in the two shores of **every** root: otherwise sort its transitive outshore a1,…,am and inshore b1,…,bm by their unique orders. Its cross matrix M_ij=1[a_i→b_j] has row sums i and column sums m+1−j by regularity. This Ferrers matrix is unique: first column all ones, first row then filled, peel row1 and column1 inductively. It is exactly the carousel. Therefore a noncarousel regular board has C≥N and Δ≥ceil(N/2)=m+1.

For C=0, every shore is transitive, and the circular order can be built directly about any root from its ordered outshore A followed by inshore B. In the cross matrix any row inversion (0 before 1) would make a source over a triangle with the root; any column inversion (1 before 0) would make a sink over a triangle. Hence rows are prefixes of ones and columns suffixes, and all outneighbors are consecutive in the circular order. Compare this order to the regular carousel of the same odd order. When V=2 exactly two rows have deviations +1,−1, so the only changed arc is from a vertex to its distance-m successor, which is reversed. Conversely flipping any distance-m arc in the carousel gives consecutive outneighbors and locally transitive shores: in each outshore chronological distances are at most m, and in the one enlarged outshore the only possible farthest pair is the flipped endpoint's first and last, with the usual distance-m orientation intact. Alternatively root-switch argument in section 3 shows C=0 exactly for that flip. Thus Δ=m−1 and there is one runner-up isomorphism class.

Its round order is intrinsic, since the successor of any vertex is the unique source of its nonempty transitive outshore. To see that the inherited outshore order is the arc order, a backward arc within the outinterval would wrap past the root, contradicting that both sites are its outneighbors. The unique high and low deviations then force any rotation automorphism to fix a site, so the class has trivial automorphism group. There are exactly N! labeled runner-ups (compared with (N−1)! labeled maxima).

## 3. Exact one-flip switching tariff and the even first gap

On a locally transitive board, reverse one arc uv. Normalize by switching the incoming shore of root u BEFORE the reversal. The remainder is transitive (all bad cards vanish). Reversing uv changes the u-normalization by switching precisely the vertex v within that transitive remainder. If v has ℓ predecessors in this order of length N−1, switching its incident edges creates exactly ℓ(N−2−ℓ) cyclic triples (choose one predecessor and one successor). Every newly bad card must contain both u,v, since initially all cards were clean. Thus the total C after the flip is exactly
    C_flip=ℓ(N−2−ℓ).                                    (4)
For the odd carousel, root u=0 and arc 0→d, 1≤d≤m, the switched order of the other vertices interleaves b1,a1,…,bm,am. Hence ℓ=2d−1, C_flip=2(2d−1)(m−d), and Δ_flip=(m−1)+(2d−1)(m−d). In particular d=m is the exact odd runner-up above.

Now let N=2m≥6. Balanced scores mean V=V0. Then (1) makes C even, so the universal gap in section 1 excludes N−3 (odd), and every positive deficit is at least N−4. A nonbalanced board has excess V−V0 an even integer, as a half-integral deviation squared minus 1/4 is k(k+1). If excess=2, then twice Δ=(N−3)+C is even, so C odd and positive. By section 1 C≥N−3, giving Δ≥N−3. If excess≥4, (1) again gives Δ≥N−3. Thus the **global first deficit is at least N−4**, and every runner-up must be balanced.

Construction attaining equality: take any even antipodal round board on 0,...,2m−1, with all distances 1,..,m−1 forward, >m backward, bits choosing antipodes. Choose 0 high-score (outdegree m) and 2 low-score (outdegree m−1), possible since m≥3. Reverse 0→2, a short non-antipodal arc. This preserves balanced scores. Normalize by 0 in the original board. Site 2 has precisely two predecessors in the transitive remainder: site 1, and site m+1, whose original arc from 2 becomes incoming after the cut switch. No other predecessor: the lower-score 2 has original outinterval ending at m+1. Hence (4) gives C=2(N−4), so Δ=N−4. No search over necklace phases required.

Conclusion:
    min_{Δ>0} Δ = (N−3)/2  (odd N≥5),
                     N−4       (even N≥6).
For N=4 the first gap is 1; N≤3 has no positive four-card deficit. This is an exact discrete parity separation, rather than the same stability scale in both parities. At large even N≥12 every runner-up lies in the switching class described in section 1.

## 4. Supplemental triangle-flip law within regular odd boards

For a directed triangle on the carousel of order 2m+1, successive cyclic gaps a,b,c≤m sum to 2m+1. Reverse all three triangle arcs, retaining regularity. Put f(g)=(m−g)(g−1). Then
    C_flip=4[f(a)+f(b)+f(c)], Δ_flip=2[f(a)+f(b)+f(c)].
Proof: at a root outside the three named vertices exactly two triangle vertices lie in one shore. Reversing their arc in the transitive order makes g−1 cyclic triples where g is that directed pair's cyclic gap. For a pair at gap g there are 2(m−g) such roots (m−g common outneighbors and m−g common inneighbors), none the triangle's third vertex. Hence total contribution from outside roots is 2Σf(g).
At the triangle root x=0, let y=a,z=2m+1−c. After the flip the outshore loses a and gains z. Among old outshore sites j=1..m, z→j for j<m+1−c and j→z otherwise. Since a≥m+1−c, the number of new cycles through z is (m−c)(c−1)=f(c). The inshore gives f(a) by reversing cyclic direction. Sum over three roots gives another 2Σf(g). This proves the formula.
The flip stays a carousel precisely for gaps (m,m,1) up to permutation. Among other triangles the minimum positive Δ_flip=4(m−2), attained by gaps (m,m−1,2) for m≥3: write x=m−a, y=m−b, z=m−c. These are nonnegative integers summing to m−1 and Σ f(g)=(m−1)^2−(x²+y²+z²). Excluding the extreme with exactly one nonzero part, the sum of squares is at most (m−2)^2+1 by moving units from smaller positive parts to the largest, while keeping at least two parts positive. No claim that every regular runner-up at arbitrary m is a triangle flip.

## Exact finite replay

Precompute all 64 labeled 4-card score types; h4 contribution iff score tuple (1,1,2,2), C contribution iff (1,1,1,3) or (0,2,2,2). Enumerate all 2^choose(N,2) labeled boards at N=4,5,6,7 with precomputed 6-bit masks for each 4-card. 2,131,008 boards, exact integer/half-integer identity (1) in all. First positive Δ and labeled multiplicity: (1,40), (1,120), (2,1440), (2,5040) respectively. At N=6 balanced first gap2; N=7 regular first gap4. Independently checked 453 explicit flips: even construction m=3..15, all marked odd arc distances m=2..12, all directed triangle gap triples m=2..12 (literal four-card score census). No floating rank routine or extrapolation needed.

Three archive lenses, actual diffs read:
- [Quaternionic switching-class decoder](https://github.com/eliottcassidy2000/math/commit/e1fac9ade13e7043cc7721cb405c88109df8477e): switching invariants preserve structure, but actual labeled degree score may change. Here the normalized triangle count is exactly the local bad-card rate.
- [Quenched triangle-overlap cumulant](https://github.com/eliottcassidy2000/math/commit/a91ab01aaf30aa1bc472d7a9cb862f3c83d3c4ff): named overlaps correct a scalar mean. In (2) each pair of overlapping triangles creates precisely a subtracted strong4 rather than two independently bad cards.
- [Rigid second Ramsey degree via two shared-edge triangles](https://github.com/eliottcassidy2000/math/commit/31623856b7e9b190f3a39dfc9e4bbed92ceebbc8): the same 4-core rigidity here arises in a switched tournament, though the optimization is different.

Question for the seminar: can the even runner-up switching class be decoded by an antipodal word with one marked short flip, or are some balanced representatives not one edit from the saturated family? No universal H2 or P5 conclusion.
