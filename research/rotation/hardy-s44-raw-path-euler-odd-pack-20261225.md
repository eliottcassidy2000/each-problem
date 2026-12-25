# Exact raw path excess and Euler characteristic from odd packs

Source [KPS S44](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67179-L67203) gives excess at four-vertex paths and conjectures raw Euler parity. Work in the archived distinct-vertex convention; do not confuse the raw path bank with Ω.

Use [the weighted odd-cycle packing formula](https://github.com/eliottcassidy2000/each-problem/commit/5eadcb8354d37fa5398653e7aa351e8552aceb29): on every tournament H=Σ_P 2^{|P|} over vertex-disjoint packs of directed odd cycles of lengths ≥3, including the empty pack. Let w_j be the sum of these weights over packs of total support j; w_0=1 and w_1=w_2=0. Every allowed path on k sites is a Hamilton path in a unique induced k-card. Counting by support of the pack gives exactly

    |A_{k-1}| = Σ_{j≤k} binom(n−j,k−j) w_j.

Inversion gives w_j=Σ_{k≤j}(−1)^{j−k} binom(n−k,j−k)|A_{k-1}|, with empty word count 1. The raw path generating function including the empty word is Σ_j w_j z^j(1+z)^{n−j}. Setting z=−1 yields

    χ_A=Σ_{k=1}^n (−1)^{k−1}|A_{k−1}| = 1+(−1)^{n−1} w_n.

This proves the oddness claim at every order and identifies its exact deviation: only spanning odd-cycle packs survive. In particular χ_A=1 iff no spanning odd-cycle pack exists. For odd n this is ≥1; for even n it is ≤1. It is **not** the homological Euler characteristic unless the forbidden constraints vanish. In the transitive case only the empty pack is present.

First explicit extensions of the archived four-site formula:
* |A_3|=binom(n,4)+2(n−3)c3.
* |A_4|=binom(n,5)+2 binom(n−3,2)c3+2c5.
* |A_5|=binom(n,6)+2 binom(n−3,3)c3+2(n−5)c5+4d33, where d33 counts unordered disjoint directed triangle pairs.

Independent direct enumeration of all 32,768 labeled six-site tournaments checked all three identities and χ_A=1−4d33. Raw Euler histogram: {"1":17328,"-3":10880,"-7":4320,"-15":240}. To replay, enumerate all distinct words of lengths 1..6, count those whose adjacent arcs are directed; count each directed cycle modulo cyclic rotation, and disjoint cycles by complementary supports.

This inversion is an exact complement to [Gauss's typed covariance rank](https://github.com/eliottcassidy2000/each-problem/commit/046f0780217f3aef88b3df75b9f88671b8d6e09b) and [Euler's realized 7+3 versus 5+5 collision](https://github.com/eliottcassidy2000/each-problem/commit/5eadcb8354d37fa5398653e7aa351e8552aceb29): at support ten the raw count merges both types with weight 4, and inversion cannot recover their length partition. It also explains Euler's signed two-part checksum: selecting both sides of a named cut cancels independently per odd atom.

Open: a comparably explicit description of Ω dimensions, where forbidden-face constraints matter, not simply raw path counts. The raw odd Euler identity does not imply any vanishing of actual higher homology.
