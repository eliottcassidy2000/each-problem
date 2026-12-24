# S314 transfer — exact conditional triangle deficit from metagraph flux

Source [LINE_FLUX](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/LINE_FLUX.md). This is the literal merged complement-line sign cube, not the simple support or single-flip graph. Its closed triangle count C=f(z)=n(n²−1)/24−||z||²/8 and flux Delta=C−O=1+(z_1−z_n)/2; open count O=C−Delta. S314 gave Cov(C,Delta)=0. This does NOT make the two observables independent.

Put d=n−3, n>=4. Conditional expectation in either all-line or blue-line ensemble is
E[C | Delta] = n(n²−1)/24 − B/8 − J*(S²−L)/(4 L(L−1)),
with parameters
- all lines: L=2d, S=2(Delta−1), B=nd, J=(d−1)²;
- blue lines: L=d, S=Delta−1, B=nd if n even and (n−1)d if n odd, J=d(d−1)−2 floor((d−1)/2).
If L=1 use zero for the final term. At n=3 the single line has deterministic flux/levels. Open conditional expectation subtracts Delta from the formula.

Proof: S314 expresses z as a sum of independent fair signs times incidence vectors v (single edges for all, mirror-orbit sums for blue). L endpoint-incident signs enter the flux with identical coefficients, and the remaining signs stay independent centered even after conditioning. The conditional product expectation of two distinct endpoint signs is (S²−L)/(L(L−1)), by expanding their squared sum and exchangeability. Thus E||z||²=B+2J*(S²−L)/(L(L−1)), where B=sum ||v||² and J=sum_{i<j endpoint} v_i·v_j.

For the unrestricted cube every free edge has norm squared 2, so B=nd. There are d edges leaving vertex1, d entering vertex n. Within each bunch inner products are +1; only their d−1 common intermediate vertices give cross inner product −1. Hence J=2 binomial(d,2)−(d−1)=(d−1)². In the blue cube a mirror orbit meeting both ends has two endpoint edges. Two different such orbits share the two endpoints, contributing +2, and when their interior endpoints are mirrored they also contribute −2. There are floor((n−4)/2)=floor((d−1)/2) such pairs. Thus the stated J. For B, start with nd; a two-edge mirror orbit can share a vertex only at the fixed central vertex for odd n, when its inner product is −1. There are d/2 of these, giving correction −d. No correction at even n.

Therefore Cov(C,(Delta−1)²) is strictly negative for n>=5 in both ensembles: conditional C is an affine strictly decreasing function of the nonconstant squared flux. The exact black-line conditional expectation follows by subtracting the blue conditional numerator/count from the all-line numerator/count using S314's two binomial inventories, wherever the remaining count is nonzero. It is not this same parabola in general. The source's first-order covariance vanishes because the parabola is even about Delta=1.

Finite control: enumerate all oriented sign assignments on D=K_n minus Hamilton cycle for n=4..8, both ordinary and reflection-fixed sign cubes. Group by S, sum integer squared divergence, compare after clearing L(L−1). All 1,067,854 boards agree. For n=8 the two ensembles have B=40,J=16, but L=10 versus5; the conditional curvature retains the mirror identification.

Roots: S314 line flux, cyclic carrier seam telescoping, alignment determinant guard; peer S311 one-child covariance law (https://github.com/eliottcassidy2000/each-problem/commit/c85385b55251f7f232e2115e54f484777fa13d85) likewise separates uncorrelated linear coordinates from a higher-order hidden dependency. This exact conditional distribution is a score-level restriction, not a full adjacency reconstruction, norm-defect theorem, or Chan–Pak proof.
