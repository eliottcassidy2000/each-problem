# Bilateral Lagrange packets (transfer 191)
Source: math pinned 7aa86d85a019c1b5744e217af7c38e608234b470, chronological index 4836, death-star July 22 S114, historical log line 410. Extends the archived top Lagrange companion, not a new GMC2 claim.

Let P(z)=prod_i(z-a_i) monic degree d with distinct nonzero roots over a field. Define L_k=sum_i a_i^k/P'(a_i), for all integer k. Partial fractions of 1/P supply two formal expansions, one at infinity and one at zero. At infinity:
L_k=0 for 0<=k<d-1, and L_(d-1+j)=h_j(a_1,...,a_d) for j>=0, where h_j is the complete homogeneous symmetric polynomial. Indeed 1/P(z)=z^-d prod(1-a_i/z)^-1=sum_i 1/(P'(a_i)(z-a_i)).
At zero, use 1/(z-a_i)=-sum_{j>=0}z^j/a_i^(j+1). This gives
L_(-1-j)=-P(0)^-1 h_j(a_1^-1,...,a_d^-1).
Both identities are characteristic-free and derived in the indicated formal expansions, not by a change of analytic convergence region. They show there are two separately normalized clocks; omitting the inverse factor P(0) loses the endpoint mass.

For a packet whose roots are a scaled complete dth-root orbit, h_j vanishes unless d divides j, then equals the scale power. This follows from prod(1-a_i u)=1-c u^d. Conversely if h_1,...,h_(d-1)=0, inversion of their generating series implies all intermediate coefficients of P vanish, so P=z^d-c. In characteristic dividing d such P cannot have distinct roots; thus the exact zero packet cannot exist there. These d-1 consecutive tests characterize the cyclic packet rather than just checking its top normalization.

The explicit negative-index read distinguishes the two endpoint orientations, as in the marked cycle histogram; no assumption that the full Galois action is cyclic.