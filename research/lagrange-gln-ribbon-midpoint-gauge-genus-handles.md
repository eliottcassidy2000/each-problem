# GLn source surface handles: the exact macro-ribbon cycle quotient saves 2N−2 tests

Continued pinned source reading at [constantterm/gln 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). This is a local geometric strengthening of the actual solution's Surface.handles theorem, not a verdict on Seed.claim or RH.

Read the full relevant source definitions and proof bodies:
- [PlaneGraphs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneGraphs.lean): IsCycle, Turns, IsBoundary, Handles.
- [Surface/FillingIncidence.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/FillingIncidence.lean): pos, gp_same_node, gp_other_node, neighbour_bijective.
- [Surface/Fillings.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Fillings.lean): local-to-global filling incidence, injectivity, and preservation of the counted value.
- [Surface/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Main.lean): its actual colour gluing proof uses one binary test for each (node,ribbon index).

The proof below changes only the final handle-test bank; keep the same hypotheses on the input filling and local IsDisc diagrams.

## 1. Literal midpoint mark and the missing gauge

The source has N=2^h nodes indexed modulo N, h>=1, and neighbour(i,r)=i+2^r (mod N), r=0,...,h−1. Each node's boundary has first the input legs, then for each r two consecutive length-w segments, own and other, reversed when paired to the neighbour. The source defines the linear prefix sum S(i,k) of the f-values on the named first k boundary ports, for an arbitrary binary edge-label function f.

In the proof of Surface.handles, the seam mismatch is

    b_(i,r)=S(i+2^r,pos(h,w,r,0)) − S(i,pos(h,w,r,2w)).

For a valid IsCycle f, the induction through the paired ribbon establishes that this difference is constant along the ribbon: in particular, at its midpoint p=w,

    b_(i,r) = X_(i+2^r,r) − X_(i,r),
    X_(i,r)=S(i,pos(h,w,r,w)).

Everything here is over F2, so minus is plus. The equality uses the actual matched port labels; it is exactly the source's argument hrib before imposing the zero-seam hypothesis. More explicitly, the differences of the two prefix sums from p to p+1 are the same because the own port at p matches the other port at 2w−1−p; hence their discrepancy does not depend on p.

The local normalized disc colouring from exists_colours has boundary prefix values S(i,k). It can be shifted by an arbitrary global constant c_i in each disc: both colours of each mate pair shift, so their sum f is unchanged; the cyclic Turns condition shifts on both ends. Therefore a seam mismatch becomes b_(i,r)+c_i+c_(i+2^r).

Set the gauge c_i=X_(i,0). Then every r=0 seam is already balanced, with no test. For every r>=1 the remaining discrepancy becomes

    (X_(i+2^r,r)+X_(i+2^r,0)) + (X_(i,r)+X_(i,0)).

For each r, choose only the N−2^r equations with 0<=i<N−2^r, i.e. nonwrapping steps in the known 2^r residue chains. Vanishing makes X_(i,r)+X_(i,0) constant on each chain; therefore the omitted wrapping edges also vanish. There is no extra test for a cycle around a chain.

Once all shifted seams balance, the source's same global port-colouring construction works: on every paired boundary ribbon the shifted local colour matches its mate through the identical prefix recurrence, and internally both local equations were unchanged. External input labels remain distinct, with no imposed absolute colour in IsBoundary. This proves the same IsBoundary predicate using the smaller linear bank. In particular it establishes the strengthened statement

    Handles( (h−2)·2^h + 2 ), h>=1,

where the case h=1 is zero and h=0 can be separately taken as zero using the original declaration. The output dimension for h>=1 is sum_{r=1}^{h−1}(N−2^r)= (h−2)N+2. Compare the source's Handles(hN): the exact saving in number of tests is 2N−2. This proof gives an upper bound for the full assembled diagram; it does not assert every possible filling realizes that many homology directions. The new linear test rows are independent on the abstract unrestricted midpoint variables (for each r, the nonwrapping chains give independent differences of the r-layer variables, unaffected by the shared r=0 layer).

## 2. Exact macro rotation and genus (a separate geometric object)

Contract the planar pieces to discs with two ordered ports per ribbon index. The cyclic order on the macro darts is out_0,in_0,out_1,in_1,... . The macro ribbon graph has N vertices and Nh edges (the two opposite arcs when the shift has order two are kept as distinct ribbons). It is connected by shift 1.

More generally use any cyclic shifts d_0,...,d_(h−1) on Z/N with this same paired rotation. The number of boundary cycles of the orientable thickening is

    F = sum_r gcd(N,d_r) + gcd(N,sum_r d_r).

Proof: the usual face successor is port mate followed by the next cyclic port. For the in-darts at r this translates i by d_r, so there are gcd(N,d_r) orbits. For out-darts it advances r cyclically while translating by −d_r; after h steps the translation is −sum d_r. Thus those darts have gcd(N,sum d_r) additional boundary cycles. All darts have been counted. The number of connected components is c=gcd(N,d_0,...,d_(h−1)); capping the boundary yields total twice genus Nh−N−F+2c.

In GLn, d_r=2^r and sum d_r=N−1. Thus F=(N−1)+1=N, c=1 and

    2g_macro = Nh−2N+2.

This exactly matches the smaller seam assessment in section 1. The direct midpoint proof is what transfers the count to the literal Handles predicate; the genus equality by itself would not establish that a particular full fine-scale net realizes every macro handle.

For h=1,...,8 exact binary row-rank elimination and macro face-permutation replay yield 0,2,10,34,98,258,642,1538 independent abstract seam directions; the face count is N at every tested rung. The h=2 macro board is a torus, h=3 has genus five, and h=4 has genus seventeen. These are actual ordered-gluing values, not raw cycle counts.

## 3. Source progress and archive connections

Read next pieces of the counted-tile proof: [Compression/InductionStep.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/InductionStep.lean) introduces a negative size counter, group cuts, signed/error-tagged digit terms and a frame-tally agreement; [UniversalSystem/Description.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/Description.lean) encodes finite tile/port/count tables into the adversarial input and gives an exact run/filling correspondence. The proof of the underlying bounded cut and drawing claims is still a separate task. No full audit of the 129,503-file repository.

Three archive lenses:
- [Full icosahedral equivariance on the cycle register](https://github.com/eliottcassidy2000/math/commit/fbc2a25b2b21715f02ddfa2ff7f6294ebc596db5): local chain symmetry and the cycle register differ. Here a midpoint is a valid cycle seam observer after choosing a disc gauge, even though no full geometric identification of all tile data is asserted.
- [Genus-17 dual-surface-cell Smith calculation](https://github.com/eliottcassidy2000/math/commit/31d77f65d0fdb50bd55916e0c06b768c73a09aa1): the exact h=4 macro genus is also 17, but this new graph is the cyclic power-of-two ribbon system rather than that previous deck. The common mechanism is quotienting a tree and retaining actual dual faces.
- [Rule 30 surface symmetry genus cost](https://github.com/eliottcassidy2000/math/commit/60743e4a2869fc37d47306d6d8a8f45cae8ba727): face permutations price the literal rotation, not merely the graph or Boolean gates. Here the actual supplied rotation gives a closed orbit formula.

This is complementary to the peer's quantitative nearSpan improvements and arithmetic local rank obstructions. It lowers a specific geometric budget in the actual proof source; whether a better macro surface register simplifies the narrow/cut algorithm asymptotically remains a test, not a claim of an independent global proof.
