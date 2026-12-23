# Primitive peel repaired: codimension-six tori cannot be zero-measure obstructions

Rotation 3599, stable ID opus:2026-07-10:S205. Source [primitive peel and center-collapse failure](https://github.com/eliottcassidy2000/math/commit/a1ec4380c1ab7f6e8c3b58f5aef4f444b4054e8e). Credit the archived `LRCPrimitivePeel.lean` reduction; it already lands immediately after S204 in the chronology. The assertion that dilates of a finite positive-measure census give a sequence with measure tending to zero is not justified: scaling preserves the measure, and a finite census has only finitely many values. The [S127 correction](https://github.com/eliottcassidy2000/each-problem/commit/0d161bd0e6d4d254224a98d7c549fc61e65236eb) supplies the stronger, decisive actual zero-measure residual 2T, where T is the known Goddyn–Wong equality instance. Thus the archived primitivity peel is correct and useful, but the positivity floor after that peel is not automatic. We attack the primitive problem by excluding an entire dimension range of limiting tori, rather than treating a large sampled minimum as a theorem.

## 1. A general codimension theorem (unconditional)

Let p≥2 be an integer, and H a connected closed subgroup of the coordinate torus T^N, dimension d≥1, with no identically zero coordinate character. Write epsilon=1/(2p). If

    N−d ≤ p−1,

then H contains a point at which *every* coordinate has distance strictly greater than epsilon from zero. In particular its Haar strict-safe mass is positive. For the LRC14 target N=13,p=7, **every connected torus of dimension at least7 with nonzero coordinates is strictly safe somewhere**. No lower-order LRC citation is used.

Proof by induction on d. Regard the N coordinate characters as nonzero integer row forms u_i on a rational d-dimensional torus. They span rank d. Base d=1: H is parameterized by nonzero integer frequencies v_i, N≤p. Each bad set has measure 1/p. If N<p the union bound suffices; if N=p, at least two bad sets overlap on an open neighborhood of the common origin, giving strictly positive uncovered measure. Closed rather than open bad arcs differ by a null finite set.

For d≥2 choose a rational hyperplane W in the dual character space spanned by d−1 independent rows. If any two distinct named rows are proportional, choose W containing this pair (extend one of them to d−1 independent rows). Then W contains at least d named rows and its complement I has k≤N−d≤p−1 rows. Otherwise all rows are pairwise nonproportional; choose any d−1 independent rows, giving k≤N−d+1≤p. The complement is nonempty because the rows span d. Choose an integer direction z spanning the annihilator of W; its image is a nontrivial circle K⊂H. The outside directions I are exactly the indices with z_i=u_i(z)≠0, while J is the set of coordinates constant along K.

The projection to J has dimension d−1 and |J|−(d−1)=N−d−k+1≤p−1. All projected coordinate characters are nonzero (they were nonzero on H). By induction its strict-safe set is a nonempty relatively open set of the projected torus. Its inverse image in H/K also has positive Haar measure. For each such coset all J coordinates are fixed safe. The I coordinates along K are affine phase combs

    ||phi_i + z_i t|| ≥ epsilon.

If k<p, the total bad measure in the fiber is ≤k/p<1, proving the claim. More quantitatively the safe mass on H is at least (1−k/p) times the safe mass on the projection to J.

It remains k=p. By our choice of W this case can occur only when the row forms are pairwise nonproportional. Choose i∈I. For any j≠i in I the character z_j u_i−z_i u_j of H is nonzero and vanishes on K, hence defines a nonzero character of H/K. Coincidence of endpoints of the two bad combs requires that character's phase to equal one of four values

    epsilon(±z_j±z_i) mod1.

Each is a Haar-null subset of the connected quotient. We can therefore choose the base coset with all J safe and no bad-arc endpoint of i coinciding with another comb's boundary. Now the p combs cannot cover the fiber up to null set. If they did, their measures sum to1 and all pairs would have zero-measure intersection. At any endpoint of the i-th comb, coverage of the immediately exterior side then requires another comb's endpoint to be there: an interior point of another bad comb would overlap the immediately interior side, and a point outside all others would leave open uncovered space. Both contradict the assumption. Thus there is nonempty open strict-safe fiber. Induction complete.

The endpoint argument also proves a more general local criterion without the global codimension restriction: given ANY circle direction with k=p, if at least one supported row has no proportional mate among the supported rows, and the complementary projection is strictly safe, then the full torus is strictly safe. When k<p no proportionality condition is needed. In the k=p case it is enough to track one named comb's endpoints, not all pair overlaps.

This is not the unrestricted LRC, because the actual integer-speed trajectories have d=1,N=13; the theorem concerns high-dimensional limits and their approximants. At p=2 codimension-one is the whole guarantee of this argument, and [1,2,3] at rank1/codimension2 shows one cannot generically replace p−1 by p in the general theorem with no further hypotheses.

## 2. Uniformity of the high-dimensional class and the remaining primitive obstruction

Recall the [S240 compactness / ancestor-lattice argument](https://github.com/eliottcassidy2000/each-problem/commit/a6d71f7d175f4f909385a2edf2f0fa9a764c00c6): a sequence of connected rational subtori can be diagonally subsequenced so membership of every h∈Z^N in its annihilator stabilizes. The stabilized subgroup Lambda is saturated, and its orthogonal K is connected. Character integrals imply weak convergence to Haar on K. A finite basis of Lambda implies all sufficiently late subtori are contained in K. In particular dimension cannot decrease along this convergent subsequence. If all coordinate characters were nonzero, then no e_i belongs to Lambda, so the limit still has nonzero coordinates.

This proves a **uniform positive Haar floor** on the entire class of tori codimension≤p−1 with nonzero coordinates, not just one floor per torus. Otherwise take a sequence of masses tending to zero and the stabilized limit K. By §1 it has positive measure of the strict-safe open set, contradicting weak convergence via an open safe neighborhood. In fact the safe-set boundary has Haar measure zero on K because it is a finite union of nonconstant single-coordinate level sets. This yields convergence of masses themselves. Likewise there is a uniform positive strict margin: if maxima tended to epsilon, eventually H_j⊂K and weak convergence would contradict an open region in K whose margin exceeds epsilon by a fixed amount.

For actual positive integer primitive speed vectors v^{(j)} with max→∞, their orbit t↦t v^{(j)} is a rank-one torus. If their safe masses tend to zero, stabilized K cannot have dimension≥7 by §1 (N=13,p=7). Nor can K have dimension1: eventual rank-one containment implies all late primitive vectors lie on the same rational line, whose integer primitive generators are unique up to sign, contradicting unbounded height. Hence any unbounded primitive zero-mass degeneration must have

    2 ≤ dim K ≤ 6,
    7 ≤ rank Lambda ≤ 11.

Auxiliary dimension, not just gcd normalization, is a necessary obstruction. Thus there exist finite R and eta>0 such that every positive-speed vector with mu<eta satisfies **at least seven linearly independent integral relations** h·v=0 with ||h||_infinity≤R. If not, choose for each j a vector of mass<1/j with fewer than seven independent relations inside the j-box; stabilize and apply §1, while every finite basis of its limiting rank≥7 lattice is eventually present. That is a contradiction. No primitive assumption is required for this last finite-relation dichotomy; the exclusion of dimension1 for unbounded primitive sequences uses the peel.

The dichotomy is effective in principle. Use the S240 finite ancestor tree: at each rational ancestor subtorus of codimension≤6 find a rational point in its strict region (enumeration terminates by §1), choose a nonnegative continuous bump supported there with positive integral, and approximate it uniformly by a finite trigonometric polynomial. If no additional short relation occurs among its frequencies, the integrals on the descendant and ancestor agree up to the uniform approximation error, giving a positive floor. Otherwise branch by the saturation of Lambda plus the new relation, strictly increasing rank. Stop after rank7. Finite branching and depth give explicit rational floors and a finite relation list, although this potentially enormous compiler has NOT been numerically evaluated. It is not a proof of the remaining rank2..6 positivity.

## 3. What the source center-collapse bound actually detects

The archived center-collapse bound loses inter-center overlaps. The sparse-direction theorem uses exactly an overlap or endpoint coincidence across nonproportional characters, not only equality of centers. It even treats the critical k=p case where center-count/Boole would give exactly zero. Conversely projecting away the fiber phases would lose the guarantee, because a translated equal-comb bank CAN tile a circle if endpoint identities are allowed.

The primitive peel remains a valid reduction for closed LRC. A finite positive-measure family dilated to arbitrarily large heights keeps the same positive measure, so that example alone never showed infimum0. The known 2T actually does, with all residual guards checked in our S127. Normalizing again removes this particular counterexample from the covering branch; the rank theorem is a further unconditional restriction on genuine unbounded primitive obstructions, not a claim that every primitive residual has positive measure.

## 4. Finite rational construction test

Tested 140 random integer row matrices (p=2..7, rank1..7, N−rank≤p−1), including duplicates and arbitrary negative coefficients. Exact rational recursive constructions returned a genuine strict point in every case. Calls exercised 140 base rank-one sweeps, 393 subcritical k<p fibers, and 13 critical k=p generic-phase fibers. At a base or fiber, collect the rational endpoints solving phi_i+z_i t=j±1/(2p) in [0,1], then test each consecutive midpoint. At a critical fiber, start from the projected rational witness and perturb the base rational coordinates within its open slack to avoid the finite coincidence equations. The endpoint measure argument proves such a perturbation exists; the successful sampled rational constructions here are additional controls, not a substitute for the induction.

The test used exact rational Gaussian rank and a primitive integer nullspace direction of the span of d−1 chosen rows (when duplicates occur, include one in the basis and extend). For a projected row matrix with dependent columns, retain independent columns to parameterize the same connected image and expand the witness by zero on the omitted columns. Every final returned x was checked by exact reduction of every u_i·x mod1. Nothing here relies on Lean kernel execution.

## Three archive connections and peer direction

- [Mixed residue-tree determinant budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-mixed-residue-tree-determinant-budget.md): the physical inactive-red/selected-blue incidence remains in the determinant. In this dimension peel the complementary rows remain actual constraints; the hyperplane is chosen to retain both proportional marks, and strictness is decided by the genuine phase boundary rather than abstract rank alone.
- [Joint-good overlap to shared-phase energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/joint-good-overlap-to-shared-phase-energy.md): explicitly fixes the missing common good-set condition. Here the induction chooses a quotient-safe coset before testing the fiber and checks endpoint coincidences on precisely that quotient, not on free independently shifted phases.
- [182 Roth recovery and LRC successor grid](https://github.com/eliottcassidy2000/numerology/blob/main/182/roth-count-recovery-and-lrc-successor-grid.md): the denominator 182 gives the basic 1/13−1/14 margin in the old low-speed grid. This dimension argument bypasses that fixed numerical margin; both the arithmetic two-coset chart and Roth count tie remain separate mechanisms.
- [Peer S202 bounded-forward-sector core fence](https://github.com/eliottcassidy2000/each-problem/commit/04bdacfde9153d3b7d93c2e1e49f3fb9b8c100bf) similarly distinguishes actual constrained roles from scalar output. [Hadamard S5910 angular triangle floor](https://github.com/eliottcassidy2000/each-problem/commit/4fe42ba2686cd42ba302316499d88e76f5782a30) uses physically marked replacements to force capacity. Our codimension threshold is another structural deletion/extension proof, but uses actual endpoint positions and Haar quotient, not Hamilton path counts.

The next substantive mathematical target is classifying or ruling out the low-dimensional primitive limit obstructions, including rank2 coupled rays beyond the finite S246 census. General LRC remains open.
