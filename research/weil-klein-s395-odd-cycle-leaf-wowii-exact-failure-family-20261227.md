# Transfer 158 — exact failure family for the archived WOWII-103 amplifier

Frozen index 4803, klein July21 S395, math commit 93bdfdc5c82f50c8b7030d5736f2c6fefbb2e9b7. The historical transferred example is a triangle with four leaves on each of two vertices. For the natural-log version α(G)≤floor(b(G)−log(ecc_avg(G))), where b is maximum induced bipartite size, the entire one-layer odd-cycle-plus-leaves family has a clean classification.

Let G consist of a single odd cycle C_(2r+1), r≥1, with L pendant leaves at arbitrary cycle vertices (no longer branches). Total order N=2r+1+L. Removing any one core vertex makes a forest, so b=N−1; the full graph is nonbipartite. An independent set uses at most r core sites and at most L leaves, so α≤L+r. Diameter and eccentricity are at most r+2 (two leaves at most r apart through their anchors). If r≥2,
log(ecc_avg)≤log(r+2)<r.
Consequently floor(b−log ecc_avg)≥b−r=L+r≥α. Thus no longer odd cycle in this amplifier family is a counterexample.

For r=1 the core is a triangle. Let s be the number of distinct vertices bearing leaves.
- s=0 or1: ecc_avg≤2, and α≤N−2=b−1. The inequality holds since log2<1.
- s=3: α=L. Indeed taking any core vertex excludes its at least one own leaf; at most one core vertex can be taken. All leaves attain L. Thus b−α=2, and ecc_avg≤3<e², so it holds.
- s=2: α=L+1=N−2, by all leaves plus the third core vertex, and b=N−1. All three core eccentricities are exactly2, every leaf has eccentricity3 by the other occupied anchor. Hence ecc_avg=(6+3L)/(3+L)=3−3/N. The inequality fails iff log(ecc_avg)>1, equivalent to N>3/(3−e). The threshold lies between10 and11, so **failure iff N≥11**.

Thus the entire class of graphs with an odd cycle core and only immediate pendant leaves fails the quoted conjecture exactly on triangle cores with leaves on precisely two anchors and total order at least11. The distribution between those two anchors is irrelevant provided both are positive. The old 4+4 example is just the first order on an exact infinite family; e.g. 1+7 works too. This uses the natural logarithm as in the historical calculation, not log base2. No priority over already-published counterexample families claimed.

The mechanism is a one-unit floor margin controlled by actual occupied anchors, not simply total leaf count. It parallels the recent literal metagraph loop-vs-duplicate split and the historical alternating odd-cycle core transfer. It does **not** classify arbitrary unicyclic graphs with deeper trees or prove the original general conjecture (which is false).
