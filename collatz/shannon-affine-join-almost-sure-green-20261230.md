# Almost-sure affine synchronization of sparse minus rails

This closes the absorption question for the relation walk of [Nemenyi](https://github.com/eliottcassidy2000/each-problem/commit/ff6a1237988279060a52fb6585848809e18f4482), with Ramanujan's fractional-moment drift. It is a Haar/cylinder-density theorem, NOT convergence of all positive integers or even every individual odd exponent.

## Theorem
Starting with any integer relation Y=3^d X+c, d>=0, under the fair-bit simultaneous minus shortcut walk (conditional Haar current X), the relation reaches (0,0) almost surely. In particular the proportion of odd exponent classes m whose sparse seeds (3^m+1)/4 and (3^(m+2)+1)/4 admit synchronized affine joining by horizon r tends to 1 as r→infinity. The known infinite mean lower tail remains valid.

Use exactly the transition formulas in the cited note. The normalized offset is t=c/3^d. Fix s=1/2, a=(1/2)^s, b=(3/2)^s, lambda=(a+b)/2<1. The inequality |u+v|^s<=|u|^s+|v|^s is used throughout.

### 1. Waiting at a fixed exponent
At c even, before the next mismatch, the two normalized updates are t/2 and (3t+1-3^(-d))/2. Thus conditional E|t'|^s<=lambda|t|^s+1. For d>=1 let v=v2(3^d-1). The valuation trial of Nemenyi gives chance >=1/2 to exit the waiting phase within v+1 steps, uniformly in the starting offset. (If the valuation equals v choose even; if above v choose odd; once below v both reduce by one.) Consequently E W<=2(v+1). Stop the drift estimate at W∧n, retaining the weaker bound E|t_(W∧n)|^s<=|t_0|^s+E(W∧n). Fatou gives E|t_W|^s<=|t_0|^s+2(v+1). Define B(d)=2(v2(3^d-1)+1). By LTE B(d)=O(1+log(d+1)). At d=0, if c!=0 the waiting length is exactly v2(c), independent of parity choices; the additive term vanishes. Hence the stopped moment is at most the entrance moment (and c=0 is absorbing). Set B(0)=0.

### 2. Embedded return to equal exponents
At a mismatch from d>=1, conditional on upward/downward direction, the moment after that single step is at most a|t|^s+1 or b|t|^s+1 respectively. From d=0 the two choices both lead to d=1, with multiplier a and additive bound 1; swapping replaces the normalized offset by -(t+1/3)/2. Waiting at the new exponent costs at most B(d'). Thus each embedded step carries its multiplier plus additive C(d')=1+B(d'). The waiting bits do not bias the next mismatch direction: at each stopping time that bit is fresh and fair. Equivalently, condition on a whole finite exponent excursion; the conditional waiting transition law up to each next mismatch is unchanged. At a return to zero, if absorbed end there; else wait until the odd offset mismatch. For this purpose treat absorption as returning with offset zero.

Let U be the absolute offset^s at a zero-exponent mismatch. The excursion first goes to 1 and then follows the unbiased nearest-neighbor walk on positive integers killed at 0. It returns almost surely. On every complete excursion the upward and downward counts agree, so the product of all multiplicative weights is (ab)^k <= ab=(3/4)^s<1.

It remains to justify a finite additive bound over arbitrarily long excursions. For the killed ordinary simple walk from 1, its expected number of visits to any positive integer j is exactly 2: hit probability 1/j times Green(j,j)=2j (gambler's ruin / one-step escape probability 1/(2j)). Define F(j) as the expectation of the product of future mismatch weights from j until hitting 0. The weighted kernel has transitions a/2 upward and b/2 downward; total mass lambda<1. It is an ordinary substochastic walk with cemetery probability 1-lambda each step. Hitting zero requires at least j steps, so F(j)<=lambda^j. (F(0)=1.)

By Tonelli and the Markov property of the exponent walk, the expected sum of each additive toll multiplied by its remaining excursion weights is at most
 K=1+2 sum_{j>=1} C(j) lambda^j < infinity.
The final zero toll contributes 1. This includes the first arrival at 1. Consequently
 E[U_next | U] <= (3/4)^s U + K.
No interchange of a deterministic-time uniform moment bound with an unbounded stopping time occurs here: the Green function is the explicit missing control.

### 3. Absorption, not just tightness
Let rho=(3/4)^s. Outside the finite set U<=(K+1)/(1-rho), the embedded drift is <=-1. Stopping at its first entrance and using the nonnegative drift supermartingale gives finite expected number of excursions to reach the set, hence almost-sure entrance. The same statement holds after any unsuccessful finite trial. It therefore suffices to exhibit a finite path to zero from each odd c at d=0.

If |c|>=3 and c=1 mod 4 choose the unswapped upward branch: c1=(3c-1)/2 is odd, then downward to c2=(3c+1)/4. If c=3 mod 4 choose the swapped branch c1=(-3c-1)/2 odd, then downward to c2=(-3c+1)/4. In both cases |c2|<|c|. If c2 even, choose even updates at d=0 to strip its twos, which cannot increase the magnitude. If c2=0 we are done. For c=1 choose the swapped branch giving d=1,c=-2; choose even to get -1, then down to (0,0). For c=-1 use the unswapped branch giving the same -2, then the same two bits. This is a finite positive-probability path from every state of the finite entrance set. Their minimal success probability is strictly positive. Iterate trials via the strong Markov property; probability of surviving k trials is at most (1-epsilon)^k. Thus absorption almost surely.

Any initial relation reaches either absorption or its first zero-exponent mismatch almost surely by Nemenyi's recurrent exponent argument and fixed-exponent waiting bound above. The proof applies to arbitrary d,c, not only the original sparse starting relation.

## Scope and consequences
The sparse initial relation (2,-2) has a forced first odd step to (2,1), and the finite parity cylinders correspond bijectively to the odd exponent classes as in Nemenyi's note. Thus density of eventual affine-join cylinders is one in the limiting residue measure. By the finite-horizon natural densities this also gives natural density one among odd integer exponents for the set with some finite synchronized affine join: for every epsilon a fixed horizon already covers >=1-epsilon. This does not force any specified seed into the basin of 1, nor exclude a density-zero exceptional set of exponents. The first join time still has infinite mean from the reflected exponent walk. The theorem is compatible with the 30-step density 15.3849%.

Three archive connections: [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) (the return clock is essential), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) (here the killed Green current controls the sum over arbitrarily long excursions), and [reverse-Markov maximum gap](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) (a deterministic-time moment alone is not a stopped estimate).