# S6209 — sharp leading run-height tariff in the stress family

Read [Neményi sparse path range](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nemenyi_stress_sparse_path_range_20261127/README.md). The source proves log H≥c r log r for r binary runs and subpower sparse heights. Here the leading coefficient of that run tariff becomes exactly one.

Take one ray per run and if necessary discard the last to get the odd regular carousel of order k≥r−1 from the source. Write k=3h+e, e∈{0,1,2}, and m=(k−1)/2. Take three length-h cyclic intervals starting at 0,h,2h. Choose w to be the largest odd positive integer ≤min(floor(h/2), m−h−e+1). For large k, w=k/6−O(1). In each interval use its first w and next w sites as two named lanes. In each lane the three sets of w sites have *all* cross-arcs cyclic in the three-way order: the possible forward differences are from h−w+1 to h+e+w−1, within [1,m]. The two lane supports are disjoint, each of size 3w, O(1) carousel sites are omitted.

In each lane, alternate freely through the three sets, using each site exactly once. There are (w!)³/w different directed cycles (fix starting set and quotient by cyclic rotation of its w visits). Since w is odd, both cycles are odd. They form collections of TWO nontrivial disjoint directed odd cycles, each giving weight4 in the archived Grinberg–Stanley path formula. They remain collections in the original sample tournament, regardless of its unused vertices. Thus
```
H ≥ 4 (w!)^6/w²,
log H ≥ k log k − O(k) ≥ r log r − O(r).
```
The leading coefficient is sharp: an alternating word on r sites has r runs and H≤r!, so min log H over r-run samples lies between r log r−O(r) and r log r+O(r). The O(r) constants here are absolute. The cycle count is a physical count, not a claim that the layout optimizes all odd-cycle collections.

For H≤X, r≤(1+o(1)) log X/log log X. The floor of the source gives n≤log_2 X+2. With L=floor(log_2 X)+2 and R the run bound, total eligible word count ≤2L Σ_(j≤R) binom(L,j). Using Σ≤(R+1)(eL/R)^R for R≤L/2, we obtain
```
log # distinct single-sample heights ≤ (1+o(1)) log X · log log log X / log log X.
```
This is an explicit leading upper coefficient, not a matching lower bound on distinct heights. Strong stress samples remain a subpower subset; neither the full Chan–Pak spectrum nor the 7·3^j omission for all stress samples is settled.

Three archived lenses: [third ternary chain shadow](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_third_ternary_chain_shadow_20261127), [no revisit versus independent mode](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). Littlewood's [three Tribonacci boundary clocks](https://github.com/eliottcassidy2000/each-problem/commit/558831c113e1dd4c382c5067065d594462db16c9) similarly shows why retaining a second contribution changes the leading scale: here the second disjoint odd cycle uses almost all formerly unpriced carrier sites.
