# Entropy census extends the physical inverse first-shrink window past log₂ X

The [ordinary first-shrink target law](https://github.com/eliottcassidy2000/math/blob/de8acdd43a01933b1f90e1512cc75b232f243c61/research/ramanujan-collatz-inverse-quadratic-first-shrink-target-law.md) gives a quadratic Haar upper bound and a finite physical statement with discretization error 2^H/X. Keep the terminal odd count in that error, instead of charging an unrestricted binary tree.

Let X be a positive integer, R>1, and H a horizon. Put eps=(3/2)^H/X and r=R(1-eps)>1, as in the source. An actual positive ancestor x<=y/R at depth <=H for y in [X,2X) has a legal first multiplicative crossing of r by that depth. With p0=log_3 2, define q=p0+log_3(r)/H. When q stays in a fixed compact subinterval of (1/2,1), the physical estimate improves to

    fraction of targets <= r^(-2) + O(2^(H h2(q))/(X sqrt(H))),

where h2 denotes binary entropy. Indeed a crossing word of length h<=H has J/h >= p0+log_3(r)/h >= q. For each length h the number of words is bounded by the upper tail Sum_{j>=qh} binom(h,j). The consecutive term ratio is at most (1-q)/q<1, and Stirling at the first integer j>=qh gives O(2^(h h2(q))/sqrt(h)) uniformly for q in the prescribed compact interval (small h can be absorbed in the constant). The sum over h>H/2 is geometric with prefactor O(H^-1/2); h<=H/2 is exponentially smaller. Each cylinder costs at most one integer rounding error. Its main measure, with multiplicity, is covered by the same r^(-2) tilted stopped-word bound. No independence of cylinders is used.

For fixed R>1, this allows H=floor(c0 log₂ X), including the endpoint c0=1/h2(log_3 2)=1.0526808586..., with error O_R(1/sqrt(log X)) and eps=o(1). For moving R=X^rho, H=floor(c log₂ X), let q0=p0(1+rho/c). Whenever 1/2<q0<1, c<1/log₂(3/2) and

    c h2(q0) + 2rho <= 1,

the bound is (1+o(1)) X^(-2rho), including equality. Here H and q differ from their continuous formulas by O(1) and O(1/log X), respectively, so the sqrt(H) factor makes the endpoint a little-oh relative error. This estimate is finite-horizon only. It does not tighten the lower existence bound, settle cross-depth overlap, or prove anything about all positive seed orbits.

Three archived analogues:
- [Summed witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e): separate the price by layer before summing.
- [Penrose frontier and basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): first-entry stopping is not an unconstrained orbit census.
- [Binomial-column packing via Vandermonde](https://github.com/eliottcassidy2000/math/commit/528f6ed4fb5664f6f586e950a7aa064c4f1cfdc0): a numerical count of named candidates is not a bound on their spatial overlap. That same distinction separates the improved physical discretization here from the unresolved existence lower bound.
