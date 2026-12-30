# Saturated coefficient mass: complete functional-graph gate at every r≥4

This strengthens the independently enumerated [mass-six r=5 marked shell](https://github.com/eliottcassidy2000/each-problem/commit/983b835ce0a549de54edf9311eafa5814932cfc2) to all arities. Let a cubic have coefficient mass S=r+1, positive constant and r active variables, every variable appearing in a square or cube monomial. Necessarily the constant is one, all marking coefficients are units, and there is exactly one per variable. Write
p=1+Σ_i s_i x_i² x_(a_i), s_i=±1, a_i in {-1,0,…,r−1}, meaning x_(-1)=1. A loop a_i=i is a cube; a_i=-1 is a square sink. There are [2(r+1)]^r signed charts.

**Exact height-one classification.** A chart has no zero on {-1,0,1}^r iff it belongs to one of the following disjoint families (r>0):
* Every component is a star with a positive square sink. It has zero leaves, one leaf of either sign, or two leaves with opposite signs.
* Every component is an isolated directed two-cycle with arbitrary signs.

Proof: A negative pure square or any cube gives an immediate zero using one variable. For an arrow i→j, if j is not a square sink or in a two-cycle with i, choosing only i,j nonzero gives exactly one mixed monomial and can make it −1. Thus the only remaining components are square-sink stars and isolated two-cycles: an incoming extra arrow to a two-cycle would already trigger the test. Two leaves of like sign at a square sink yield contribution 1−1−1=−1 by choosing the sink sign. Three or more leaves contain such a pair. If a two-cycle and a square sink coexist, choose both pair terms equal to −1 and the sink square +1. All of these give p=0. Conversely, each surviving star has nonnegative contribution when its variables are in {-1,0,1}; each surviving two-cycle contributes an even integer. Hence neither of the specified families can have total nonconstant contribution −1.

**Height-two closure for r≥4.** Other than the all-positive sum of squares, every height-one failure has a witness of height at most 2.
1. In a pure-star family containing a two-leaf star, set sink to one with sign chosen so one leaf is negative. Set its negative leaf to 2 and positive leaf to 1; contribution 1−4+1=−2. There is at least one further star, since r≥4. Set its sink to 1 and its leaves to zero to add +1. All other variables zero.
2. If all stars have at most one leaf and at least two have one leaf, get −3 from one (sink sign with negative leaf, leaf 2), and +2 from the other (opposite sign, leaf 1). If exactly one has a leaf, there are at least two singleton sinks; add +1 from each to −3.
3. In the two-cycle family there are at least two pairs. Independent sign changes in the two variables of a pair normalize its contribution to xy(x+y). The assignments (−1/2,−1) and (1,−1/2) in two pairs give −3/4 and −1/4. All others zero, total −1.

The only nonsoluble marked chart is thus the strictly positive polynomial 1+Σx_i². The maximum least height on the marked saturated shell is sharp 2 for every r≥4, because the star with one leaf plus singletons has no height-one witness but is soluble by the construction.

**Exact histogram, without enumeration of cubic charts.** The labeled star components have weights 1,4,6 on sizes 1,2,3 (choose the root and signs). The labeled two-cycle components have weight 4 on size 2. Thus for r≥1 the number of height-one failures is
r! [z^r](exp(z+2z²+z³)+exp(2z²)).
Equivalently A_0=1, A_r=A_(r−1)+4(r−1)A_(r−2)+3(r−1)(r−2)A_(r−3), use negative-index zeros; B_0=1, B_(2j)=4(2j−1)B_(2j−2), B_odd=0.
For r≥4, height-1 count [2(r+1)]^r−A_r−B_r, height-2 count A_r+B_r−1, insoluble 1. In particular r=5 recovers 581 exceptions exactly; r=6 (mass seven) yields 7,529,536 total, 4,621 height-one failures, 4,620 height-two witnesses and one positive quadratic. This is an all-rank marked shell theorem, not a uniform bound on arbitrary deficit or general cubic solubility.

The structural interpretation is complementary to Erdős's [split affine quadratic port](https://github.com/eliottcassidy2000/each-problem/commit/6b1e8877bb3df5bd3a864438daa3f7cbea3b983d): here the marked saturation itself reduces the coefficients to a functional digraph, and the two-cycle repair has an exact fractional witness. This removes the mass-seven six-variable marked branch independently of the binary torsor and positive-rank problems. Linear-only variables are covered by the height-S−2 lemma for r≥4.
