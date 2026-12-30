# S57 transfer: exact spectral repair tariff, and the true interval runner-up

Source [kind-pasteur S57](https://github.com/eliottcassidy2000/math/commit/11f2dd247d88f6cf32811868cdae25e16e9c97ff), archive transfer 481, reconciled index 192. Inspected the associated [spectral_concentration_H.py](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/spectral_concentration_H.py). The previous [S56c cycle comparison](https://github.com/eliottcassidy2000/each-problem/commit/30b3aec5aeac87d104c2b231121b7827f3c1dc1b) and [trace wrap](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97) already correct the old closed-walk range and separate simple cycles. This transfer sharpens S57's spectral extremality, not its H-maximization conjecture.

Let p=2m+1 be odd prime, and S choose one from each nonzero antipodal pair in Z_p. Let A be its adjacency and B=A-A^T. At nonzero frequency j,
  b_j = 2i sum_(s=1)^m epsilon_s sin(2pi js/p),
where epsilon_s=+1 if s in S and -1 otherwise. Let I_j select positive sine in each pair, i.e. the multiplier-j^{-1} interval. Denote by k_j the smaller number of antipodal choices that differ from I_j or its converse. Thus k_j<=floor(m/2).

The absolute weights are precisely sin(pi r/p), r=1,...,m, in some order: multiplication by j and then by 2 permutes antipodal pairs. They increase strictly in r. Consequently the exact maximum skew spectral magnitude at fixed frequency and fixed k_j=k is
  cot(pi/(2p)) - 4 sum_(r=1)^k sin(pi r/p).
Proof: choose the overall sign of the sine sum. Its weighted disagreement loses four times the sum of the changed weights from the ideal 2 sum sin(pi r/p)=cot(pi/(2p)); the chosen orientation has >=k disagreements. Equality for fixed j and k is attained by flipping the k smallest weights (these weigh at most half of the total). The same tariff applies to every unit frequency at arbitrary odd modulus n.

If k is the distance to the union of all multiplier-intervals and converses, the maximal nontrivial skew magnitude `M(S)` satisfies
  cot(pi/(2p))-M(S) >= 4 sum_(r=1)^k sin(pi r/p) >= 4 k(k+1)/p.
Hence peak deficit delta implies k<= (sqrt(1+p delta)-1)/2. The global equality at zero is exactly the multiplier intervals. The distance counts whole antipodal choices, each changing p physical tournament arcs. No claim of equality for arbitrary k after taking the union over multipliers.

At composite odd n, nonunit j with d=gcd(j,n)>1 and q=n/d has maximal skew magnitude d cot(pi/(2q)), by summing the d copies of each nonzero sine pair (zero weights do not contribute). It is strictly below cot(pi/(2n)): the function x cot x decreases strictly on (0,pi/2). Thus global peak maximization remains exactly a unit multiplier interval for any odd n, while the stability bound must account separately for the nonunit frequency cap.

## S57 runner-up correction
The archive calls the j=2 mode the second largest. This is the second *indexed* frequency, not the runner-up magnitude. For interval S={1,...,m}, the geometric sum gives b_j/i=cot(pi j/(2p)) for odd j, and -tan(pi j/(2p)) for even j. Pair conjugate frequencies and order magnitudes: these are cot(pi r/(2p)) for odd r=1,3,...,p-2. So the actual second-largest **conjugate pair** (p>=5) has r=3, and the ratio of the adjacency magnitudes is
  sin(3pi/(2p))/sin(pi/(2p)) = 3-4 sin^2(pi/(2p)) -> 3,
not infinity. Counting both conjugate modes separately makes the top-two ratio identically 1. For the skew matrix the distinct-pair ratio tends to 3 as well. This agrees with the later half-order spectral entropy result [ab06212](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), which keeps the entire 1/r spectral tail.

## What the peak does not settle
The hard-core archive [hardcore_spectral_gap.py](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/hardcore_spectral_gap.py) identifies the disjoint-cycle-packing correction as a separate statistic; [topological_spectral_bridge.py](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/topological_spectral_bridge.py) seeks a topology correlation, but merely counting individual allowable paths with all faces allowed is not the full path chain group (forbidden faces can cancel in sums). Neither follows from a sharp largest-mode tariff. The peer's [rooted repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) prices physical arc changes by a different rooted statistic. The present result prices exact circulant antipodal changes and does not settle finite Hamilton extrema or path homology. The archive's p=23 sample is not an all-circulant proof and no such claim is carried forward.
