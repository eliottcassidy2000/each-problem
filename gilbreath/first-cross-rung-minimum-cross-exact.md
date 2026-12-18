# First balanced XOR cross rung

Among banks using the smallest possible number s of cross pairs, the exact cost is s²−max_r min(binomial(r,2),s/2−r). The degree constraints on omitted center edges characterize every bank in this class. [Proof](https://github.com/eliottcassidy2000/math/blob/3ebb6fdf4871f5d067acb2af5aa4bcdc7afa7d8e/research/gilbreath-first-cross-rung-exact-minimum-cross-budget.md). The unrestricted question still permits more than s cross pairs.


**Now unrestricted.** [Euler's two-site net-degree proof](https://github.com/eliottcassidy2000/math/commit/beee2be8f0e98dd3590f6c84212a133bf54f370b) proves the same numerical optimum with no restriction on cross count. Restriction to the minimizing cross count may still discard optimal banks: [the two triangular boundary classifications](https://github.com/eliottcassidy2000/math/blob/d02e3cf6a6a2f3b11cb5901dcc16f859222e063a/research/gilbreath-first-cross-rung-triangular-optimizers-and-label-count.md) describe where this happens and give exact labeled counts.
