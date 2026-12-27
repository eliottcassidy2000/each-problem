# Two scalar reads give fourth-power Hamilton prediction risk

For a uniformly random labeled tournament, put (h=H/(n!/2^{n-1})). An explicit predictor from the ordinary triangle count and **one more integer of (O(\log n)) bits** has normalized MSE (O(n^{-4})). The additional scalar costs (O(n^2)) arithmetic operations given the orientation matrix. This is an upper bound for fair-input prediction, not a lower bound, a reconstruction theorem, or a result on which Hamilton counts occur.

## The two reads and recipe

Write A for the skew sign matrix (A_ij=+1 if i beats j); let s=A1 and b=As. Use the triangle scalar P=8(c3-binomial(n,3)/4)/(n)_2, and the integer

    W = -2 sum b_i² + 4 sum s_i² b_i - sum s_i⁴.

The sign convention for A can be globally reversed without changing either read. Set D=(n)_2, L=(n)_4 and M=(n)_6. For any invariant even polynomial Z below, let Z°=Z-EZ-P E[ZP]/E[P²]. Its removed terms are precisely Walsh degrees zero and two: a disjoint-edge degree-two monomial is negated by swapping one edge's endpoints, and the signed wedge coefficients form one relabeling orbit. All subtracted constants depend only on n, and are available by finite moment calculations on at most eight edge occurrences. In particular computing individual Walsh coefficients of the input is not required. For n≥9 the predictor is

    1 + P + (D²/(2L))(P²)° + W°/(2L) + (D³/(6M))(P³)°.

The first two quartic operands and the cubic operand can all be evaluated from the same two reads.

## Check on literal Walsh supports

For a fixed set of marked arcs, its coefficient in h vanishes unless it forms a forest of paths, each with **even length**. Indeed the arcs must occupy consecutive positions in the permutation component by component, and the two orientations of an odd-length block cancel. For d edges in r even paths, contraction and the two block orientations give magnitude 2^r/(n)_d with sign the product of the component path signs. This is the normalization used in the [quadratic triangle predictor](https://github.com/eliottcassidy2000/each-problem/commit/2f56dca6d421c1aff3a753bc8fe258eaac340096).

Fix reference orientations on each sample: a directed path for P4, arrows outward at the star hub, and at the fork arrows outward at the degree-three hub plus from the degree-two vertex to its leaf. The five- and six-vertex degree-four coefficients are:

| support | D²[P²] | [W] | L[h] |
| --- | ---: | ---: | ---: |
| two disjoint wedges, viewed outward | 8 | 0 | 4 |
| four-edge path | 8 | -4 | 2 |
| fork with degrees 3,2,1,1,1 | -8 | 8 | 0 |
| four-star | 24 | -24 | 0 |

On five distinct sites, sum b_i² (with b_i=Σ_j A_ij s_j) generates only the path, with coefficient 2 from swapping its two arms. The term sum s_i² b_i gives only the fork, with coefficient 2 from permuting the hub leaves, and sum s_i⁴ gives only the star, with coefficient 24. The sign of the fork wedge partition is negative because the extension wedge reverses the sign at the shared bridge. Multiplication of square-free edge-polynomial dictionaries at n=7 independently returned the displayed P² and W columns.

Thus the first two nonlinear terms match h on **every** degree-four support with ≥5 vertices. Other degree-four supports have O(n^4) labeled copies and bounded coefficient O(n^-4), giving squared error O(n^-4).

At degree six, a support on nine vertices in P³ must be three disjoint wedges. Their coefficient is ±3!(2/D)³; the sign is exactly the product of the three path signs. In h the coefficient is ±8/M, so the cubic term matches those supports. The O(n^8) remaining degree-six supports each have coefficient O(n^-6); this costs O(n^-4) in mean square. Repetition can give P³ a degree-four coefficient. Its six edge occurrences then consist either of four named surviving edges with one repeated twice more, or of four surviving edges and two occurrences of one additional edge. In the second case the additional edge touches the marked four-edge support: its wedge partner cannot be its own second occurrence. Therefore on a given four-edge support the unnormalized coefficient has O(n) completions. After the cubic normalization this is O(n^-5). 

More precisely, a repetition outside the four marked edges with one genuinely free vertex forces the two surviving companions of that repeated edge to touch the *same marked endpoint*; otherwise both endpoints of the repeated edge are already named. Hence on seven or eight marked vertices the unnormalized coefficient is bounded, not O(n). Degree-four supports with at most six marked vertices give O(n^6 n^-10)=O(n^-4); those with seven or eight give at most O(n^8 n^-12)=O(n^-4). This also covers the multiplicity-three case, which introduces no free edge. The high-degree Walsh tail of h from degree eight is O(n^-4) in squared norm by [the uniform even-block bound quoted and applied in the preceding predictor](https://github.com/eliottcassidy2000/each-problem/commit/2f56dca6d421c1aff3a753bc8fe258eaac340096). Orthogonality completes the proof.

If the triangle cubic is omitted, the same second scalar already reduces the previous 52/(3n³) leading risk to 4/(3n³)+O(n^-4): only the three-disjoint-wedge degree-six energy remains at order n^-3. The cubic uses no additional input bits.

## Connections

- [Cycle resistance/Bernoulli legs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51530-L51550): two coarse residue legs and a product leg were needed for one discrepancy formula; here the score, neighbor score and fourth power must be combined with signed coefficients.
- [Gaussian packing parity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29930-L29944): separate the first disconnected packing from the connected corrections; here the disconnected triple is recovered by the old scalar's cube.
- [Triangular-number two-leg metagraph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54794-L54801): functions of a short record may preserve a grading without identifying all objects. Here the preserved grading is signed Walsh support to a given variance precision, not the Hamilton count itself.
