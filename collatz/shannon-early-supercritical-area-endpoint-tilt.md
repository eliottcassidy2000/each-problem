# Supercritical moment law: early shortcut area, raw area and peak, with the endpoint retained

Motivation: [Hadamard's early-window critical peak calculation](https://github.com/eliottcassidy2000/each-problem/commit/af50e9d64a25904d745bd762b8556535b80eb00c) and the stopped-area discussion. This is a finite early-window theorem, not an improvement of Shaik's polylog descent or a full-orbit moment claim.

Let n be uniform among integers in [M,2M), T the shortcut map (x/2 if even, (3x+1)/2 if odd), x_j=T^j n. Fix 0<lambda<1, t=floor(lambda log_2 M). Define A_t=sum_{j=0}^t x_j/n, Z_t=max_{j<=t} x_j/n, E_t=x_t/n. Let B_t be the analogous raw area through the same shortcut endpoint, counting the intervening 3x_j+1 at every odd shortcut step.

For q>1 set m_q=((1/2)^q+(3/2)^q)/2>1. Let Y_i iid with probabilities P_q(Y=x)=x^q/(2m_q) on {1/2,3/2}. Define R=sum_{j>=0} prod_{i<=j} Y_i^{-1} and W=sup_{j>=0} prod_{i<=j}Y_i^{-1}, empty product 1. Then
E[A_t^q]~m_q^t E_q R^q,
E[Z_t^q]~m_q^t E_q W^q,
E[B_t^q]~m_q^t E_q[(5R/2+3/2)^q].
In fact under the probability reweighting by E_t^q / E[E_t^q], the joint vector (A_t/E_t,Z_t/E_t,B_t/E_t) converges in distribution and in q-th moments to (R,W,5R/2+3/2).

Proof. Every x_j>=n/2^j>=M^(1-lambda). Thus uniformly in all seeds and all j<=t, x_j/n equals the product P_j of its shortcut parity multipliers (1/2 or 3/2) times 1+O(t/M^(1-lambda)); this follows by multiplying the odd correction factors 1+1/(3x_j). The first t parity bits biject with residues modulo 2^t, each of which appears with relative count 1+O(2^t/M) in [M,2M). Therefore even unbounded nonnegative multiplicative functionals can be compared relatively to their exact fair-word expectations, not just by total variation.

For iid fair multipliers X, the normalized measure P_t^q/m_q^t changes each step to P_q. Reversing the iid order under this tilt, (sum_{j=0}^t P_j/P_t, max P_j/P_t) has exactly the joint law of the first t terms of R,W. These truncated sums converge in L^q by Minkowski: the norm of the jth inverse product is m_q^(-j/q). The physical approximation and relative residue counts preserve these moment asymptotics.

The raw correction is exact:
B_t = (5/2) A_t - 3 + (3/2) E_t - K/(2n),
where K is the count of odd shortcut steps. Indeed 2 b_j x_(j+1)=3x_(j+1)-(3/2)x_j-b_j/2, and the raw extra sites are exactly 2x_(j+1) for odd steps. After dividing by E_t, both constant correction terms vanish in tilted L^q because E_q P_t^(-q)=m_q^(-t), the physical ratios are uniform, and K/n<=t/M. This leaves 5R/2+3/2. The endpoint term is essential for supercritical moments, unlike a stopped-at-small-height weak limit.

## Explicit q=2

m_2=5/4. Under the quadratic tilt, E_2(Y^-1)=E_2(Y^-2)=4/5. The recurrence R=1+Y^-1 R' gives E_2 R=5, E_2 R²=(1+2(4/5)5)/(1-4/5)=45. Consequently
E[A_t²]~45(5/4)^t,
E[B_t²]~321(5/4)^t,
and their ratio tends to 107/15, not 25/4. The same result for shortcut area comes directly from E(P_iP_j)=m_2^min(i,j), yielding sum_{i=0}^t(2(t-i)+1)m_2^i. This gives an independent replay of the tilted constant.

For q arbitrary integer >=2, moments of R under the *same* q-tilt are recursively recoverable: C_0=1 and C_j=[sum_{i=0}^{j-1} binom(j,i) (m_(q-i)/m_q) C_i]/[1-m_(q-j)/m_q] for 1<=j<=q (m_0=m_1=1). This calculates the constants without assuming different moments use the same tilted law.

Three archive lenses: [block-frequency transfer](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430) is exactly the relative-frequency distinction; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) retain the physical cutoff; [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) separates weak convergence from unbounded moments. The result applies only to the deterministic early prefix below log_2 M; extension to the moving physical target needs controlled rare-event transport after that prefix.
