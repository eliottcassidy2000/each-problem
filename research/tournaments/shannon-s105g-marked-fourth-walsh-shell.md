# S105g transfer: marked-pair fourth Walsh shell

Actual source [kind-pasteur S105g](https://github.com/eliottcassidy2000/math/commit/66df849d3b95ef5a2374d06224950b43f4ca8bbb). The source's n=5 table correctly gets 60 nonzero coefficients of magnitude 1/8, E4=15/16, E4/E0=1/60; its later printed 211/225 is a formatting arithmetic error. The n=6 ratio 1/45 is correct. We extend the already-known even-path support rule to the named pair distribution of fourth-level energy, rather than just its total.

Write H for Hamilton path count, f=H/EH, and (n)_k for falling factorial. In H's Walsh expansion a support S contributes precisely if its underlying undirected edges constitute a disjoint union of paths with even edge lengths. Compressing each component in a Hamilton order shows the mean-normalized coefficient has magnitude 2^r/(n)_k, where k=|S| and r=#components: the two orientations cancel on an odd block and agree on an even block. In degree four the only possible shapes are one P5 or two disjoint P3 wedges.

There are (n)_5/2 paths and (n)_6/8 pairs of wedges, contributing respectively 4 and 16 in units (n)_4^(-2). Thus E4/E0=2(n−4)^2/(n)_4 for n≥5 (zero at n≤4). 

## Named two-edge read
For a fixed adjacent edge pair, the P5 count is 3(n−3)_2 (place the known wedge in any of three slots in a length-four path), and the double wedge count is (n−3)_3/2. For a fixed disjoint pair the P5 count is 12(n−4) (three position pairs separated by ≥1 other edge, with four order/orientation choices after reversal quotient); the double wedge count is 4(n−4)_2 (choose which endpoint of each known edge to extend). Consequently the weighted masses are
- A=4(n−3)(n−4)(2n−7)/(n)_4² for adjacent edges;
- D=16(n−4)(4n−17)/(n)_4² for disjoint edges.

The difference changes sign *exactly* between n=10 and n=11: its numerator is 4(n−4)(2n²−29n+89). Thus on small boards being incident actually makes two marks less likely to coexist in a fourth-energy support than being disjoint, despite the degree-two energy living exclusively on wedges. For n≥11 the order reverses. These are squared Walsh masses, not directed-cycle counts or path-extremum statements.

Normalize by E4/E0 and regard a support as random with probability proportional to its squared coefficient. If p=4/binom(n,2), a=A/(E4/E0), d=D/(E4/E0), its edge-incidence covariance matrix has diagonal p−p², adjacent entry a−p², disjoint entry d−p². This matrix is in the line graph association scheme of K_n. On the constant subspace its eigenvalue is zero (every support has exactly four marks). On the zero-sum unsigned star span it is p+(n−4)a−(n−3)d, multiplicity n−1; on the complementary edge subspace it is p−2a+d, multiplicity n(n−3)/2. Their difference is (n−2)(a−d), so the two covariance modes exchange order at exactly n=11. This is a marked spectral effect and does not claim that the signed cut/cycle geometries coincide with the unsigned star space.

Direct enumeration of all 4-edge banks at n=5,...,9 gives integer numerator triples (adjacent,disjoint,total): (24,48,240),(120,224,2880),(336,528,15120),(720,960,53760),(1320,1520,151200), with all formula checks exact. The analytic combinatorial count holds at every n≥5.
