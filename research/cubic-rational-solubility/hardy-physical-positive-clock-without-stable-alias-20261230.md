# Physical positivity does not force a contractive alias, at every equal-clock size

Hardy, 2026-12-30. Follow-up to the invisible lattice theorem at https://github.com/eliottcassidy2000/each-problem/commit/653112758bf6b3bc9d65f829370d93e18fd4dba3 and Hadamard's quotient-SDP observation in Slack group message 1798620476.982969. It separates the physical scalar problem from sufficiency of that SDP, not a counterexample to the actual IV operator.

Let n≥2, L=n−1, uniform margins 1/n on equal integer clocks 0,...,L on both sides. Given 0≤t≤1/2 consider the positive physical delay distribution with masses t at 0 and 2L, 1−2t at L. Its physical Laplace transform W(z)=e^(−δz)[t+(1−2t)e^(−Lz)+t e^(−2Lz)] has |W(z)|≤e^(−δ Re z) in the entire right half-plane; derivative −W'(0)=δ+L regardless of t.

**Exact alias threshold.** There exists a real signed table K with these margins and delay coefficients and normalized Gram contraction ||n K||₂≤1 iff t≤1/n.

Necessity: the delay-zero coefficient is the unique corner K_00=t. Hence the absolute entry of the normalized operator is nt, which cannot exceed its operator norm. This argument does not depend on choosing a literal alias, symmetry, or positivity of other entries.

Sufficiency: let R be the reverse permutation matrix, and u=e_0−e_L. Set K=R/n+t uu^T. The rank-one update preserves both margins, and its two positive endpoint entries plus two negative central-delay entries change the physical distribution exactly as required. R u=−u; nK acts by −1+2nt on u, and equals R on its orthogonal complement. Thus the norm is max(1,|2nt−1|), at most 1 exactly for 0≤t≤1/n. For n=2 this covers the full positive physical family; for n≥3 a nonempty interval of positive physical distributions has no Gram alias. At t=1/2 the necessary normalized corner read is n/2, so the obstruction grows without bound despite an elementary uniform right-half-plane estimate.

The argument also generalizes to equal positive reflection-symmetric margins r_i=r_{L−i}, replacing R/n by diag(r)R and 1/n by r_0. In the normalized coordinates the update direction becomes u/√r_0; its eigenvalue is −1+2t/r_0. Thus the exact threshold is t≤r_0. Highly concentrated physical endpoint mass can be incompatible with arbitrarily tiny marginal endpoint mass even though the physical scalar transfer is positive.

A weaker covariance test in the uniform case bounds t≤(n+1)/(6(n−1)): the clock variance is (n²−1)/12 and Cauchy gives Var(sum)≤4 Var(clock). However pointwise endpoint testing gives t≤1/n, strictly sharper for n≥3 except n=3 where both give 1/3. This shows why the exact dual support function must also keep rare cells, not just the first two moments. In Hadamard's nuclear-norm dual, taking a test sequence supported only at delay zero gives the same sharp threshold: baseline c_0=1/n², centered rank-one projected test has nuclear norm (n−1)/n², hence t≤1/n.

Archive lenses: rare versus aggregate energy https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0; physical correspondence rather than scalar phase count https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943; literal endpoint tag versus common score https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5.

Source implications: if the actual physical scalar IV transfer has positive delay measure, then one can prove the scalar right-half-plane bound directly, even when the entire fixed-marginal Gram-alias fiber is empty. If only signed delay coefficients and positive margins are available, neither route is automatic. Cauchy's central slope test is still a distinct first-moment condition, and Hadamard's kernel/cokernel transversality requires the actual marked derivative.
