# Strong five-pack search: only 15 sites and at most five mixed interfaces

2026-12-26. This narrows the [3153 consecutive-bridge upper bound](https://github.com/eliottcassidy2000/each-problem/commit/03c334ecdce4f03ae3a11b9d887ca4b9046becaf). We use the exact strong floors 17,97,553 at pack sizes 2,3,4, with the last taken from the [reported exact four-pack replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798310280921589). The five-pack minimum is not computed.

## The spare vertex cannot improve the minimum

Replace each chosen odd cycle by a triangle within its vertex support. Let a strong board of order 3k+1 contain the k disjoint triangles, and delete their unique spare vertex v. If it remains strong, it still has the marked pack and strictly fewer Hamilton paths: its odd-cycle packs persist and v belongs to a new triangle. Otherwise the strong components after deletion are unions of marked triangles, hence multiples of three. Let S be the first component, of order a, and choose w in S with v→w (it must exist by strong connectivity). Then the induced board on (V minus S)∪{w} is strong: w reaches all the later components, the last reaches v, and v reaches w. The two strong boards share just w. [Busch's path merge lemma and sharp floors](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) give the product floor 3*5^((a−3)/3)·9*5^((3k+2−a−5)/3) = 27*5^(k−2). At k=5 this is 3375>3153; at n≥17 Busch gives ≥5625. Thus a global minimizer occurs at 15, even without knowing its exact H.

## The mixed-interface sieve

On five named triangle blocks let e_ij be the connected two-block odd-pack weight (H on the pair minus 9), f_S the connected three-block weight, and g_U the connected four-block weight. A pack has a unique partition of the block set by the supports of its cycles; an unused block is counted in the singleton factor 3. The full weight is
```
H = B + sum_{|S|=3}(9+e_(complement S)) f_S + 3 sum_{|U|=4}g_U + g_[5],
B=243+27 sum e +3 sum_{disjoint pairs i j, k l} e_ij e_kl.
```
The two-block table is e in {0,8,14,18,20,22,24,28,32,34,36}; zero means a pure interface. Direct six-site DP over all 512 masks gives counts 2,18,36,12,90,36,72,144,36,36,30.

If there are eight or more mixed interfaces, B≥3699 since the minimum number of disjoint edge pairs at m=8,9,10 is 9,12,15. At seven interfaces the possible (B at e=8, #two-mixed-edge triples, has zero-disjoint-neighbor edge) data are (2907,6,yes), (2907,3,no), (3099,5,no),(3291,7,no). Increasing any edge with a disjoint neighbor costs ≥306, above the remaining slack at the lowest base. In the first pattern a possible upgrade is only on the central edge, never an edge of a two-mixed-edge triple. Every such triple is strong and needs f≥97−27−3(8+8)=22, charged with coefficient at least nine. Thus seven interfaces are impossible below 3154.

For six and five mixed interfaces the remaining exact abstract screen is small. Choose the least 10-bit mixed-edge mask under S5 (lexicographic pairs), enumerate each pure edge's direction and each mixed edge's possible e. Skip nonstrong quotients. For each strong triple S set f0_S=max(0,97−27−3sum_{ij⊂S}e_ij), and set f0=0 otherwise. For each strong four-block U define
```
r_U=max(0,553−81−9sum_{ij⊂U}e_ij−3sum_{S⊂U}f0_S
                     −sum of e_ij e_kl over the three matchings on U).
```
Then the lower bound B+Σ(9+e_complement)f0+(3/2)Σr_U is safe. Any increase f_S−f0_S can lower at most two r_U, by at most three per unit each, so its cost in the full ledger pays for both discounts. A mixed interface joins its two strong components in both directions, hence strong quotient and strong physical induced board are equivalent.

Exact abstract replay counts at cutoff H≤3153:
```
m   canonical masks                    surviving (weight vector,pure orientation)
6   63,126,183,187,207,221              0 for every mask
5   31,55,59,62,185,220                 0,0,0,0,2,1
```
Replay loops: for each canonical mask and each weight assignment, compute B and skip if above cutoff. Replace each mixed interface by both directed arcs and fill pure interfaces from all binary direction patterns. Test reachability on the five-block graph and each induced triple/quad. Compute f0,r_U above, compare twice the lower bound to 6306. There are only 162 weight assignments at B≤3153 for mask 183 (the K4 plus an isolated block). This screen leaves three five-interface weight/orientation cards and the cases with ≤4 mixed interfaces; it does not yet replay the literal 3×3 matrices over those cards.

Archive comparisons: [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) distinguishes the spare vertex from a cut; [phase gluing by cuts](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) suggests pricing a shared constraint only once; [Merrifield–Simmons packing](https://github.com/eliottcassidy2000/math/commit/3a46d9057ab54e4f94440f9a04c5a0a2ae46bbcb) is the analogue of taking the actual disjoint block partition before weighting.
