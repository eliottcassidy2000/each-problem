# S207: diagonal tribonacci metagraph receiver, sharp nine linear marks

**Proved exact linear transfer and finite classification.** Source [universal metagraph transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_universal_metagraph_transfer_20261106/PROOF.md), [H=3 incidence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_degree_three_metagraph_20261106/README.md), [six-vertex fibre amplification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_metagraph_fibre_amplification_20261106/README.md). Actual path-complement neighbours throughout.

For fixed core T and path P write g(a,b)=H(K_P(Tr_a->T->Tr_b)), with the obvious extended path. The source gives the two independent tribonacci recurrences and a nine-corner signature.

## 1. The exact diagonal law

Let lambda_i be the three roots of x³−x²−x−1. Every such bivariate recurrence has g(a,b)=sum_(ij) c_(ij) lambda_i^a lambda_j^b over its splitting field: this follows by solving the invertible three-by-three Vandermonde in each axis. Symmetric padding z_t=g(t,t) therefore has characteristic factors

    P(x)=x³−3x²−x−1       (squared roots lambda_i²)
    Q(x)=x³+x²+x−1        (pair products lambda_i lambda_j, i!=j).

Vieta gives the two polynomials because the original sum, pair sum and product are 1,−1,1. Both cubics are irreducible over Q (test ±1), distinct, and have simple roots. Thus every diagonal satisfies

    z_(t+6)=2 z_(t+5)+3 z_(t+4)+6 z_(t+3)−z_(t+2)−z_t.

The P factor is mandatory for any physical core: the positive corner vector's two Perron projections give a strictly positive lambda_max² coefficient. Hence the minimal rational order is exactly 3 or 6, never 4 or 5. It is 3 iff c_ij+c_ji=0 for all i!=j, equivalently the symmetric part [g(a,b)+g(b,a)]/2 depends only on a+b. This follows from linear independence of the distinct product roots; diagonal cubic recurrence then follows from the squared roots. The order-three condition is checked by the first six z data (three cubic residuals), because the degree-six recurrence propagates every subsequent term. For the transitive source the padded target is R_(m+a+b), giving the order-three case.

Direct exact vertex-subset path DP on every pointed Hamilton-path core (all consecutive arcs forward, every nonconsecutive arc free) through order 6 gives 1,100 cores: only the six transitive source boards have diagonal order 3, every other has order 6. This finite observation motivates the all-order rigidity question; it is not claimed proved.

## 2. A sharp linear receiver using only two parallel rays

Six diagonal counts g(i,i), i=0..5, recover the whole symmetric part. Three near-diagonal counts g(i+1,i), i=0..2, recover the antisymmetric part: subtract its already determined symmetric contribution. The remaining coefficients are c_ij(lambda_i−lambda_j) multiplied by (lambda_i lambda_j)^i, i<j. The three product roots are distinct, so their three-by-three Vandermonde is invertible. Thus just two visible padding rays encode the same full nine-parameter array, including arbitrary unequal padding later. This is a *linear* receiver for ordinary counts; degree labels still require the source's separate endpoint stabilizer.

Over the integers the nine marks in this order have exact change-of-basis matrix (columns g00,g01,g02,g10,g11,g12,g20,g21,g22):

    1 0 0 0 0 0 0 0 0
    0 0 0 0 1 0 0 0 0
    0 0 0 0 0 0 0 0 1
    1 1 1 1 1 1 1 1 1
    1 2 2 2 4 4 2 4 4
    4 6 8 6 9 12 8 12 16
    0 0 0 1 0 0 0 0 0
    0 0 0 0 0 0 0 1 0
    0 0 1 0 0 1 0 0 1

Bareiss determinant −4; reduced rank 7 mod2. Smith factors are seven ones, two twos. Exactly the two independent parity constraints g(4,4)=g(0,0) mod2 and g(5,5)=g(1,1) mod2 characterize its integer image (index four, already necessary by the matrix). In particular all actual odd Hamilton counts satisfy these integrality conditions, but integer signature does not certify physical attainability.

## 3. Nine independent actual cores

Can any smaller universal linear signature reconstruct every physical array? No. Enumerate the following actual core U words: m and x encode forward nonconsecutive arcs of U (positional order i increasing, then j>i+1 increasing; least significant bit first); all consecutive arcs forward. Source T reverses all nonconsecutive arcs. Their nine corner rows are:

    m=1,x=0: 1 1 3 1 3 5 3 5 9
    m=2,x=0: 1 3 5 3 5 9 5 9 17
    m=3,x=0: 3 5 9 5 9 17 9 17 31
    m=3,x=1: 1 5 9 5 13 23 9 23 41
    m=4,x=1: 5 9 15 13 23 41 23 41 73
    m=4,x=2: 5 13 23 13 29 49 23 49 85
    m=4,x=3: 3 9 15 15 31 53 27 55 95
    m=4,x=4: 5 13 23 9 23 41 15 41 73
    m=5,x=1: 9 15 29 23 41 77 41 73 137

Their exact determinant is 4096 = 2^12. Thus the linear span of actual arrays is the entire nine-dimensional space; a universal linear decoder from fewer than nine linear marks cannot recover all of them. This is not an information-theoretic lower bound for a nonlinear catalog decoder on actual finite cores.

Controls: use each listed orientation, prepend R_a and append R_b with all cross arcs from right to left except consecutive boundary path arcs, perform ordinary subset Hamilton-path DP for nine corners. Propagate the two-axis recurrence, test z_3,z_4,z_5 against the cubic and the subsequent sixth-order recurrence. 1,100 actual core patterns through order six, no unphysical cells. Two exact determinant calculations above. The support 4096 is a determinant, not a count of tilings.

## Crosswalk

The old H=3 two-axis numerator, universal endpoint stabilizer pinning and six-vertex exponential amplification separate count, marked core and automorphism. This two-ray receiver is analogous to [Riemann S193's two marked phase moment orders](https://github.com/eliottcassidy2000/each-problem/commit/2a7fe7f2502dea73265fff0632d05b481f86b67b), and its index-four parity is a new concrete link to the binary square matrix/two-staircase theme. The first six diagonal marks retrieve symmetric information only; the three offset marks are necessary to see the antisymmetric part. Count-only target isomorphism, all-order diagonal rigidity and Chan–Pak remain open.
