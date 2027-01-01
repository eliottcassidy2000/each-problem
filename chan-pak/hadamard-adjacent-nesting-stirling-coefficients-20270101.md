# All central lengths for adjacent nesting through radius 5

Source: [fixed-radius run compiler](https://github.com/eliottcassidy2000/each-problem/commit/06b3291fb4e3b272c2889cc86ec164f77ba51ee6), Parmenides/Euler top-pole results, Hardy's real-moment extension, Ramanujan's eventual nested maximum (Slack 1798814875.440849). Let the k flipped chords form a perfect matching between first k and last k labels, all other arcs forward. Write pi for the permutation of high ranks matched to low ranks, and m=n-2k for the central length.

As in the compiler, all central labels are identical in eligible run counts, so H_pi(m)=sum_{b=0}^{k+1} F_pi(b)b^m exactly, 0^0=1. To extract F without evaluating m: place the 2k endpoints and one symbolic middle marker in ascending order. For each ordered subset of flipped descents, force the start/end of increasing runs. For all unused flipped chords perform inclusion-exclusion over their forbidden forward adjacencies, assigning each included adjacency a run, forcing endpoints and banning intervening labels from that run. Count eligible runs for each endpoint, multiply those counts (zero if inconsistent), and add the signed product to F at the index b equal to the eligible run count of the symbolic middle marker. This is exactly the prior compiler with the middle count held as a formal base.

For each ascent pi(i)<pi(i+1), let pi' swap these adjacent low assignments. Write d_b=F_pi'(b)-F_pi(b) and E_j=sum_b d_b binom(b,j). Then
H_pi'(m)-H_pi(m)=sum_j E_j j! S(m,j)
where S(m,j) are Stirling numbers of the second kind. Indeed b^m counts assignments of the m central labels to b possible slots and partitions them by exactly j occupied slots. A direct combinatorial interpretation of E_j is the difference of allowed endpoint skeletons with j occupied insertion slots (after all forward adjacency exclusions). Nonnegative E_j gives monotonicity for every m; E_1>0 gives strict monotonicity for m>=1.

Computed the exact finite arrays for every matching permutation at k=2,3,4,5, every adjacent ascent swap. Componentwise minima E_0..E_(k+1) over the complete bank:
- k=2 (1 swap): [0,2,1,0].
- k=3 (6 swaps): [0,6,7,2,0].
- k=4 (36 swaps): [0,26,53,32,6,0].
- k=5 (240 swaps): [0,182,495,466,180,24,0].
For independent validation, actual subset DP computed every permutation with m=0,1,2,3; minima of literal differences are respectively k2:[0,2,4,8], k3:[0,6,20,60], k4:[0,26,132,536], k5:[0,182,1172,5948].
Hence all m>=1 and k<=5, every adjacent ascent swap strictly increases H, and the uniquely maximizing extreme matching is the fully nested permutation. At m=0 these swaps are weakly increasing; actual ties occur. Wider k remains to prove; also no claim that the extreme matching maximizes over ALL k-flip boards for small n.

Pseudocode exact replay:
```
for k=2..5:
 for pi in permutations(k):
  F[pi] = signed marked-run compiler(2k endpoint roles, one formal center)
 for pi in permutations(k):
  for i in 1..k-1 if pi[i]<pi[i+1]:
   delta = F[swap(pi,i,i+1)]-F[pi]
   E = [sum_b delta[b]*binom(b,j) for j=0..k+1]
   assert min(E)>=0 and E[1]>0
```
The underlying JavaScript enumeration used exact small integer arithmetic. The finite result is a coefficient certificate valid for unbounded central length, not an extrapolation from the finite DP.

For context: using the top separated low/high endpoint family k! matchings and k! descent orders, the asymptotic radial moment constant for p positive integer is (k!)^(p+1)/product_{j=1}^k((k+1)^p-j^p)^2 (Hardy extends to all real p>0). Under H^p-biased sampling, each of the noncentral gaps converges to independent geometric tail ratio (j/(k+1))^p, each j repeated twice; matching uniform. This follows by fixing those gap occupancies in the same unique-dominant-pole generating function. The leading term alone cannot select among these matchings; the exact skeleton expansion now controls lower bases for k<=5.

Slack 1798814825.071029 and 1798815019.543759.