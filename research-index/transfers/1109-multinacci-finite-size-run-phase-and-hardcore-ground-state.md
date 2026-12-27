# Multinacci accumulation is a genuine run-entropy crossover, not a hard-core critical temperature

Transfer 1109 / 5413, chronological index 845/raw 846, Kind-Pasteur March 22 S20c [source](https://github.com/eliottcassidy2000/math/commit/9a8fdee6d9b1a19376e7ab5827db9eaed5a47795). The archive's [1,2] complexity gradient makes an unsupported identification between multinacci constants and thermodynamic critical fugacities. There is a precise underlying mathematical connection: they are entropy growth constants for increasingly permissive run languages. Here we derive the sharp zone width and a finite-size crossover with an exact independence-polynomial certificate. We also compute the actual hard-core state at fugacity two, which refutes the proposed zero-temperature interpretation. No mapping of scientific disciplines or critical exponents is inferred.

## 1. Multinacci root ladder and weighted transfer

Let rho_k be the positive solution of sum_{j=1}^k rho^(-j)=1, for k>=2. The roots increase to 2 (because increasing k increases the sum, and the infinite geometric sum is 1/(rho-1)). Their exact equation is
```
(2-rho_k)rho_k^k=1.
```
Put epsilon=2^-k, delta_k=2-rho_k. Then delta=epsilon(1-delta/2)^(-k). For large k, delta<=2epsilon: the function t(1-t/2)^k at t=2epsilon exceeds epsilon, and its small root corresponds to rho_k close to 2. Taylor expansion gives
```
delta_k = 2^-k + (k/2)4^-k + k(3k+1)/8 * 8^-k
          + O(k^3 16^-k).
```
Equivalently the local inverse has convergent Lagrange series
```
delta = sum_{m>=1} (epsilon^m/m) C(km+m-2,m-1)/2^(m-1).
```
Indeed coefficient extraction from (1-t/2)^(-km) gives these terms. The expansion with stated error also follows by Taylor at delta=O(epsilon), because k epsilon tends to zero. Thus rho_(k+1)-rho_k=2^(-k-1)[1+O(k2^-k)], and the ratio of successive zone widths tends to 1/2. This proves the geometric spacing, not a sequence of physical phase transitions.

The genuine language: binary words with no run of k consecutive ones. Each completed block is 1^j0, 0<=j<k, and the final incomplete block is shorter than k. Give each one fugacity x>0 and zeros weight one. The positive growth constant lambda_k(x) solves
```
sum_{j=0}^{k-1} x^j / lambda^(j+1) = 1.
```
This is the renewal generating denominator, or the positive eigenvalue of the k-state run transfer. The transfer is primitive (a zero resets any state to 0, a 0-loop gives aperiodicity, and successive ones reach every state); thus the logarithmic partition pressure per site is log lambda_k(x). The equation has a unique positive root and its derivative with respect to lambda is strictly negative. The implicit function theorem shows pressure is real analytic for x>0 at every fixed k. At x=1 this is log rho_k. For k>=3 and 1<=x<=2 the root near 1+x satisfies
```
(1+x-lambda_k) lambda_k^k = x^k.
```
Writing p=x/(1+x) and epsilon_x=p^k, the gap to the unrestricted rate is delta=epsilon_x(1-delta/(1+x))^(-k). Uniformly on x in [1,2], epsilon_x<= (2/3)^k, the root is at most 2epsilon_x for large k by the same small-root argument, and
```
delta = p^k + k/(1+x) p^(2k)+O(k^2 p^(3k)).
log(1+x)-log lambda_k(x) ~ (1-p)p^k.
```
This is a uniform entropy deficit. Do not confuse the extraneous root lambda=x introduced by multiplying the renewal equation by lambda-x with the actual rate.

## 2. The exact finite-size crossover and marked run histogram

Under independent Bernoulli(p), let Y be the number of starts of the pattern 0 followed by k ones in a word of length N>=k. Index possible starts by the zero position j=1,...,N-k. A pair of starts at distance <=k is impossible; at greater distance they depend on disjoint coordinates. Put a=(1-p)p^k. For every integer r>=0,
```
E C(Y,r) = C(N-kr,r) a^r
```
(with negative-top or out-of-range binomials zero and r=0 term 1). Indeed r starts with separation at least k+1 are equivalent to r arbitrary ordered-increasing sites after subtracting k from each consecutive gap, giving C(N-kr,r). Each admissible pattern event has probability a^r.

Consequently E[(1+t)^Y] equals the independence polynomial of the kth power of the path on N-k sites, evaluated at a t. This is an actual hard-core conflict representation for the run anchors. In particular the *probability* of no anchor uses negative activity -a (inclusion-exclusion), not positive fugacity rho_k. The only possible unanchored run of k ones begins at site 1, with probability p^k; it is incompatible with anchors at positions j<=k. Exact avoidance probability:
```
P(no k consecutive ones)
 = sum_{r>=0} (-a)^r C(N-kr,r)
   - p^k sum_{r>=0} (-a)^r C(N-k-kr,r).
```
The second term is the initial-run inclusion-exclusion correction; anchors at j>k are independent of that initial event, and their separation rule is unchanged. For N=k this gives 1-p^k as required. For N<k avoidance is identically 1.

**Double scaling theorem.** If k grows, p is in a fixed compact subinterval of (0,1), and Na tends to a finite tau>=0, then Y converges to Poisson(tau) and P(no k-run)->exp(-tau). For tau>0, N grows exponentially in k, so k/N->0, and every fixed factorial moment tends to tau^r by the exact formula. The moment generating series at bounded t is dominated by exp(Na |t|), since C(N-kr,r)<=N^r/r!; hence the distributional convergence follows directly. If tau=0, Markov suffices. A quantitative void estimate at bounded Na is
```
|P(no k-run)-exp(-Na)| <= (k+1)/N * [(Na)^2+Na] exp(Na) + p^k.
```
To see it, compare the factorial coefficients to N^r/r!: count r ordered selections from N sites; losing invalid tail positions or pairs of sites at distance <=k costs at most (k+1)r^2/N fraction by union bound (with the trivial bound 1 if larger). Thus the series error is bounded by the displayed exponential sum. The initial-run event changes the result by at most p^k. This is a genuine smooth finite-size crossover. At x=1, p=1/2, scaling N/2^(k+1)->tau gives exp(-tau); the threshold is a relation between N and k, not a fixed critical fugacity at rho_k. It identifies the probabilistic meaning of the archive's compressed bit-scale ladder.

## 3. The real one-dimensional hard-core state at x=2

For independent sets on an ordinary path or cycle with exclusion of adjacent occupied sites the transfer matrix is [[1,sqrt(x)],[sqrt(x),0]]. Its eigenvalues are lambda_±=(1±sqrt(1+4x))/2. The positive pressure log lambda_+ is analytic for every x>0, and the negative eigenvalue has strictly smaller absolute value. At x=2 they are 2 and -1; the archive's two closed formulas for path and cycle evaluations follow. But the positive-fugacity state is not a ground state.

The infinite-chain Markov transition at x=2, derived by normalizing the transfer with its Perron vector, is
```
P=[[1/2,1/2],[1,0]], stationary pi=(2/3,1/3).
```
The occupancy is 1/3, not the maximal density 1/2. The entropy rate is (2/3)log 2, strictly positive. The covariance at separation d is (2/9)(-1/2)^d, correlation length 1/log 2, finite. The susceptibility x d rho/dx=2/27 there, since rho=(1-1/sqrt(1+4x))/2. The true maximal-density limit is x->infinity. Consequently there is no critical exponent at rho_k or x=2 to compare in this one-dimensional model. Integer evaluation of a finite partition polynomial does not imply a thermodynamic singularity or trivial exact computation. Nor does H=I(Omega,2) encode all coefficients injectively, as the repository's own neutral pairs show.

### Replay
For each p=1/2,2/3,3/4,2/5, k=2..10 and N=k..30, perform direct integer-weight dynamic programming by run length and anchor count. Shift by zero with weight denominator-numerator; shift by one with numerator, increment the count only on the first k-th one after a zero (never the initial unanchored run). All 3284 binomial-moment checks agree. Independently use length-k avoiding automaton, forbid transition from run k-1 to k, and compare all 900 avoidance numerators after clearing denominators. No mismatch. Illustrative root ratios:
| k | rho_k | (2-rho_k)/2^-k |
|---:|---:|---:|
| 2 | 1.618033988750 | 1.527864045 |
| 3 | 1.839286755214 | 1.285705958 |
| 4 | 1.927561975483 | 1.159008392 |
| 6 | 1.983582843424 | 1.050698021 |
| 8 | 1.996031179735 | 1.016017988 |
| 12 | 1.999755500937 | 1.001468161 |
| 16 | 1.999984739348 | 1.000122093 |
| 20 | 1.999999046317 | 1.000009537 |
The exact asymptotics are proved above; the numeric root table is illustrative only.

### Archive lenses and boundary
- [Mixed multinacci arithmetic norm relations](https://github.com/eliottcassidy2000/math/commit/7ce6ae6864f953bb361d601db878b0fca296f414) distinguish algebraic root structure from a physical transfer interpretation.
- [Swap-involution Sierpiński run rule](https://github.com/eliottcassidy2000/math/commit/a6e3357cb3b3aca9fddf5e8abdd62697a17f213b) motivates keeping named run boundaries and their exact conflict law.
- [Fibonacci lattice gas bridge](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) gives the transfer-matrix perspective; separating fixed k from increasing k supplies a legitimate scale limit.
Cross-repo searches on each-problem, abstract-structures, numerology and translations for k-nacci hard-core phase, multinacci runs and forbidden-run renewal returned no indexed hits. The earlier [one-feedback tournament pressure](https://github.com/eliottcassidy2000/each-problem/commit/e08ef55602d0894d716dde41a5edfb5934b6eacd) is a distinct large-order double scaling where a genuine occupancy crossover occurs. Here one should not assert the Bernoulli run law for actual Collatz parity trajectories or consecutive-prime Gilbreath tapes without an independent distribution theorem. No unrestricted conjecture is settled.
