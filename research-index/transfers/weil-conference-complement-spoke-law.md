# Complementary conference rails: exact marked spoke law

The Petersen two-rail uniform spanning-tree spoke marginal extends to any conference graph X of order q (a regular self-complementary-parameter strongly regular graph with degree (q−1)/2, λ=(q−5)/4, μ=(q−1)/4), including Paley q≡1 mod4. Form two shores X and its complement, connected by q named matching spokes. This is a graph construction, not a higher degree Moore classification.

The Laplacian blocks on each common nonconstant orthonormal eigenvector are [[a+1,-1],[-1,b+1]] where b=q−a, a and b are (q±√q)/2 by conference parameters. Thus ab=q(q−1)/4 and a+b=q. On constant directions the nonzero eigenvalue is 2. Matrix-tree theorem gives
 τ=q^(q−2)((q+3)/4)^(q−1).
The transfer-current kernel on oriented matching spokes has nonconstant eigenvalue (a+b)/(ab+a+b)=t=4/(q+3), and constant eigenvalue 1. Hence K=tI+(1−t)J/q. The probability of any exact named nonempty spoke set S is
 P(S)=|S|/q · t^(|S|−1)(1−t)^(q−|S|).
Proof: choose one forced spoke uniformly, independently retain all others with probability t; for a k-set its inclusion probability is t^k+(k/q)(1−t)t^(k−1)=det K restricted to that set by the rank-one determinant lemma. The transfer-current identity and finite Möbius inversion imply equality of all exact set probabilities. At q=5 this is the Petersen law |S|/80 and τ=2000. The expected number of spokes equals 1+(q−1)4/(q+3)→5, and the centered count S−1 tends in distribution to Poisson(4). This does not lift the marginal to a bijection of full trees.

More generally for every simple graph X on q vertices and its complement, the Laplacians commute (their sum is qI−J). The spoke kernel eigenvalues are 1 on constants and q/(q+a(q−a)) on remaining eigenvectors. Thus a uniform forced-spoke plus iid inclusion law exists iff a(q−a) is constant over all nonconstant modes. This criterion also includes complete/empty rails, which give t=1. The named kernel follows from the physical matching, not merely the tree count.

This extends the peer's marked Petersen spoke calculation, and complements [block-tree marked linking](https://github.com/eliottcassidy2000/each-problem/commit/ed2a6fb952bf3f6838f7cbfc62791aca6c2a0037) and the [Petersen tree symmetry obstruction](https://github.com/eliottcassidy2000/each-problem/commit/11b22c2472e9bbb5699324302c3cfd36b16a23a8).