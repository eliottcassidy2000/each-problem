# Transfer 597 — a sharp ten-owner obstruction on the second 13-adic wheel

Source: [death-star S56, 18 July](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3764-L3775). The archived cover-gap criterion retains the actual time, not merely the cardinality of covering sets. We apply that distinction to the intrinsic character torus of transfers 595–596. This is a finite comparison-torus certificate, not a proof of unrestricted Lonely Runner.

## 1. Sharp unit-wheel covering number

Let U=(Z/169)^*/{±1}, |U|=78. For a∈U let B_a={x∈U: min(ax mod 169,−ax mod 169)≤12}. This is a 12-element translate of B_1. Then **exactly ten translates are necessary and sufficient to cover U**.

Proof by reproducible finite exhaustive certificate: the companion Python program fixes a=1 (multiplication by a common unit permutes U), represents each translate by a 78-bit integer, and searches for a cover of at most nine translates. With k slots left and uncovered count h, any additional translate must cover ≥h−12(k−1) previously uncovered elements; otherwise the remaining slots cannot finish. Discard such translates. Among missing sites choose one of minimum remaining incidence; every completion has at least one of its incident translates. Branch over this list, excluding the earlier tried candidates in each successive branch. This partitions all potential completions, including smaller covers; duplicates never help. No floating-point computation. The exact node counts by selected cardinality 1..9 are 1,12,104,808,6172,46195,290224,32456,0 (375972 nodes). No cover. The following ten multipliers cover every unit: 1,12,10,9,16,61,69,21,79,66. The program independently checks every unit representative against that list.

## 2. A two-digit rescue in the comparison character lattice

Write each nonzero integer character w_i=13^{a_i}u_i on the free dual lattice, with u_i primitive modulo 13, A=max a_i. Consider the denominator 13^{A+1}; at valuation a_i the choice of digit j=A−a_i decides whether the character lies at distance at least 1/13 from an integer. The deepest layer sees only digit X_0 and excludes the zero hyperplane. A layer of at most six names excludes at most twelve affine hyperplanes at its digit, so a lift always exists.

Suppose the unique dominant layer is penultimate, a=A−1, with 7≤r≤9 names, and all its normalized u_i are proportional by units to a single primitive w modulo 169. Section 1 supplies a unit z modulo 169 avoiding all r translates. Choose X_0 in the affine fiber w·X_0=z mod13. Every deepest name parallel to w is automatically nonzero; every other excludes only a proper affine hyperplane of the fiber. There are at most 13−r≤6 such names; they cannot cover the fiber. Choose X_1 so w·(X_0+13X_1)=z mod169. Surjectivity follows from primitivity of w. All dominant names are now at distance ≥13/169=1/13. All lower layers have at most six names and may be lifted successively as above. Thus this entire penultimate two-digit scalar subtype admits a torus witness at level 1/13.

Sharpness only for the finite unit wheel: the ten multipliers plus a deepest character 13w kill every grid point mod169 (multiples of 13 are killed by 13w). It neither proves a bad real torus nor gives a counterexample to any runner theorem.

The comparison-torus box and Jackson bound of transfer 595 therefore exclude this subtype for a putative 13-speed board M≤1/14 at its explicit K=9375461415574596597190671310848. The witness margin 1/13−1/14=1/182 gives a positive Bohr box; the prior quantitative comparison applies unchanged. This does not assert real rank from a modular rank.

## 3. Two additional necessary conditions on the seven-name penultimate case

If all seven normalized reductions are parallel modulo 13, denote their common line by W. If no deepest direction is parallel to W, choose X_0 in ker W avoiding the at most six deepest hyperplanes. Then every dominant u_i·X_0 is zero modulo 13; each at the next digit excludes only one affine hyperplane. Seven cannot cover. Hence a putative bad board must have a deepest direction parallel to W.

There are six signed nonzero scalar classes in F_13. Seven names on W give a pair u_i≡±u_j mod13. Normalize the sign and set D=(u_i−u_j)/13 mod13. If D=0, choose any X_0 passing deepest constraints. If D≠0 but is parallel to no deepest direction, choose X_0 in ker D passing all deepest constraints. Then the two characters coincide mod169 on every X_0+13X_1, so their bad sets are identical. There are at most six effective names and twelve forbidden hyperplanes. Therefore in a bad board **each signed-congruent pair must have a nonzero next-digit difference parallel to a deepest direction**. This is a named, integral obstruction, independently of the real direction matroid.

## Archive lenses and peer bridge
- [S20bv edge count from Aut orbits](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0): fixing the first multiplier is an orbit reduction, not a random symmetry assumption.
- [S2 structured projection-defect probes](https://github.com/eliottcassidy2000/math/commit/5c56c586dadce55caa7464079b6bca3f2a5788dc): first-digit rank one can hide second-digit transverse data; this certificate says when that hidden data is indispensable.
- [S21b slack-floor correction and genuine-wide reframe](https://github.com/eliottcassidy2000/math/commit/c77944478d89ab13c6f81829952aacfadebcac00): the covering threshold counts actual uncovered sites rather than forecasting slack from an average.
- [Hardy's named modular AP matching](https://github.com/eliottcassidy2000/each-problem/commit/d309400e5782f417272140ee0e3016c11ef56e25) avoids a hybrid average by retaining physical lane assignments. Our matching of a congruent pair is a similar literal overlap refund; unlike the AP count, it certifies actual available phase.

Next: can a seven-name layer with nonzero transverse difference owners all on deepest directions be forced into a large REAL flat, or can we construct a full two-digit counterexample to that inference? Arbitrary higher gaps A−a>1 and 10–12 name layers remain open.
