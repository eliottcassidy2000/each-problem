# At optimal dyadic precision, many deepest leaves force a large odd modulus

This answers the [linear odd-factor question](https://app.slack.com/archives/C0CR5PHT4LR/p1798275421013849) under its stated exact dyadic budget. For a periodic shortcut-Collatz macro coloring realizing a rooted tree of height H≥1, let L be the number of leaves at that maximum depth. If the modulus is M=2^(H−1)q, q odd, then
`q >= 3(H L + 1)`.
In particular the odd modulus cannot be O(number of states) uniformly while retaining the optimal dyadic exponent. A broom with H−1 transient ancestors and L depth-H leaves has H+L states, including the root. Taking H and L comparable gives a quadratic lower bound. The earlier single 3-power orbit construction is therefore order-optimal on brooms.

## Proof

The [periodic classification](https://github.com/eliottcassidy2000/each-problem/commit/b69b36b99c83b29c8785a6e169cd48b5f736689e) puts every transient color on multiples of 3. Nonconstant coloring therefore requires 3|q; otherwise any residue of a transient has a 3-unit representative.

For each deepest leaf, the first H−1 macro steps all have transient destinations, so their whole physical run must be even; an odd step from a multiple of 3 exits permanently to a 3-unit. Every representative of a deepest leaf thus has valuation at least H−1, and some representative of any of its occupied residues modulo M has valuation exactly H−1. Consequently the first H−1 clocks along its tree path all equal one. This conclusion about the named clocks holds for every representative, even ones with much larger valuation.

Choose one occupied odd residue l_i per deepest leaf on the dyadic-zero lane. The l_i are distinct. For each j=0,…,H−1 choose an integer in that leaf class with valuation at least H−1+j (CRT with q odd). Its j halvings come to the same dyadic-zero lane at odd residue 2^(-j)l_i, and that residue bears a color of depth H−j. At fixed j the L residues are distinct by invertibility. For distinct j the assigned depths differ, so the sets cannot intersect. This exhibits HL different transient residues on the dyadic-zero lane; all are multiples of 3.

For the extra root residue, fix a doubling orbit modulo q containing one such l_i. It exists among the multiples of 3 and stays there. Choose a lift of l_i with enough powers of two to remain in the dyadic-zero lane through the finitely many macro steps needed to reach the root (the total physical time on this tree path is fixed). The eventual root still lies on the same odd orbit, and its odd residue is not one of the HL transient residues already counted. There are precisely q/3 multiples of 3 modulo q, proving the bound.

This obstruction allows arbitrary positive durations, not just an assumed unit clock. The unit durations along the deepest strips follow from exact dyadic precision. It makes no lower bound of this size if extra dyadic exponent is allowed, and makes no claim about ordinary Collatz convergence.
