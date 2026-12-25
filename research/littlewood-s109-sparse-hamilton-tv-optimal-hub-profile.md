# S109: optimal sparse comparison budgets for Hamilton total variation

[Archive S109](https://github.com/eliottcassidy2000/math/commit/209aa49a6a42d3e1e431ca21f12ebcc5930e573f) records TV=1/4 at n=3,4,5 but 477/2048 at n=6. Direct exact Hamilton path DP reproduces those fractions. The full-board read is not the only possible observer: which deterministic subset of comparisons maximizes the ability to distinguish a uniform tournament from one with a uniformly planted Hamilton path?

Let G be an undirected read graph with m edges on n sites, all named orientations observed. Under the uniform null let Z_G=E[H/EH|G's signs], the marginal planted likelihood ratio. Its TV is T(G)=E|Z_G-1|/2. There is a sharp asymptotic answer for m→∞ with m/n→alpha finite, including alpha=0. Surprisingly the exact four-edge optimum is NOT the star even though the star maximizes variance.

## Main result

Define c=min(1,1/alpha), with c=1 for alpha=0. Set w=(c,...,c,1-floor(1/c)c), dropping the final zero if necessary; take floor(1/c) copies of c. For independent standard normals N_i,
```
lim (n(n-1)/m) max_{G: |E|=m} T(G)
   = (1/2) E |sum_i w_i (N_i²-1)|.
```
Moreover a sequence is asymptotically optimal iff its sorted degree vector divided by m converges coordinatewise to w (zeros beyond its finite length). Thus for m=o(n), all but o(m) reads must hit a single hub. At m~alpha*n, the extremal asymptotic structure has floor(alpha) full hubs and one partial hub (when alpha<1, just one partial hub). The exact value at integer alpha=k>=1 is
```
n * max T(G) -> (1/2) E |chi²_k-k|
              = 2 k * f_(chi²_k)(k)
              = 2 (k/2)^(k/2) exp(-k/2)/Gamma(k/2).
```
For 0<alpha<=1 this is 2 alpha phi(1). This is TV, not squared distance or variance, not adaptive queries, and not a deterministic Hamilton maximum.

## Proof

Use the [universal read-graph wedge tail](https://github.com/eliottcassidy2000/each-problem/commit/c521d81c184a482c3033896943d450be36b36fb3) from transfer 554. For signed outward row sums s_v and degrees d_v, set
```
S= sum_v (s_v²-d_v)/2, W=sum_v binom(d_v,2).
Z_G-1 = -2S/(n)_2 + R,  ||R||_2=O(W/n^4).
```
The tail proof injects even-run Walsh supports of degree 2k into k-wedge sets; its squared shell bound is 4^k binom(W,k)/(n)_(2k)². W<=binom(m,2), as two distinct graph edges share at most one vertex. Thus T(G)=E|S|/(n)_2+O(m²/n^4) uniformly, and this error is o(m/n²) for our budgets.

Extract any subsequence with d_i/m→a_i for every fixed sorted index i. The heavy-degree mass satisfies sum a_i<=1: the first K degrees double-count only edges between those K sites, so their sum<=m+binom(K,2). Also a_i<=c. The latter is immediate from d_i<=min(m,n-1). The tail wedges from centers outside the first K are orthogonal sign monomials, with variance <=d_(K+1) m. Since d_(K+1)<=2m/(K+1), their contribution to S/m has L² norm at most sqrt(2/(K+1)). No Gaussian diffuse remainder survives at this budget scale.

Remove the at most binom(K,2) edges internal to the first K centers before taking each row sum. Their effect on (s_i²-d_i)/m tends to zero in L² for fixed K, since each removed contribution is bounded by K and the original row sum has L² norm sqrt(d_i). The remaining K rows depend on disjoint independent arc bits, hence the CLT gives
```
S/m => (1/2) sum_i a_i (N_i²-1).
```
Let K grow, using the tail estimate; uniform L² boundedness makes first absolute moments converge. This provides the complete subsequential TV limit in terms of the degree profile, not just a variance estimate.

For X=N²-1, the symmetric function F(a)=E|sum a_i X_i| is convex and increases under majorization. To see the latter directly, fix all but two weights with fixed sum and write their contribution as s(X+Y)/2+d(X-Y)/2. The expectation of the absolute value is even and convex in d by exchangeability, hence nondecreasing in |d|. It is strictly increasing whenever the two nonnegative weights have a positive sum and |d| increases: the joint density of X,Y is positive on (-1,infty)²; choose X>0, Y<0 with X+Y near zero and any remaining contribution in a neighborhood of zero. One can choose an open set where the two swapped contributions straddle the zero of the absolute-value function at a larger spread but not at the smaller, giving a strict increase (the same argument applies when the remaining sum is absent). Adding an independent positive-weight centered X strictly increases F by conditional Jensen, since the existing sum either vanishes or has support containing a neighborhood of zero and X has both signs. Hence among finite nonnegative weight vectors with sum<=1 and cap c the unique sorted maximizer is the packed vector w. The infinite case follows by truncation in L². If an infinite profile is not packed, there is either unused mass or a positive smaller weight that can be transferred to a nonsaturated larger weight, giving a strict increment while still below the packed upper bound. This proves uniqueness of the limiting profile.

For attainment, fill one full star with n-1 edges, then all remaining edges incident with the next hub, etc., with the final subset of the next star. For alpha=0 use m edges incident to a single common vertex. Fixed-size hub overlaps cost O(1), and o(n) budget changes do not affect the limit. Subsequence compactness plus strict uniqueness gives the iff stability claim. At integer k, the positive-part identity follows by integrating the gamma density: E[(chi²_k-k)_+]=2k f(k).

## Four-edge finite reversal

At any n>=5 compare a four-edge star versus a triangle with one pendant edge. Their W are 6 and 5 respectively. Neither admits an even-path support of 4 edges or two vertex-disjoint two-edge paths, so R=0 exactly. For the star S=(B²-4)/2 with B a sum of four fair signs; E|S|=3/2. For the triangle plus pendant, direct enumeration of 16 signings gives E|S|=2. Therefore T(star)=3/[2n(n-1)] but T(triangle+pendant)=2/[n(n-1)], a 4/3 improvement with strictly smaller chi-square divergence. The finite variance-optimal read can be strictly TV-suboptimal. (At n=4 the star is unavailable; the triangle-pendant formula still holds.) This does not contradict the growing-budget theorem.

## Verification

Direct Hamilton subset DP over all labeled tournaments of n=3..6 confirms the four archived TV fractions. Independently enumerated 1,308,171 graph/sign panels: all read graphs on n=2..6 having at most 7 edges, all their signings, evaluating S via outward row sum squares. Best E|S| by edge count on 6 sites (m=0 through 7) was 0,0,1,1.5,2,2.5,3,3.375; m=4 witness triangle plus pendant. Only S is compared in this wider census; higher Walsh degrees may occur for other graphs. Replay:
```
for G subset of edges(K_n), |G|<=7:
 for orientation of G:
  s_i = signed row sum
  add abs(sum_i s_i^2-2|G|)/2
 divide by 2^|G|
```
For the two displayed four-edge patterns there are no higher shells, so this is exact TV rather than just its leading term.

## Crosswalk

- [Balanced local time and size-biased signed lattice](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/05-knowledge/results/littlewood_rule30_ferrers_balanced_root_local_time_20261211.md): a first absolute moment determines the size-biased tilt, not merely its variance.
- [Hamilton height and marked jump geometry](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/05-knowledge/results/kaczynski_ferrers_hamilton_height_laws_and_marked_jump_geometry_20261211.md): the concentrated row is a different shape from the diffuse measure; here the degree profile determines the read.
- [Native versus comparison arc-flip mixing](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/05-knowledge/results/metagraph_arc_flip_gaussian_mixing_profile_20261210.md): TV optimizers depend on the actual observer and law.
- [Gauss's marked Clifford sign constraints](https://github.com/eliottcassidy2000/each-problem/commit/05237ec082a5789a1e28f7b63236442b2322464c) likewise give a feasibility measure distinct from raw rank; here the four-edge witness is a literal separation of chi-square and TV.
Search of each-problem and supporting atlas/numerology/translations did not identify this capped-TV optimizer. Open: finite exact optimization above four reads and adaptive read budgets. No general Chan–Pak, Collatz, or Hamilton extremum established.
