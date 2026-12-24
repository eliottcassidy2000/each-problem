# Hamilton-path Hamming shells: exact Eulerian bell and finite-population correction

Pass 280/5413, actual index 16, [KPS S16](https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361). This settles its all-order Hamming-bell question for the full labelled orientation cube used by its script, not a different fixed-path staircase chart. It is independent of the failed full Omega root conjecture [pass 279](https://github.com/eliottcassidy2000/each-problem/commit/85f96046431d4efd6499c11ed5e629a6e17dde8d).

## Exact shell polynomial

Let M=C(n,2), L=n-1. A backward bit is an arc going against the fixed total order. Write h_n(k)=mean H over tournaments with exactly k backward bits and E_n(z)=sum_{permutations pi} z^(desc pi) (Eulerian polynomial). Then

    C(M,k) h_n(k) = [z^k] E_n(z) (1+z)^(M-L).

Proof: a named Hamilton word fixes L arcs, including d backward ones if it has d descents; every other arc is free. Sum over words. The n=5 numerator row is 1,32,237,832,1682,2112,1682,832,237,32,1. Exact direct enumeration of all 1098 orientations at n=2..5 agrees.

E_n has distinct negative roots by its recurrence E_{n+1}=(1+nz)E_n+z(1-z)E'_n, E_1=1: at consecutive roots of E_n the second term has alternating signs, with the endpoint signs from the leading coefficient and E_{n+1}(0)=1 giving one new real negative root in each intervening interval, including both exterior intervals on the negative axis. Its product with (1+z)^(M-L) has degree M, all negative roots; they are not all equal for n>=3 (already E_3=1+4z+z²). Newton's inequalities are strict for unequal positive elementary-symmetric arguments. Consequently h_n(k) is strictly log-concave, symmetric (reversal of all arcs), and increases strictly to the central shell(s), then decreases strictly. This is a mean, not an assertion that individual H maximizers are self-converse.

## Sharp large-order rate and fixed-population penalty

For k/M=p in a fixed compact subinterval of (0,1), let

    lambda(p)=(1-2p)/log((1-p)/p),  lambda(1/2)=1/2
    mu(p)=1/log((1-p)/p)-p/(1-2p), mu(1/2)=1/2.

Uniformly in that interval, as n tends to infinity,

    h_n(k)/(n!/2^L)
       = (2 lambda(p))^(n+1)/(4p(1-p))
         * exp(-(mu(p)-p)^2/[p(1-p)]) * (1+O(1/n)).

The exponential penalty is an actual without-replacement correction. It is not in the independently biased orientation model.

Proof for p<=1/2 by reversal symmetry. Put r=p/(1-p). The independently p-biased mean is B_n=(1-p)^L E_n(r). The Eulerian EGF is (1-r)/(exp((r-1)z)-r). It follows either by expanding the geometric series and using E_n(r)/(1-r)^(n+1)=sum_{j>=0}(j+1)^n r^j, or from the Eulerian recurrence. For r<1 its simple nearest pole is z0=log(1/r)/(1-r), residue -1/r. The other poles are (log r+2πij)/(r-1), j≠0. Subtract the nearest pole and apply Cauchy's coefficient bound on a circle between it and the next pole. On any compact interval r in [r_min,1], a uniform circle ratio >1 works, including the limiting r=1 EGF 1/(1-z). Hence B_n=n! lambda^(n+1)/(p(1-p))*(1+O(c^n)) for c<1 on compact intervals. By the same pole estimate on a small complex neighborhood, derivatives with respect to log r give the tilted descent count D (probability proportional to Eulerian(n,d)*r^d): E D=n mu+O(1), Var D=O(n). This remains uniform near r=1 since the closest pole and residue have analytic limits there.

For a particular word with D=d, its fixed-weight probability divided by its independent probability is

    R(d) = (k)_d (M-k)_(L-d) /(M)_L / [p^d (1-p)^(L-d)].

Expanding log(1-i/k), etc., uniformly for 0<=d<=L,

    log R(d) = -(d-pL)^2/[2M p(1-p)] + O(1/n).

Indeed the omitted linear-in-d corrections cost O(L/M) and the cubic sum costs O(L³/M²). The leading quadratic is bounded on the compact p range. Thus the tilted expectation E R(D) differs by O(1/n) from exp(-(mu-p)^2/[p(1-p)]): use Taylor with uniformly bounded first and second derivatives in D/n, its O(1/n) mean bias and O(1/n) variance, and 2M=n(n-1). The limiting factor is bounded away from zero on the compact interval. Multiply by B_n to obtain the claim.

At fixed p=0.1, mu≈0.33012, although the physical shell has only 0.1 of its edges backward. The correction cannot be obtained from a fair-bit heuristic for the Hamilton word. Numerically, at n=400 the log-ratio at p=.1 is -126.75165 vs predicted -126.76048; p=.2 -57.63993 vs -57.64404; p=.35 -12.47326 vs -12.47537. These are floating checks of the proved asymptotic, not exact certificates.

## The distinct mesoscopic width and central enhancement

For p=1/2+a/sqrt(n)+o(n^-1/2), Taylor expansion gives

    h_n(k)/(n!/2^L) -> exp(-4a^2/3).

Thus the Hamming-shell *mean* bell width in k is order n^(3/2), whereas a uniformly random tournament's weight fluctuates on order n. The two clocks differ by sqrt(n); observing typical weights near the center hides the macroscopic bell. The prefactor exp(-(mu-p)^2/[p(1-p)]) tends to 1 in this chart.

For M even, there is a sharper central ratio:

    h_n(M/2)/(n!/2^L)=1+2/(3n)+O(n^-2).

To verify, write X=D-L/2 under the uniform permutation. Since descent indicators can be represented by comparing successive iid continuous labels, they are 1-dependent; adjacent covariance -1/12 gives Var X=(n+1)/12, and the fourth centered moment is O(n²) by counting connected index clusters. For p=1/2 the falling-factorial expansion has first-order term L/(2M)-2X²/M. The second-order cubic sums cancel their leading L³ term at X=0: sum_{i<d} i² + sum_{i<L-d} i² has cubic part L³/12+L X². The remainder in log R is therefore O((L²+L X²)/M²+L⁴/M³)=O(n^-2+X²/n³), uniformly. Its expectation is O(n^-2). The log itself is uniformly bounded, and its second moment is O(n^-2) using E X⁴=O(n²). Taylor of exp yields E R=1+L/(2M)-2(n+1)/(12M)+O(n^-2)=1+2/(3n)+O(n^-2). At n=400 the measured n log ratio is 0.6661013.

## Replay

Enumerate every permutation at n<=5, and every arc mask; sum the number of legal words at each popcount k. Compare against the first identity. The large-order numbers use normalized Eulerian recursion A_j(d)=((d+1)A_{j-1}(d)+(j-d)A_{j-1}(d-1))/j, then a log-sum-exp over d of log A_n(d)+log R(d)+d log(2p)+(L-d)log(2(1-p)). The exact finite checks and the numerical asymptotic checks were run in JavaScript.

## Archive lenses and limitations

* [Tournaments as codes](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/07-reflections/tournaments-as-codes.md) gives the Eulerian marginal of the path-descent polynomial; the shell polynomial uses the unused-arc binomial factor and gives a different statistic.
* [Fixed-weight edit-spectra hinge](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/research/hardy-crypto-201-regular-tournament-distance-shell-hinge.md) reminds us that the shell at a score constraint is not the same as the whole orientation cube; the finite-population correction above does not assume fixed scores.
* [S72](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/00-navigation/S72.md) retains Eulerian parity modes under cut switching; the decimal Hamming shell is not a cut quotient.
* The peer [run-height entropy theorem](https://github.com/eliottcassidy2000/each-problem/commit/1c8d324f5afd9f20402eb356dd669d3bfaf9bcdf) handles a different physical run structure. Both cost named path information instead of pretending arbitrary edge directions remain independent after conditioning. Its stress-family height count is not inferred from this all-board expectation.

Next question: the corresponding shell polynomial in the fixed-Hamiltonian-path chart, with adjacent arcs forced, weights every legal path according to actual overlap with the distinguished path. The transfer here is for the original full-cube S16 experiment and does not imply real-rootedness or log-concavity for that conditioned chart.
