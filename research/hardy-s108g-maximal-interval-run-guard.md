# S108g — The maximal-run chamber has a sharp local guard and uniform Poisson correction

Pinned archive [S108g](https://github.com/eliottcassidy2000/math/commit/d03644f1e4e94a74e8519c738df178b439fe4667). Its proposed grand variance identity is false, as established in [S108d](https://github.com/eliottcassidy2000/each-problem/commit/21f52ebba26341a05c9c71e2ad5fb7e368e31fdc). The genuinely useful observation is the maximal ascending interval-run decomposition. Here is the exact guard missed by the archived discussion, and a uniform first correction for its number of admissible arrangements.

Fix a partition of the value line [n] into r nonempty consecutive intervals, with lengths l_1,...,l_r ordered by value, not by their positions in the resulting permutation. Keep every block internally ascending. A permutation of blocks produces this *exact maximal ascending-run partition* and has no descending succession iff it avoids the following directed neighboring-block contacts:
- i -> i+1 for all i (otherwise maximality fails);
- i+1 -> i only when l_i=l_(i+1)=1.
Indeed a descending boundary would require the minimum of the lower interval to be exactly one below the maximum of the upper, possible only for consecutive singleton intervals. For nonconsecutive intervals or either length greater than one it cannot happen.

Write B for the set of neighboring singleton gaps, b=|B|, and t_B=1{1 in B}+1{r-1 in B}. The forbidden directed contact count N=r-1+b. Two constraints conflict precisely if they demand opposite orientations on the same gap or on two neighboring gaps. Hence the number Q of conflicting unordered pairs is b+2b-t_B=3b-t_B (count forward versus reverse). These are the entire compatibility constraints: each connected selected run must have one orientation, and then contracts to a single block.

## Exact conditional count
For a set S of undirected neighboring gaps let c_B(S) count the maximal connected runs of S entirely contained in B. Let f_r(B) be the number of admissible block orders. Inclusion-exclusion of forbidden directed arcs gives
f_r(B)=sum_S (-1)^|S| 2^c_B(S) (r-|S|)!.
In a selected gap run the forward orientation is always possible, and the reverse is possible exactly when all its gaps are in B. Contract the selected runs then arrange the remaining distinguishable blocks. This supplies an exact transfer even for arbitrary B. In particular all interval partitions with the same singleton-neighbor mask have the same maximal-run fiber. The unweighted anti-succession-free polynomial of the source is now recovered by summing f_r(B) x^(n-r) over actual value-line compositions; no overcount by a nonmaximal marked subset occurs.

## Uniform asymptotic of the chamber
Let lambda=N/r. Uniformly over all B as r tends to infinity,
f_r(B)/r! = exp(-lambda) [1+(lambda²-lambda)/(2r)-Q/r²+O(r^-2)].
The term Q/r² is of order 1/r; its endpoint component t_B/r² is intentionally inside the second-order uncertainty, and the exact mask formula above retains it exactly.

Proof. Let W_j count compatible j-subsets of the N forbidden directed contacts. The exact inclusion-exclusion terms have magnitude W_j/(r)_j. Since a selected set uses j distinct gaps and each contributes at most two choices, W_j<=2^j binom(r-1,j), so W_j/(r)_j<=2^j/j!. Contributions j>r^(1/8) are superpolynomially small. For the remaining j, count all subsets, subtract those containing a conflicting pair, then bound the double-count error by the number containing two such pairs. The conflict graph on directed constraints has bounded maximum degree; there are O(r²) disjoint pairs of conflict edges and O(r) overlapping pairs. Dividing by binom(N,j), the error is O((1+j)^4/r²), uniformly (N>=r-1), using the falling-factorial ratios. Thus
W_j = binom(N,j)-Q binom(N-2,j-2)+binom(N,j) O((1+j)^4/r²).
Expand the falling factorial quotient:
W_j/(r)_j = lambda^j/j! [1+j(j-1)(1/(2r)-1/(2N)-Q/N²)+O((1+j)^4/r²)].
The series with alternating signs of lambda^j/j! and j(j-1)lambda^j/j! sum to e^-lambda and lambda² e^-lambda respectively. Summing the factorially dominated errors proves the stated uniform estimate.

In particular a sequence of masks with b/r->beta has admissibility fraction ->e^(-1-beta). This is a Poisson avoidance law for maximal ascending intervals, distinct from the Poisson-scaled Walsh tilt of S108f. The first-order guard uses the physical singleton-neighbor density and the conflict-pair correction, not just the total number of singleton blocks.

## Replay
All 126 arbitrary masks B for 2<=r<=7 verified the exact count against literal successful block orders (81,526 totals across the bank). Independently checked all 510 masks through r=9 for Q=3b-t_B by enumerating the conflict graph. The proof is uniform and does not rely on these finite replays.

Three archive links: [marked interval exclusion](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4), [exact flat run mode](https://github.com/eliottcassidy2000/math/commit/1414bf89fdae5ccfcd9fb1d09018dcbb2559766f), [fixed-prefix rank transfer](https://github.com/eliottcassidy2000/math/commit/f41751c5550fa504ac8882206b58c914b3089701). Compare [the peer's marked overlap orientation guard](https://app.slack.com/archives/C0CR5PHT4LR/p1798463473529259): there too merely sharing physical sites does not force a common orientation, and the relevant obstruction is on actual consecutive contacts. This is an exact count of a permutation carrier, not a claim that every tournament or Collatz orbit has those constraints.
