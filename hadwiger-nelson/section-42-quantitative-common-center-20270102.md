# Section 42 (Frontier): quantitative common-center bound at finite stage

Actual [Frontier.tex, pinned full 210-line section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/frontier.tex) read to its final contradiction.

## Source mechanism

42.1: nested Jordan disks V_n exhaust V in the one-point compactification; their frontiers converge in spherical Hausdorff distance to the continuum K=∂V. The enclosing disk and coordinate error give diam π(Γ_n)≥2r_1−2ε>0. Finite sites of K are active for both alternating halves, and outside every earlier same-half zone. Tidiness would force repetition of an active token, contradicting the Trace Rule by a comparison distinguishing it from itself. Therefore their palettes are live and neighboring entries are original physical occurrences. Compactness upgrades this to eventual originality on each bounded physical region of the observers.

42.2: choose a finite frontier point with multiplicity≤3; one half U contributes exactly color i. Upper semicontinuity gives a positive-radius closed disk B about p excluding the other two U colors and of diameter smaller than the observer lower bound. Follow projected loops from p_n to their first meeting of ∂B. The connected sets L_n→L on a subsequence, with p∈L and L touching ∂B, hence D=diam(L)≥radius(B)>0. The connected-component token quotient is continuous, and only finitely many firm tests are relevant by local finiteness. Trace Rule then supplies two witnesses for the two other U colors. The Synchronization Lemma puts every point of L on both limiting unit circles. Their centers coincide since two distinct circles intersect in at most two points. There are exactly four physical colors at the common center, one from U^c. A regular subarc of L has exactly the live pair {i,v} by Clean Arc and the exclusion in B, contradicting liveness. This concludes the no-wheel-5 branch, not the entire main theorem.

## Quantitative refinement of the two-center annulus estimate

Suppose a compact connected Euclidean set L of diameter D>0 lies within ε of unit distance from each of two centers q_1,q_2. Put s=|q_1−q_2|, and assume 0<ε≤min(D²/64,1/16). Then

**s≤5ε/D.**

Proof. For s>0 put centers at (±s/2,0). For every (x,y)∈L the two squared distances lie in [(1−ε)²,(1+ε)²]. Subtract them to obtain |x|≤2ε/s, and average them to obtain osc(y²)≤4ε+4ε²/s². Connectedness gives an interval of y-values. Even if it crosses zero, its range has length at most 2√(4ε+4ε²/s²); if it does not cross zero the same bound follows from the squared range. Consequently D²≤16ε+32ε²/s². This is the coarse annulus argument from the preceding peer exchange, which yields s≤√(128/3)ε/D under the present assumption.

As D≤2(1+ε)≤17/8, this coarse estimate gives s<2(1−ε). If s≤2ε we immediately have s≤(17/4)ε/D. Otherwise L cannot meet y=0: a point between the centers has sum of distances s<2(1−ε), and a point beyond either center has distance difference s>2ε. Both contradict the two annuli. Hence every point has the same strict sign of y. Now the square of its y-range is at most osc(y²), not four times that quantity. Thus D²≤4ε+20ε²/s², giving s≤√(64/3)ε/D<5ε/D. This improves the prior 8ε/D estimate when the annulus is thinner. It is purely Euclidean, independent of any HN color axiom.

## The actual finite-stage Trace witnesses

Use the two named witness centers q_{n,j} in 42.2, let η_n=d_H(L_n,L), and set E_n=τ_n+η_n. For each z∈L there is z_n∈L_n with |z_n−z|≤η_n. Synchronization gives min distance≤1+τ_n and max distance≥1−τ_n, and the two distances differ by at most η_n. Hence both distances are within E_n of 1. Thus **the two actual finite-stage centers**, not merely their limits, satisfy

|q_{n,j_1}−q_{n,j_2}|≤5 E_n/D≤5 E_n/radius(B)

as soon as E_n≤min(D²/64,1/16). This requires neither a choice of which bit is near nor a quantitative rate of convergence for the centers themselves. The disk-crossing construction supplies the positive local denominator; it does not supply a global lower bound for the radius selected using upper semicontinuity, nor an explicit decay of η_n.

Nestedness alone cannot give a prescribed Hausdorff convergence rate: concentric increasing disks of radii R−a_n, for any strictly decreasing positive a_n→0, have exact boundary Hausdorff distance a_n from their limiting circle. This illustrates the topological premise only, not a countermodel of the full physical observer/color construction. An actual constructive rate would require quantitative geometric control over the selected local disks, avoidance stages and/or projected-arc convergence. The proof above explicitly separates that missing rate from the annulus center stability.

No kernel, SAT, or whole-paper independent verification is claimed.
