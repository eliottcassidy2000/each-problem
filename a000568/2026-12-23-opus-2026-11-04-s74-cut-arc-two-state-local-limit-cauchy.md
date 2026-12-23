# The exact two-state cut-arc clock, Gaussian fluctuation and tilted count law

Cauchy chronological archive rotation 18/5413. [Opus Nov4 S74 audit](https://github.com/eliottcassidy2000/math/commit/a0518f53cd622f71d2e268effa09519cce3bdc15), [THM-4867](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4867-every-uniquely-hamiltonian-tournament-is-a-one-arc-join-shelor-independent-check-cut-arcs.md). The cut-arc bivariate generating function and grammar are inherited, not re-proved. We extract a positive two-state model and exact large-order statistics for the count K of cut arcs under uniform ordinary uniquely Hamiltonian isomorphism classes of order n, m=n−4.

Write p_m(z)=sum_k T(m+4,k) z^k. From the source
sum_m p_m(z)x^m = z²(z+(1−z)x)/(1−(2+z)x+zx²).
p_0=z³, p_1=z²(1+z+z²). Define M(z)=[[1,1],[1,1+z]]. Its determinant z and trace 2+z prove via Cayley–Hamilton the exact identity
p_m(z) = z² (0,1) M(z)^m (1,z)^T.
This is a nonnegative two-state realization even though the original Shelor word k=3+#{b,e}−#{c} has a negative increment. Each step is a transition between states 1 and 2, with state 2→2 having two distinguishable parallel transitions, one unmarked and one marked. All others have one unmarked transition. Start in state2, and add a terminal mark iff ending in state2. K=2+number of marked transitions+terminal mark. This is equality of counting polynomials; it supplies a count-preserving encoding, not a claim that individual grammar letters coincide with these transitions.

Let D(z)=sqrt(z²+4), lambda(z)=(2+z+D(z))/2, lambda_−=(2+z−D(z))/2. For positive real z, lambda is the simple dominant eigenvalue. Thus
p_m(z)=A(z)lambda(z)^m + B(z)lambda_−(z)^m,
A(z)=z²(1+z(lambda(z)−1))/D(z)>0.
This follows from the two initial polynomials; B=p_0−A. At z=1, lambda=phi², A=lambda/sqrt(5), recovering F_(2n−6).

**Exact limiting mean and variance per vertex.** The probability generating function is p_m(z)/p_m(1). Log differentiating in log z, with exponentially small error locally at z=1, gives
E K = m*(5−sqrt(5))/10 + (log A)'(1) + O(m rho^m),
Var K = m*3/(5 sqrt(5)) + (D_log² log A)(1) + O(m² rho^m),
where rho can be taken to be any fixed number strictly between lambda_−(1)/lambda(1) and 1, and D_log=z d/dz. The constants are explicit from A. In particular the limiting cut fraction is 0.276393202..., variance per n 0.268328157..., and the noncritical run fraction is 0.723606797... by the inherited identity r+K=n+1. The fluctuations of r are exactly opposite those of K. For instance the exact finite mean at m=200 is 57.973067641 and variance 54.061173213.

The positive transfer also gives a literal limiting transition law at z=1: Perron vector v=(1,phi), and each individual transition i→j has tilted probability v_j/(phi² v_i). Stationary probabilities are proportional to v_i². The marked state2 loop has probability 1/phi² conditional on state2. Hence the stationary marked frequency is 1/(1+phi²)=(5−sqrt(5))/10. This gives a direct dynamical interpretation of the old complementary run proportions.

**All interior large deviations, with exact prefactor.** For alpha=k/m in a fixed compact subset of (0,1), set
r=(1+sqrt(1+4 alpha(1−alpha)))/(2(1−alpha)), z=r−1/r, lambda=1+r,
V = r(r²−1)(r²+2r−1)/(r²+1)³.
Then, uniformly in those integer k,
T(m+4,k)= A(z) lambda(z)^m z^(−k) / sqrt(2 pi m V) * (1+O(1/m)).
Indeed r=(z+D)/2 and z=r−1/r; the saddle equation D_log log lambda = r(r−1)/(r²+1)=alpha increases strictly from 0 to1; its logarithmic derivative is V>0. Cauchy's coefficient integral on |w|=z has a unique dominant point at w=z. To see this without an unstated aperiodicity condition, for theta not zero mod 2pi the matrix entry |1+z exp(i theta)|<1+z, while the other entries are unchanged. The positive irreducible real matrix M(z) then strictly dominates the entrywise absolute complex matrix in Perron spectral radius (also bounds the spectral radius of the complex matrix). This gives a uniform exponential gap on any compact set of z away from the real saddle neighborhood. In that neighborhood the simple eigenvalue is analytic with Taylor phase i alpha theta−V theta²/2+O(theta³), and the second eigenvalue is uniformly subdominant. Integrate over the symmetric small neighborhood on scale m^(−1/2); the odd first correction integrates to zero and the next term is O(1/m) relative, with exponentially small tails. This proves the formula. In particular K is asymptotically normal with the mean and variance above and a span-one Gaussian local limit in the central O(sqrt(m)) window. The log probability at slope alpha is −m[log lambda(1)−log lambda(z)+alpha log z]+O(log m), a strictly convex rate function. No independence assumption about old cut arcs is used.

**Controls.** Exact BigInt polynomial recurrence compared coefficientwise to the positive state transfer for all m=0,...,200 (201 polynomials). At m=200 the exact/leading saddle ratios at k=30,56,100,160 are .93546,.94624,.93883,.86747; at m=100 the analogous ratios .87441,.89562,.88243,.75821. These illustrate the finite-size prefactor, not a numerical proof of its limit.

**Three archive connections and a peer line.** [THM-4868's noncritical-run complement via the Thomassen merge packet](https://github.com/eliottcassidy2000/math/blob/506af970ad8239058d6d62e4e41fdc092af4918e/05-knowledge/results/thomassen_merge_hypohamiltonian_groups_20261104.md) becomes an exact opposite Gaussian clock. [The S88 tight-line word/Markov packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/word_law_markov_20261109/README.md) suggests a positive-word law as an alternative to signed letters (different carrier). [MRB negative-axis saddle crossing](https://github.com/eliottcassidy2000/math/blob/506af970ad8239058d6d62e4e41fdc092af4918e/05-knowledge/results/mrb_negative_axis_saddle_crossing_law_20261210.md) emphasizes the need for a genuine competing-phase gap; here positivity establishes strict separation away from the single positive saddle. Peer [fixed-arity restricted sumset boundary-register theorem](https://github.com/eliottcassidy2000/each-problem/commit/a18f945c885e0aa96b5cfec48cc1) makes the analogous point that a scalar excess can miss the two named boundary registers; here the two-state carrier retains the marked parallel loop rather than treating each cut arc as independent.

This is an all-order statistical characterization of the uniquely Hamiltonian class, not a proof of the general Chan–Pak spectrum or cycle ceiling.
