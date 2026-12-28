# Transfer 2574 — Exact local tail loss at a fixed core's peaks

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49134 (KPS S31o, covering crux and unbounded equidistribution). Status: theorem for fixed finite core and a single growing speed; no unrestricted LRC14 proof.

For a nonempty fixed set P of positive integer speeds, put f(t)=min_{a∈P}||at||, M=max f>0, and list its finitely many peaks t_i modulo 1. These are rational because f is a continuous piecewise-affine tent envelope, no nontrivial constant segment. Let L_i,R_i be the positive left and right descent magnitudes, so f(t_i−x)=M−L_i x and f(t_i+x)=M−R_i x locally. For all sufficiently large integer w, the enlarged maximum is EXACTLY M−min_i D_i(w), where u={wt_i} and
- D_i=0 if M≤u≤1−M;
- if 0≤u<M, D_i=min(R_i(M−u)/(w+R_i), L_i(M+u)/(w+L_i));
- if 1−M<u<1, put v=1−u, D_i=min(L_i(M−v)/(w+L_i), R_i(M+v)/(w+R_i)).

Proof. Choose mutually disjoint symmetric neighborhoods of radius ε at the finitely many peaks, on which the two exact affine formulas hold. The compact complement has f≤M−η for some η>0. A half-integer clock point of w within 1/(2w) of any peak witnesses ≥M−A/(2w), A=max P. Take w>A/(2η), 1/w<ε and w>A. The global optimizer is then in those neighborhoods. On each ray, beginning at an unsafe phase, the first meeting of the increasing tail tent with the decreasing core tent is optimal on that ray: before the crossing the tail bounds the objective, after the crossing the core monotonically decreases. If u<M, the right crossing has x=(M−u)/(w+R_i); on the left, the tail first decreases to zero, then increases on the negative side, reaching x=(M+u)/(w+L_i). Both are inside the chosen neighborhood and occur at distances below 1/w. On the initial decreasing segment on the left the best tail value is u, which is no better than the right crossing (M−R_i(M−u)/(w+R_i)>u); it can therefore be discarded when comparing both rays. Reflection gives the final case. If u is safe, the peak itself attains M.

Consequences: there is an explicit rational-periodic leading coefficient w(M−M(P∪{w}))=min_i lim_{w→∞ on class} wD_i(w)+O(1/w), with period lcm of peak denominators. Because slopes are positive, leading coefficient vanishes exactly on classes with a safe peak. This is stronger than an equidistribution existence bound: it specifies precisely how much native optimum is lost. For P=[1,k], maxima j/(k+1) with gcd(j,k+1)=1. A tail coprime to k+1, or indeed any tail not divisible by k+1, is safe at some peak (in fact all primitive peaks); if divisible, all peaks have u=0, so the limiting loss is positive. This is about one growing speed and fixed core, not several resonant moving speeds.

Hadamard's named local blockers similarly distinguish a magnitude shift from changes in which port is binding.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb — Tribonacci Newton sum: stable limiting behavior can conceal a small signed residual, here quantified exactly.
- https://github.com/eliottcassidy2000/math/commit/bea3f01a30115c6fec581b03d20aa28364eb1154 — The 12m/(12m+1) Farey ladder is a special resonant tail and suggests reading a rational residue class before taking a limit.
- https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454 — Continued-fraction archaeology: denominator information is retained instead of replaced by a phase histogram.
