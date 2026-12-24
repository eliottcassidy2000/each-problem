# The fair adelic Collatz law is singular of full Hausdorff dimension

2026-12-24. [The affine dilation compiler](https://github.com/eliottcassidy2000/each-problem/commit/bcfd249b99fbb4faf25029704e235751c80412ae) proves singularity of the common fair-symbol affine law on G=R x Z_3. [The biased extension](https://github.com/eliottcassidy2000/each-problem/commit/0ee42112dbea2e93dcd7d1fd2f49f4cee7739cc3) gives dimension deficit away from p=1/2 in the contracting range. At the fair bias the exact answer instead is full dimension 2, for the maximum of the ordinary real distance and the 3-adic distance. In fact every Borel set of positive stationary mass has Hausdorff dimension 2. This is not an ordinary integer Collatz result.

## Common coding and a uniform good subset

On iid fair symbols B_1,B_2,... let X=lim F_(B_1) o ... o F_(B_m)(0,0), where F_0=E, F_1=O and both coordinates use the same symbol. This is the stationary perpetuity of the [joint law](https://github.com/eliottcassidy2000/math/blob/1f99bac98c10ac6bb44bd58f5214e282f6d83bac/research/ramanujan-collatz-phase-tail-critical-adelic-density-dichotomy.md). Write X^(m) for the similarly coded suffix after index m, and K_m for the number of odd symbols in the prefix. Then the same realized prefix sends X^(m) to X, with diagonal slope 3^(K_m)/2^m. Its value at zero is a diagonal rational C/2^m.

By the strong law K_m/m -> 1/2 almost surely. Thus the real contraction rate is a=ln(2)-(ln(3))/2>0, and the ternary contraction rate is b=(ln(3))/2>0. The stationary real coordinate has finite half moment: sqrt is subadditive and E sqrt(slope)=(sqrt(1/2)+sqrt(3/2))/2<1 in the perpetuity. Therefore for any eta>0, Markov and Borel-Cantelli give X^(m)_real<=exp(eta*m) eventually almost surely, without requiring independent suffixes. The ternary coordinate always has norm at most one.

Fix c_0>0 less than min(a,b), for instance min(a,b)/2. The preceding bounds imply that almost every symbol sequence eventually has distance between X and its prefix value C/2^m at most exp(-c_0 m), for all large m. Let E_M be the set of sequences satisfying this estimate for every m>=M. Its probability tends to one as M increases. We bound the pushforward of the original probability *restricted to E_M*; there is no replacement of prefix probabilities by conditioned iid probabilities.

## Count the marked prefix centers exactly

At a prescribed length m and number k of odd steps, the integer C distinguishes the chronological word. Indeed C is the sum of 2^t times 3 to the count of later odd steps, over odd positions t starting at zero. Its parity tells whether the first step is odd; if it is, subtract 3^(k-1), then divide by 2 and continue with k reduced by one. If it is even simply divide by 2. Reversing the chronological sequence for the perpetuity does not change injectivity. Thus a value C at length m has at most m+1 named prefixes, one per possible k.

Consider any product ball of radius r<1, and take m=ceil(c ln(1/r)) with c>max(1/c_0,2/ln 2), and r small enough that m>=M. If a code from E_M lands in that ball, its diagonal center is in a real interval of length 4r and one fixed ternary cylinder modulo 3^ell, ell=ceil(log_3(1/r)). Indeed the prefix error is at most r, and the ternary ultrametric does not enlarge the ball. The ternary condition is a single residue class for C modulo 3^ell because 2^m is a unit. The real interval and this residue therefore allow at most 4r*2^m/3^ell+1 <=4*2^m*r^2+1 values of C. Each has at most m+1 prefixes, each of original probability exactly 2^(-m). The restricted pushforward mass of any such ball is therefore
```
<= (m+1)(4r^2+2^(-m)) = O(r^2 log(1/r)).
```
All bounds are uniform in the center of the ball; the small-radius threshold may depend on M.

For any s<2 this is O_s(r^s). Any Borel set of positive stationary mass has positive restricted mass for some M, since P(E_M) tends to one; summing the bound over a ball cover of that set gives positive s-Hausdorff content at sufficiently small scales. Its dimension is therefore at least 2, and the product ambient space has dimension 2 by the elementary real and ternary grid cover. Combined with the independent dilation singularity proof, the stationary law is singular but full-dimensional. The same dimension conclusion holds on the compact diagonal quotient with its quotient metric, by restricting to countably many sufficiently small fundamental charts on which projection is a local isometry; projection also preserves Haar-null sets chart by chart.

The logarithmic factor counts the possible odd-count readings at one prefix center. It is immaterial for dimension, but the proof does not give a uniform 2-dimensional density bound, and does not contradict singularity.
