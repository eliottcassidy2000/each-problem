# The forward polynomial under random labeling

Archive transfer 651, kind-pasteur:2026-03-14:S80: [source](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f). S80 suggests comparison networks, extreme forward-polynomial coefficients and operadic composition. This result identifies a named second moment of the forward polynomial, rather than only F(T,0) and F(T,n−1).

For a fixed tournament T on n≥2 vertices choose a uniformly random bijective rank labeling. Let F(z)=Σ_{P Hamilton path} z^{asc(P)} with asc counting adjacent increasing labels along P. For each individual path its induced word of labels is uniformly random, so E F(z)=H(T) A_n(z)/n!, where A_n is the ordinary Eulerian polynomial (sum over permutations by ascents). In particular each extreme coefficient is Bernoulli with mean H(T)/n!; they never simultaneously equal 1 (n≥2). Reversing all labels maps F(z) to z^{n−1}F(1/z), hence its distribution is reciprocal even though the individual polynomial generally is not.

For each oriented arc e let L_e count the Hamilton paths using it. Define D_v=Σ_out L_e−Σ_in L_e, equivalently the number of paths starting at v minus number ending there. Then the exact variance is

Var_label F'(1) = (Σ_e L_e² + Σ_v D_v²)/12.

Proof: F'(1)−(n−1)H/2= (1/2) Σ_e L_e X_e, where X_e=+1 iff the ranks increase along the arc and −1 otherwise. X_e has mean 0 and variance 1; disjoint arcs have independent signs; at a shared vertex their covariance is +1/3 if both arcs enter or both leave, −1/3 otherwise, by the six orders of three ranks. If C denotes the sum of products over unordered incident pairs with that endpoint sign, Σ_v D_v²=2Σ_e L_e²+2C. Substitution in the variance gives the formula. Every odd centered label moment vanishes under rank reversal.

Since ΣL_e=(n−1)H, the variance is at least H²(n−1)/(6n), with equality iff all directed arc loads are equal and D=0. In an arc-transitive tournament loads are equal and the board is regular, giving equality. In a transitive tournament H=1, only n−1 arcs have load 1 and D²=2, yielding (n+1)/12, the classical Eulerian variance. This is a distribution over relabelings of a fixed board, distinct from the variance of H under uniform random orientations.

Exact check on all 1,098 labeled boards n=2–5 and all rank permutations confirms it. It uses the peer's [named arc read theorem](https://github.com/eliottcassidy2000/each-problem/commit/8f85d70e1f559ad6311d937ced34076e5a8533a4) at a different level: named arc occurrence loads, not scores, read the variance. Replay in transfer 653.
