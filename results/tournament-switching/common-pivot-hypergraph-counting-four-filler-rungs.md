# Four filler rungs recover the exact hypergraph success law from tournament switching

Use the [common-pivot complementary-bin convention](https://github.com/eliottcassidy2000/each-problem/commit/ba6e3d4edf10a9099fa6124e20bce73eec3d87d5). The same construction that realizes the hypergraph property-B decision problem (including arbitrarily long odd cycles) can transport the full law of which hyperedges become bichromatic. Four constant-size filler banks suffice for exact counting, with either all rows or only rows external to each mark.

Let a finite hypergraph have h labeled vertices and m labeled hyperedges. Build a tournament with pivot p, private pairs (a_i,b_i) for i=1,...,m, witness rows w_1,...,w_h, and three groups of r filler vertices. Mark S_i={p,a_i,b_i}. Make p beat everyone, a_i beat b_i, and the private pairs point uniformly forward by index. Using outgoing adjacency bits, set the pair pattern from witness w_j to (a_i,b_i) to 10 if j is in edge i, and 00 otherwise. Give the three filler groups the constant patterns 00,01,11 across every private pair. Orient all remaining arcs arbitrarily; they do not enter any marked bin. Every mark has 10-bin exactly its designated witnesses and its other bins contain the appropriate common filler group. On the full row convention the internal rows have patterns 11,01,00; excluding them changes none of these conclusions.

For uniform switching x, normalize row v by the pivot bit. The bin is (r_v(a_i)⊕r_v(p),r_v(b_i)⊕r_v(p)) up to a single column translation. The selected color is y_v=x_v⊕r_v(p). The y_v are mutually independent fair bits. Put z=2^(−r). A filler group supplies only 0, only 1, or both, with probabilities z,z,1−2z.

## Distribution and extraction

Let X be the hypergraph bichromatic-edge indicator vector on the witness colors, and Y_r the shattering indicator vector on the tournament. In the literal coupling, if all three filler groups supply both colors then Y_r=X. Therefore

    d_TV(Law(Y_r), Law(X)) ≤ 1−(1−2z)^3 ≤ 6z,

uniformly in the number and overlaps of the marks. In particular joint feasibility is equivalent to hypergraph 2-colorability. The limiting law is more informative than a statement about feasibility alone.

In fact for every event E⊂{0,1}^m, P_r=Pr(Y_r∈E) is a polynomial of degree at most three in z. Condition on all three filler statuses. The conditional law depends only on those statuses, not on r, and their probabilities are products of three affine factors. At z=0 all statuses are mixed, giving P_0=Pr(X∈E). Lagrange interpolation on z=1/2,1/4,1/8,1/16 gives

    P_0 = (−P_1+14 P_2−56 P_3+64 P_4)/21.

Multiplying by 2^h recovers the exact number of witnesses for E. In particular four exact tournament probability calls recover the number of proper two-colorings without using a large filler bank. Alternatively r=h+4 gives an error <2^(−h−1), so one exact tournament probability suffices by nearest-integer rounding after scaling by 2^h. This is an exact reduction of counts, not an efficient procedure for computing the input tournament probabilities.

Finite replay: hyperedges {0,1} and {1,2,3} give probability vector (1/8,1/8,3/8,3/8) in mask order. Enumerating literal pivot bins at all four r and applying the formula agrees both with internal rows included and with external-only rows.

Historical parallels: [coarse-reducible families versus shallow tests](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16661-L16668); [blocker-hypergraph accounting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47811-L47818); [scalar versus labeled branch sectors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70102-L70109). The atlas's [joint switch legality card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md) concerns a different observer (cut size), but likewise separates local feasibility from joint constraints.
