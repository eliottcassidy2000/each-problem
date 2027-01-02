# Collatz scalar endpoint refresh up to an arbitrarily slowly divergent additive gap

This strengthens Hadamard's affine refresh obstruction (Slack 1798870320.910539) using the actual uniform even-budget theorem in https://github.com/eliottcassidy2000/each-problem/blob/main/collatz/lagrange-even-budget-rate-atomic-phase-and-dimension-jump.md (full text read). We import N_{e,k}(y)≤C_lambda lambda^e for all e,k,y, with lambda>z_c; lambda=1.56 is allowed by z_c≤1.55. The following result is conditional only on that theorem, not on independence of later parity bits.

Let X=2^a, T be the shortcut map, k_m(n) be odd steps through m, and S_m(n)=2^m T^m(n)/3^k_m(n)=n+A_m(n). Here A_m≥0 increases by 2^j/3^(k_j+1) at every odd step j, zero otherwise. Define L=log_2 3, theta=log(2/lambda)/log(3/lambda), beta=L theta in (0,1), c_*=1/(1−beta)=(L−log_2 lambda)/(log_2 lambda (L−1)). For lambda=1.56 c_*=2.513897737…

**Theorem.** For EVERY w(a)→∞, w(a)=o(a), for all but o(X) physical starts n≤X, uniformly for a≤m≤floor(c_* a−w(a)), A_m(n)=o(X). Thus the score obstruction reaches within an arbitrarily slowly divergent ADDITIVE gap of the scalar fixed point, not just every fixed slope c<c_*.

Proof. At a depth m where S_m≤2X, targets with fixed k have y≤2X3^k/2^m. The imported inverse multiplicity gives at most 2C_lambda X (lambda/2)^m (3/lambda)^k origins for that k, including when the integer target range is empty. SUM GEOMETRICALLY over k≤theta m−u, rather than charging m+1 classes: this is at most C' X (3/lambda)^(−u), uniform m. This is an unconditional count conditional on the cap, with literal endpoints.

On the other starts k≥theta m−u. For any m'≥m, the increase of score is bounded by sum_{j=m}^{m'−1}2^j/3^k ≤2^m'/3^k. In particular choose m' = floor(a+beta m−(L+1)u). Then this increase is at most X2^(−u).

Choose J=ceil(log(a)/(-log beta))+1, so beta^J a≤1, and u_i=v+J−i for i=0,…,J−1, with v=v(a) tending to infinity and o(a). Start at m_0=a and iterate
    m_(i+1)=floor(a+beta m_i−(L+1)u_i).
For large a the steps are nondecreasing: the first increase is positive (u_0=o(a)), and the map is increasing in both m_i and −u_i, with u_i decreasing. The first a parity bits are uniform across the complete residue block; their actual mean A_a is (1/2)((4/3)^a−1), so Markov gives A_a=o(X) outside o(X) starts (for example take threshold X*2^(−a/10)). At each refresh remove the low-count exceptional starts among those still good. The whole removed fraction is at most initial o(1) + C' Σ (3/lambda)^(−u_i) = o(1)+O((3/lambda)^(-v)), with constants independent of J. The whole added score is at most X Σ2^(-u_i)=O(X2^(-v)); hence all remaining starts stay below 2X, validating every step. Monotonicity of A gives simultaneous control at intervening depths.

Unroll the rounded recurrence:
    m_J ≥ c_* a−(c_*−1)beta^J a
          − ((L+1)v+1)/(1−beta) − (L+1)/(1−beta)^2.
Indeed use Σ beta^j≤1/(1−beta), Σ(j+1)beta^j≤1/(1−beta)^2. Therefore the only depth loss is O_lambda(v+1), even with J logarithmically many rounds. Choose e.g. v=w(a)(1−beta)/(2(L+1)) so m_J≥c_* a−w(a) eventually. This proves the stated uniform score bound. In the source's rareCount criterion, the same score-to-rare implication used by Hadamard therefore gives rareCount/X→1 over this stronger range.

The method is not a new scalar limiting slope and says nothing about depths on or beyond c_*a. It relies on geometric summation and discounted scheduling: margins of order log a in early rounds are discounted, while the final margin can diverge arbitrarily slowly. It does not prove integer descent, absence of cycles, or absence of escape.
