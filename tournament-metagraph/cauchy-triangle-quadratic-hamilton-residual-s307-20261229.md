# S307: the correct two-scalar relationship is a quadratic Hamilton regression with sharp residual

Source [S307](https://github.com/eliottcassidy2000/math/commit/37f0caf9fef85d55946c1e3346f972c35ba44c14) suggests Hamilton count H and directed triangle count c3 are two independent Krawtchouk coordinates carrying all leading structure. The actual full uniform labeled tournament law is more specific: c3 is exactly the first nonconstant Walsh projection of normalized H, and its square explains the next scale. We compute the sharp residual for the best quadratic predictor based on c3.

Let R=H/(n!/2^(n−1)), Z=R−1, A skew signs, s=A1, P=P₂ the degree-two Walsh term. The earlier [score identity and Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give P=1−||s||²/[n(n−1)]. Since c3=n(n²−1)/24−||s||²/8, exactly
P=8(c3−E c3)/[n(n−1)].
Here E c3=binom(n,3)/4. Thus the best affine predictor of Z from c3 is exactly P by orthogonality. With v=Var Z=2/n−14/(3n³)+O(n^−4), E P²=2(n−2)/[n(n−1)], its squared correlation is
Corr(R,c3)²=1−1/n+4/(3n²)+O(n^−3).
This high correlation is not two independent modes. The [earlier degree-four theorem](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) proved P₄=(P²−EP²)/2+O_L²(n^−3/2). We sharpen its error and separate the motif types.

**New theorem.** Over all quadratic polynomials g in c3,
inf E[(Z−g(c3))²] = (52/3+o(1)) n^−3.
In particular the optimal second-order regression reduces the residual from order n^−2 to order n^−3, but a definite next-scale contribution survives.

## Signed motif proof

Use normalized outward wedge signs w: for a center v and pair of adjacent edges vu,vw, w=A_vu A_vw. There are n·binom(n−1,2) such wedges. P=−2/(n)_2 Σ_w w. The centered square divided by two has coefficient 4/(n)_2² for each distinct unordered wedge pair (times the product sign); identical pairs only contribute the removed constant. P₄, by the even-block Hamilton rule, has exactly two types: connected four-edge paths with coefficient magnitude 2/(n)_4, and two vertex-disjoint wedges with coefficient magnitude 4/(n)_4. Here (n)_j denotes falling factorial.

For disjoint wedges, P₄ and the half-square agree up to O(n^−5) per support, and their squared difference summed over O(n^6) supports is O(n^−4). When two wedges meet in one vertex but no edge, their four-edge union is a connected tree on five vertices. Precisely three shapes occur:

- Path on five vertices: unique decomposition into two wedges. Signed P₄ agrees in sign with their product (the two internal wedge orientations each contribute a minus to forward-path signs). Residual coefficient 2/(n)_4−4/(n)_2²=−2n^−4+O(n^−5). Number of labeled supports (n)_5/2.
- Fork of degrees (3,2,1,1,1): unique decomposition into wedges, no connected path contribution. Residual coefficient magnitude 4n^−4+O(n^−5). Number (n)_5/2.
- Four-leaf star: three wedge-pair decompositions, all with identical product sign, no P₄ contribution. Residual magnitude 12n^−4+O(n^−5). Number (n)_5/24.

Orthogonality of distinct Walsh supports gives combined degree-four residual energy (2+8+6)n^−3+O(n^−4)=16n^−3+O(n^−4). All remaining degree-four supports have at most four vertices and bounded decompositions per support; they contribute O(n^−4).

The half-square also has degree-two parts when the wedges share an edge. For an adjacent pair of residual edges centered at v, the shared canceled edge can join v to any of n−3 outside vertices, giving the same product sign, or join the two other endpoints, giving the opposite sign. Thus the degree-two half-square coefficient is 4(n−4)/(n)_2² times the outward wedge sign. It lies exactly in the one-dimensional P direction and is removed by adjusting the linear coefficient in g. For a disjoint residual edge pair there are at most four choices for the shared edge, producing O(n^−4) coefficients over O(n^4) supports; the resulting energy is O(n^−4). Constant is free. Hence the predictor with half-square coefficient and adjusted linear term realizes error 16n^−3+O(n^−4) in levels ≤4.

Every quadratic in c3 has Walsh degree ≤4. The degree-six Hamilton energy is [exactly from the known forest numerator](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) [4(n−6)^3+2(n−6)]/[3(n)_6] = (4/3)n^−3+O(n^−4). Higher levels have total O(n^−4). This proves the proposed upper bound 52/(3n³)+O(n^−4).

For the lower bound, any optimal quadratic predictor can be written a+bP+c(P²−EP²). Its disjoint-wedge Walsh coefficients force c→1/2: otherwise a positive fraction of their order-n^−2 energy remains, contradicting the displayed upper bound. On the connected five-vertex motifs the residual leading coefficients therefore remain (in modulus) 2,4,12 times n^−4, giving at least (16+o(1))n^−3; degree six is completely unalterable and contributes another (4/3)n^−3. Orthogonality proves the sharp constant.

This is for **uniform labeled** tournaments. It is not the first radial Krawtchouk mode of a fixed-spine chart (which has [asymptotically vanishing correlation](https://github.com/eliottcassidy2000/each-problem/commit/5e4c53f2da9259e3cb77fc504db84c97fcf80846)). Nor does a high quadratic predictive R² imply low metric dimension; [same-Hamilton/score packing](https://github.com/eliottcassidy2000/each-problem/commit/504997485b94f09879fdfa045d92b4d50251280d) shows the opposite. The residual consists of actual named supports omitted by the two scalar degrees.

Three archive lenses: [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). The [peer's named two-theta comparison](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58) gives a separate spectral obstruction at fixed regular scores. No asymptotic law conditioned on regularity, or Chan–Pak proof, follows.
