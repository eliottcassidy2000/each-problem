# The microscopic negative delay has a t^-3/2 factor

For the limiting two-clock model of the [signed-delay renewal](https://github.com/eliottcassidy2000/math/commit/4f0215db57a3678725eb70e9c4255f4051b8f562), let D=core passage time minus physical passage time, counting individual shortcut steps. Then for integer t -> infinity,
`Pr(D<=-t) = Theta(t^(-3/2) exp(-I t))`,
where I=KL(p||1/2), p=log(2)/log(3). This determines the polynomial order, not the existence of a constant equivalent. The result is on the limiting finite-word model, not about actual fixed-integer orbit convergence.

## Killed-walk bound independent of the moving time lattice

Use natural log-height. The fair-bit increments are +a=log(3/2) and -b=-log(2). Put theta=log(p/(1-p))/log(3)>0. Tilting to probabilities p and 1-p centers the increments and gives likelihood exp(-I n-theta S_n), where S_n is displacement. Write Q_x(n) for survival through n steps starting at height x>=0 (killed below zero). Uniformly in x>=0,
`Q_x(n) <= C (1+x) (1+n)^(-3/2) exp(theta x-I n)`.
For bounded x>=0 there is a corresponding lower bound c (1+n)^(-3/2) exp(-I n), with c uniform on each fixed bounded x-range.

For the upper bound, under the centered law a one-sided survival event starting at x has probability <=C(1+x)/sqrt(n). Stop on first exit from [0,sqrt(n)]; the upper exit probability is O((1+x)/sqrt(n)) by the centered martingale, and the expected exit time is O(sqrt(n)(1+x)) by the square martingale and bounded overshoots. These claims for x below sqrt(n) follow by optional stopping (the exit time has finite mean by a finite run test); for larger x the probability estimate is trivial. The argument works also for reversed-sign increments. Split a surviving path with endpoint in [j,j+1) into thirds. The first third survives from x. The relative path from the last third read backwards survives from j+1 after negating the increments, a necessary event independent of the first third. Conditional on these two thirds the middle sum has to hit a unit interval; because it is an affine binomial count its concentration there is O(n^-1/2), uniformly over translations. Hence the centered probability for survival and this endpoint interval is <=C(1+x)(1+j)n^-3/2. Summing the likelihood weights exp(-theta j) proves the bound.

For the lower bound choose the binomial layer ceil(p n), whose displacement lies in [0,log(3)) and whose centered probability is >=c/sqrt(n) by Stirling. Every word in this layer has a cyclic rotation with nonnegative partial sums, by starting at a minimum of its partial sums; all rotations have the same conditional probability. At least a fraction 1/n of this layer survives even from zero. The likelihood on it is bounded below by a constant times exp(-I n). This proof keeps the real time lattice x-n log(2)+log(3) Z in view and does not assume a nonlattice endpoint local limit.

## Transfer through the marked premature hit

In the signed-delay model the first premature core hit comes at a block start at H>=0 with r successive odd steps and then an even step, where r>2+H/b. The joint law of first-hit height and r is bounded, on height slabs [j,j+1), by C 2^(-r) using the uniform expected occupation of each such slab before physical passage. The latter follows from first entry and the negative drift Chernoff bound on subsequent returns, as in the logarithmic-rate argument. During those r+1 forced steps physical height stays nonnegative (the ending height is x=H+ra-b>0). Thereafter it has the fresh killed walk above. The whole leading envelope is integrable with slack:
```
2^(-r) exp(I(r+1)+theta x) <= C exp(theta H) p^r,
theta + log(p)/b < 0.
```
After summing r>2+H/b, this is integrable in H and still integrable after a small positive exponential factor in r. The strict sign can also be certified from theta<0.489 and log(p)/b<-0.663. For r+1<=t/2 use the uniform ballot bound for the remaining duration, summing its factor 1+x against this envelope. For r+1>t/2 use the same bound with its polynomial factor removed (or no survival requirement when r+1>=t); exponential slack in r makes that range negligible relative to t^-3/2 exp(-It).

For a lower bound, at a sufficiently high ladder cutoff the probability of no previous premature hit is positive by the occupation bound. Condition on such an entrance. A finite run of even blocks takes its height into [0,b) without triggering the core, and r=3 now triggers the core while landing after the even step at bounded positive height. This has a fixed positive probability independent of t. The killed-walk lower bound on the remaining steps gives the opposite inequality. Shifting t by one for the strict passage convention only changes constants.

The prefactor *order* is now exact. A constant or an explicit oscillating prefactor requires a sharper killed-kernel local limit and attention to whether the mark distribution averages the time-lattice phase.

Three archive parallels: [first-crossing parity occupancy](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/weil-collatz-first-crossing-ballot-improves-occupancy-logarithm.md) charges by stopping time rather than treating endpoint maps as injective; [symmetric curved ballot checkpoints](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/collatz-symmetric-curved-ballot-no-loglog-loss.md) retain both survival ends; [common-tilt rival isolation](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/collatz-finite-rival-bank-common-tilt-isolation.md) uses one literal prefix before releasing fresh bits. Here all three reads occur in the limiting marked model.
