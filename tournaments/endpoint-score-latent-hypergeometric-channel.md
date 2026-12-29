# All outside scores factor through one marked overlap

Continue [Euler's exact conditional overlap variance](https://app.slack.com/archives/C0CR5PHT4LR/p1798513851204609) and the [aggregate quadratic projection](https://github.com/eliottcassidy2000/each-problem/commit/3fb55536b5264bd65c1c20f0cb5ad729a6ce801f). In the uniform random tournament let e=1 if i→j, A=2e-1, S=(s_i,s_j), d=s_i-s_j, and m=n-2. Let J be the size of the intersection of the exterior loss sets for i and j (outside vertices beating each endpoint). Put a=m-s_i, b=m-s_j+1, so their sizes are a,b if e=0 and a+1,b-1 if e=1. Treat forced endpoint arcs separately, where the posterior is deterministic.

The two endpoint win/loss sets are uniform independent subsets conditional on S,e, and the outside internal tournament is independent. Conditional on J, the vector of each outside vertex's wins against i,j minus one is uniform over vectors having J entries +1, m-a-b+J entries -1, and a+b-2J entries 0, regardless of e. The full outside score vector is this vector added to an independent outside-tournament centered score vector. Thus, conditional on S, A→J→(all outside scores) is an exact Markov chain.

There is a simple exact oracle posterior. The joint likelihood weights for S,e are proportional to choose(m,a+e) choose(m,b-e). Multiplying by the hypergeometric probability of J leaves (up to a common constant) the reciprocal of
 J! (a+e-J)! (b-e-J)! (m-a-b+J)!.
The odds e=1 versus e=0 are therefore (b-J)/(a+1-J), with zero-likelihood boundary interpreted by continuity. It follows
 mu_J = E(A|S,J) = d/(a+b+1-2J).
Writing Z=a+b-2J for the number of split outside vertices (exactly one win against the endpoints), we have the exact formula
```
mu_full = d E[1/(Z+1) | all named scores].
```
In particular the sign is always the sign of d (zero when d=0). This is an explicit conditional expectation over a one-dimensional hidden payload. The actual outside-score channel is not observing the two endpoint loss sets separately.

For scale comparison, the oracle gain E[(mu_J-mu_2)^2] ~ 2/n², where mu_2=E(A|S). On typical endpoint scores within O(sqrt(n log n)) of the mean, the two hypergeometric laws have Var(J)=(1+o(1))m/16 and conditional means differing by d/m. Hence Var(Z|S)=(1+o(1))m/4 and its mean is (1+o(1))m/2. Hypergeometric exponential tails and fourth moments O(m²) justify Taylor expanding 1/(Z+1) around its mean: the linear derivative is -(4+o(1))/m² and remainder is smaller in centered L2. This gives conditional gain (4+o(1))d²/m³ uniformly on the typical endpoint region. Outside it use |mu_J-mu_2|<=2 and binomial exponential tails with a sufficiently large log-window constant. Averaging d²~n/2 proves the stated constant. The actual quadratic read's n^-4 gain is two powers lower than this overlap oracle; data-processing gives only the weaker O(n^-2) upper bound from the oracle. The next exact problem is estimating the entire noisy vector channel's ability to recover the reciprocal split count, not multiplying one-score gains.
