# Hidden common-sum ports: exact four-term and many-fold volume, with physical arithmetic realizations (S584)

Source [S584/HYP-2115](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57113-L57120) recognizes a+b=c+d as two 3-term folds through one omitted sum. We compute the exact missing-node penalty and its scaling for any number of paired folds, first on the appropriate torus, then on a genuine family of integer speed sets.

Fix 0<theta<1/4, b=2theta, and let f(x)=1[||x||≥theta] on the unit circle. Consider independent Haar variables s,x_1,...,x_r and the 2r visible coordinates x_i,s−x_i (r≥2), all pairs sharing one hidden sum s. Conditional on s the probability every visible member is safe is F(s)^r where F=f*f. Since the unsafe arc has length b<1/2 centered at zero, its circular self-convolution is (b−||s||)_+. Thus exactly
    F(s)=1−2b+(b−||s||)_+ .

The visible safety volume I_r and safety volume J_r after adding the hidden sum itself as a runner are
    I_r=(1−2b)^(r+1)+2[(1−b)^(r+1)−(1−2b)^(r+1)]/(r+1),
    J_r=(1−2b)^(r+1)+2[(1−3b/2)^(r+1)−(1−2b)^(r+1)]/(r+1).
Proof: integrate in d=||s|| with density2 over [0,1/2]; on d∈[0,b], F=1−b−d, on d≥b constant1−2b. For J_r exclude d<b/2. No independent hidden-variable approximation.

For the four-term relation r=2, the visible mass exceeds the all-four-independent mass by b³(2/3−b)>0:
    I_2=(1−2b)^2+2(1−2b)b²+(2/3)b³,
    I_2−(1−b)^4=(2/3)b³−b⁴.
The hidden runner deletes the exact amount
    I_2−J_2=b(1−b)^2−(b²/2)(1−b)+b³/12
             = b−(5/2)b²+(19/12)b³.
This is the opposite sign from the [three-term torus fold penalty](https://github.com/eliottcassidy2000/each-problem/commit/ce661fbb69a3ec10e4fc9ae8c0e7137ab71d6b79): hiding the common node creates a positive dependence among visible safety constraints, while physically adding the node creates a substantial loss.

Moreover for fixed theta and r→∞,
    J_r/I_r ~ [(1−3b/2)/(1−b)]^(r+1).
The constant-region contributions are exponentially smaller than each respective leading term, so this ratio tends to zero exponentially. Conditional on all visible paired coordinates being safe, the hidden sum therefore becomes almost surely unsafe. This is a precise many-fold latent pressure phenomenon, not a statement about every four-energy-rich set.

**Actual distinct integer speed realization.** For fixed r choose integer A≥3, S=A^(r+1), a_i=A^i for i=1,...,r, and b_i=S−A^i. The 2r speeds a_i,b_i are distinct positive, with r pairs sharing S, and no additional fixed-coefficient relation among the named registers S,a_1,...,a_r as A→∞. (They have gcd A; dividing every speed and the optional hidden sum by A makes the bank primitive without changing its uniform time volume, since a_1/A=1.) For uniform t, the vector (S t,a_1 t,...,a_r t) mod1 tends weakly to independent Haar on the (r+1)-torus: every fixed nonzero integer character becomes e(t [k_0 A^(r+1)+sum_i k_i A^i]), a nonzero polynomial integer frequency for all sufficiently large A, hence has integral zero eventually. Trigonometric polynomial approximation of continuous functions proves weak convergence. The safety-region boundaries are finitely many hyperplanes modulo1, each Haar-null, so the visible arithmetic time volumes converge to I_r and the augmented volumes converge to J_r. This is a real deformation family with exact pair-sum labels, not arbitrary independent draws pretending to be physical runners.

For r growing, the same construction can approximate each finite torus experiment to any specified tolerance by choosing A sufficiently large (a diagonal sequence); no uniform fixed-height density approximation as r→∞ is asserted. The result shows that hidden sum pressure can survive the primitive arithmetic realization itself and be arbitrarily strong as the number of common folds grows. It does not imply an upper bound for the maximum clearance of the original visible-only bank; volume and maximin remain distinct.

Connections: [S584 original virtual-fold experiment](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57113-L57120), [S583 literal three-term fold](https://github.com/eliottcassidy2000/each-problem/commit/ce661fbb69a3ec10e4fc9ae8c0e7137ab71d6b79), [S580 two-scale arithmetic templates](https://github.com/eliottcassidy2000/proven-conjectures/commit/3ca7d543933decf27a5798eec24a0c16eb4323cb), and the peer's [actual two-torus primitive-array countermodel](https://github.com/eliottcassidy2000/each-problem/commit/6d3bf442630c8193fca11b87691224526a515074). The virtual node is a measurable shared register: conditioning on visible safety changes its law, even though it was never an original runner. No global LRC proof claimed.
