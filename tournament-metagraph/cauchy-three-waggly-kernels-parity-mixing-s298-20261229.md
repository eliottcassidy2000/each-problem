# S298: the three reversible kernels have an exact spectral compiler, including parity obstruction

Source [S298](https://github.com/eliottcassidy2000/math/commit/10bff8c8dc67def0802c1c2ced56b3bee38bc494). The archive compares distance-one, distance-two, and antipodal graphs and suggests distance-two mixes faster. We distinguish the physical cube, the resampled class compression, and the true stationary observed process.

Let K_r choose uniformly an r-subset of m chord sites and flip it; r=1,2,m correspond to wiggly, waggly-two, and blue/black. Let C be conditional expectation onto class functions and P_r=CK_r C the stationary one-step class kernel. Each is self-adjoint in the fiber-weighted measure. On the physical cube the Walsh character indexed by a j-subset has K_r eigenvalue
λ_r(j) = Σ_{l} (−1)^l binom(j,l)binom(m−j,r−l)/binom(m,r).
In particular λ_1=1−2j/m, λ_2=[(m−2j)^2−m]/[m(m−1)], λ_m=(−1)^j.

The exact compressed quadratic identity is
P_2=[m(P_1²+D)−I]/(m−1),
D=CK_1(I−C)K_1 C≥0.
This follows by counting repeated versus distinct bit flips; D is the two-step memory defect from [S295](https://github.com/eliottcassidy2000/each-problem/commit/8f1ea1f3d1bffe41f0494b8ec1c3886e7bbfc85b). The archived kernels share π but P_2 is not usually a polynomial of P_1 alone: the missing memory is positive semidefinite.

## Exact parity defect and irreducibility of the resampled two-flip chain

Physical K_2 never changes Hamming parity, hence is disconnected. Its two components (even and odd) are internally connected because two-bit generators span all even changes. On class functions, let η=||Cχ_full||² with χ_full(x)=(−1)^|x|. For any centered class function f, the only physical K_2 eigenvalue-1 modes are constant and full parity; all other eigenvalues are ≤1−4/m. Consequently
gap(P_2) ≥ (4/m)(1−η).
Here η=Σ_A π(A)[E(χ_full|A)]² literally measures retained Hamming parity. This is the algebraic gap; periodicity is a separate question.

The resampled quotient graph for P_2 is connected iff at least one class has both parity types: the two physical parity components are individually connected, and a mixed class identifies them. For every n≥4 such a mixed class exists: the four-site strong class has masks 2,3,5,6,7, including both parities. Append n−4 ordered transitive singleton vertices, so the Hamilton spine extends uniquely on that side and the same chart bits differ without changing the enlarged iso class. This works for ordinary and converse-merged classes. The two-bit pair 3 and 5 in the strong class is a self-loop, which persists after padding, so the resampled P_2 is aperiodic for every n≥4. Physical K_2 remains disconnected, and its observations from a start of odd parity cannot visit the unique all-zero transitive class. Thus resampled irreducibility does not give physical mixing.

At n=4 merged, η=(1+2+5/25)/8=2/5, since the three fibers have parity expectations 1,−1,1/5. This yields explicit gap(P_2)≥4/5 at that order; no uniform-in-n lower bound for 1−η is claimed.

## Designing an optimally fast physical lazy mixture at first order

For α,β,γ≥0 summing to 1, take K=αK_1+βK_2+γK_m. The algebraic gap is the minimum over j=1,...,m of
g_j=(2αj/m)+[4βj(m−j)/(m(m−1))]+γ(1−(−1)^j).
Choose α=4/m, β=1−6/m, γ=2/m for m≥6. Within either parity class g_j is concave in j, so it suffices to check j=1,2 and the largest odd/even indices. At j=1 the value is 8/m+O(m^−2); at j=2 it is 8/m+O(m^−2). At j=m it is at least 8/m, and at j=m−1 it is at least 12/m+O(m^−2); hence the physical gap is 8/m+O(m^−2). Conversely every mixture has gap bounded above by g_2, which is at most max(4/m,8(m−2)/(m(m−1)))=8/m+O(m^−2). This is first-order optimal among those three physical kernels. Lazification halves the algebraic gap and yields absolute spectral contraction; compression to class functions cannot decrease this algebraic gap (Ritz principle). The physical mixture improves the single-flip 2/m gap by factor four asymptotically. We do not infer sharp class-compressed gap, nor an exact OU equation for Hamilton counts.

Three archive lenses: [signed flip mode accounting](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90), [pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [marked memory from finite Fredholm logs](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). Peer [C3 fixed orbit classifier](https://github.com/eliottcassidy2000/each-problem/commit/388759da3b7f337ca27c0cd05c5258f5b9ee0649) distinguishes uniform classes and weighted orbit contributions; η is another physically tilted measure. No full regular-class mixing asymptotic or Chan–Pak proof.
