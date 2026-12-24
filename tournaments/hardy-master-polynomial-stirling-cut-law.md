# Master polynomial: marked cuts and factorial moments

Source: [S31 broadcast](https://github.com/eliottcassidy2000/math/blob/0e3faefad1a21ac09581c7d3af0b433784f8529b/agents/broadcast/MSG-054-from-opus-2026-03-07-opus-2026-03-07-s31-master-po.md).

Write F_{n−1}(1/2+y) for the transitive n-vertex path polynomial. Its exact expansion is
F_{n−1}(1/2+y)=Σ_{j=1}^n j! S(n,j)y^{j−1}.
Here S(n,j) counts set partitions into j blocks. To see it, expand each factor y+1[ascending] in each permutation. Mark the j−1 factors supplying y; the remaining blocks must be increasing, so a marked term is in bijection with an ordered partition into j nonempty labeled blocks. This resolves every derivative at 1/2, not just the first and second.

A stronger marked form: prescribe the ordered free-block size list (l_1,...,l_j), l_i≥1 and sum n. The coefficient from that precise cut pattern is n!/(l_1!···l_j!). Thus the aggregate depends on the number of cuts but individual patterns need not agree. In particular, three labels and one cut give equal weights 3,3; four labels and one cut give 4,6,4. Do not equate the transitive master universality with arbitrary fixed observed cut positions.

For a random ordered partition at fixed j, its sizes have exactly the law of j boxes receiving n independent uniform labeled balls, conditioned on every box nonempty. If one names a block, its factorial moments are
E[(L_1)_r] = (n)_r Σ_{a=0}^{j-1} (−1)^a binom(j−1,a)(j−a)^{n−r}/(j!S(n,j)), r≥1.
The numerator chooses the r ordered balls pinned to block 1; inclusion-exclusion ensures all other blocks are nonempty. This supplies the marked block-size correlations hidden by the Eulerian scalar. Joint factorial moments follow by pinning r_i≥1 in each of h named blocks and using j−h in the inclusion-exclusion sum. No independence claimed under the surjectivity conditioning.

Verification via direct permutation expansion through n=7 and the Stirling recurrence (see replay in next section). Cross-link: the archived [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggests preserving named cuts; [pair-only deck obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) demonstrates why a total moment need not recover joint marks.

Replay: 28 exact coefficient comparisons, all agree, n=1 through 7 (all permutations).
