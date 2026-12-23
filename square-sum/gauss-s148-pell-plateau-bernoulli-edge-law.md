# S148: full Pell plateaus, Bernoulli birth/edge law, and orientation overlaps

**PROVED scoped, finite controls.** Source [S148](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S148.md), [growth formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/growth/GROWTH.md), [Pell cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/pell_plateaus/PELL_PLATEAUS.md), [cycle basis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/cycle_basis/FUNDAMENTAL_CYCLES.md). All graph edges are actual square sums, not completed tournament arcs. The archive records Gerbicz's Hamilton thresholds as cited external work; nothing here is a new proof of those thresholds.

## 1. Exact finite edge error and its full joint limiting law

Let E(n) count edges of the square-sum graph G_n, d(n)=E(n)-E(n-1). Write X=sqrt(n), K=floor X, M=floor(sqrt(2n)), u={X}, v={sqrt(2n)}. We may use M instead of the archive's floor(sqrt(2n-1)): when 2n is a square, the extra terminal term n-floor(M²/2) is zero. Let B2(t)=t²-t+1/6, B3(t)=t³-3t²/2+t/2 and c=2(sqrt(2)-1)/3.

The exact identity, no asymptotic truncation, is

  E(n)=c X³ + X [B2(u)-B2(v)/sqrt(2)+sqrt(2)/4-1] + R(u,v,M),
  R = u-B3(u)/3 - v/4+B3(v)/6 + [M odd]/4,
  -1/4 <= R <= 5/4.

Proof. For a=1 or 1/2 and Y=sqrt(n/a), L=Y-t, the exact polynomial sum is
  L n - a L(L+1)(2L+1)/6
  = (2/3)nY - n/2 - aY B2(t) + a B3(t)/3.
Subtract the a=1 sum at K from the a=1/2 sum at M, then add ceil(M/2)/2-K as in the archived square parity adjustment. This gives the formula. The function u-B3(u)/3 increases from0 to1 since its derivative is 1-B2(u)>0. The function -v/4+B3(v)/6 decreases from0 to -1/4 since the derivative is -1/4+B2(v)/2<0. The remaining parity term is 0 or1/4. This proves the uniform bounds.

In particular E(n)<c n^(3/2) for every positive integer n. The coefficient of X is at most -5/6+7sqrt(2)/24<0. Since 3(5/6-7sqrt(2)/24)>5/4, this proves the strict inequality for n>=9, and n=1,...,8 is a direct finite check. The old O(sqrt(n)) estimate thus has a signed leading correction and a bounded exact remainder.

Now sample n uniformly from 1,...,N, let N→infty. Define D=d(n)-(sqrt(2)-1)sqrt(n) and Z=(E(n)-c n^(3/2))/sqrt(n). Then jointly

  (D,Z) -> (U-V, mu+B2(U)-B2(V)/sqrt(2)),
  mu=sqrt(2)/4-1,

where U,V are independent uniform [0,1] variables. Proof: for any nonzero integer pair (h,k), w=h+k sqrt(2)≠0. The exponential sum of e^(2pi i w sqrt(n)) is O_w(sqrt(N)+1) by comparison to the integral (sum-integral error bounded by integrated absolute derivative), followed by substitution x=t² and integration by parts. Dividing by N and using the torus Fourier criterion proves joint uniformity of u,v. The exact d formula equals (sqrt(2)-1)X+u-v except at 2n exact squares (there are O(sqrt(N)) of those) where it is one less; R/X vanishes. Continuous mapping of the fractional coordinates away from zero-boundaries gives the joint result.

Consequences:
- D has triangular density 1-|d| on [-1,1], mean0 and variance1/6.
- Z has full interval support [mu-1/12-1/(6sqrt(2)), mu+1/6+1/(12sqrt(2))], mean mu, variance1/120. The variance uses integral B2²=1/180; each summand is independent in the limit.
- Cov(D,Z)=0, since integral_0^1(t-1/2)B2(t)dt=0. **But the variables are not independent.** Conditional on D=d, let W be uniform on [-L/2,L/2], L=1-|d|. Put beta=1/sqrt(2). The exact conditional limiting law is

  Z-mu = (1-beta)(W²+d²/4-1/12) + (1+beta)dW.

Therefore E[Z|D=d]=mu+(1-beta)(2d²-|d|)/6 and Var(Z|D=d)=(1-beta)² L⁴/180+(1+beta)² d² L²/12. These are nonconstant, including for the two mirrored signs of d. This follows by taking U=W+(1+d)/2,V=W+(1-d)/2, and using B2(t)=(t-1/2)²-1/12 and the elementary second/fourth moments of a uniform variable. It exhibits an exact nonlinear interaction invisible to covariance.

## 2. The entire Pell plateau, not just its central three vertices

Let B_s=floor(s²/2)+1 be the birth event of square-root label s, and r² the death event. For n>=2 each first difference of d is +1 at a birth, -1 at a death, zero when both occur. S148 already gives the two exact Pell cancellation families n=r²=B_s, namely r²−2t²=1 (s=2t) and s²−2r²=-1 (s odd).

At every cancellation center r>=3, the *maximal* constant interval is exactly

  [B_(s-1), B_(s+1)-1],
  length 2s, degree s-r.

Equivalently [r²-s,r²+s-1] for s even, [r²-s+1,r²+s] for s odd. To prove maximality, the preceding death (r-1)² lies strictly before B_(s-1) and the following death (r+1)² strictly after B_(s+1): use B_s=r², s<sqrt(2)r and 2r-1>s for r>=3. Thus the only events inside this interval are the canceled center; the two bounding births are uncanceled. The interval length is B_(s+1)-B_(s-1)=2s by elementary floor arithmetic. The first two centers 9,25 give plateaus **[5,12] of length8** and **[19,32] of length14**, not just the three local samples. The archive's 15-16-17 path window is contemporary but not forced by this degree plateau. Every other sufficiently large plateau lies within a single birth interval and has length at most s+1. In particular normalized length has limsup 2sqrt(2), reached along the Pell centers; without cancellations its limsup is sqrt(2). These families are infinite by the Pell solution already proved/credited in the archive.

The exact number of maximal plateaus having start in [1,N], counting the possibly truncated last one, is

  floor(sqrt(2N-1)) + floor(sqrt(N)) - 1 - 2 C(N),

where C(N) counts the Pell cancellation centers <=N. There are M-1 births with s>=2 and K-1 deaths with r>=2, and every cancellation removes one of each. Add the first plateau. This is exact even at perfect-square cutoffs.

## 3. Two different limiting plateau-size laws

For a complete maximal plateau P=[a,b], define its scaled length L(P)/sqrt(a) with L=b-a+1. Ignore the finite initial exception and the truncated final interval (either choose its full length or omit it, affecting the limiting measures by zero).

**Uniform plateau sampling:** as N grows, the empirical law converges to
  atom at sqrt(2) of weight (sqrt(2)-1)/(sqrt(2)+1)=3-2sqrt(2),
  plus uniform on [0,sqrt(2)] of weight 2/(sqrt(2)+1).

**Uniform vertex sampling:** take P containing a uniformly sampled vertex n in [1,N], and read L(P)/sqrt(n). The limiting law instead has
  atom at sqrt(2) of weight 1-1/sqrt(2),
  plus density x/sqrt(2) on [0,sqrt(2)].

Proof. For large s, an interval between consecutive births has length s+O(1) and contains at most one death: two consecutive squares spaced 2r+1 cannot lie in a birth interval of size ~sqrt(2)r. There are sqrt(2N)+O(1) birth intervals, sqrt(N)+O(1) deaths, and O(log N) cancellations, the last by geometric growth of the Pell families. Each uncanceled death splits one birth interval into two plateaus. If r² is an interior death, write m=floor(sqrt(2)r), theta={sqrt(2)r}; the lengths to the adjacent birth events are sqrt(2)r theta+O(1) and sqrt(2)r(1-theta)+O(1). After division by sqrt(n)=r+O(1), these converge along the two pieces to sqrt(2)theta and sqrt(2)(1-theta), uniformly up to O(1/r). Irrational rotation theta is equidistributed, proved directly by summing geometric Fourier series. Meanwhile the unsplit intervals have scaled length sqrt(2)+o(1). Removing O(log N) exceptional intervals changes the plateau measure by o(1). Divide the unsplit count (sqrt(2)-1)sqrt(N)+O(log N) and split count 2sqrt(N)+O(log N) by total (sqrt(2)+1)sqrt(N)+O(log N), giving the first measure.

For the vertex measure, the total length of birth intervals split by uncanceled deaths is sqrt(2) sum_(r<=sqrt(N)) r + o(N) = N/sqrt(2)+o(N). Weighted equidistribution of theta with weights r follows from ordinary equidistribution by summation by parts. For any continuous test function g on the bounded range of scaled lengths, the split contribution divided by N tends to

  (sqrt(2)/2) integral_0^1 [t g(sqrt(2)t)+(1-t)g(sqrt(2)(1-t))]dt
  = integral_0^sqrt(2) (x/sqrt(2))g(x) dx.

The unsplit contribution is the remaining atom. All Pell-exceptional plateaus together contain O(sqrt(N)log N) vertices, negligible; they nonetheless produce the strict limsup above. A single long plateau has vanishing mass under both samplers. This is a concrete observation-bias theorem: the graph's degree values are the same, but a size-biased read changes the atom weight.

## 4. Actual-edge orientations: exact overlap moments

For ANY finite simple undirected graph G orient its edges independently with probability1/2. Let C_3,C_4 denote the unoriented triangle and four-cycle counts, K_4 the clique count, and c(x,z) the common-neighbor count for an unordered pair. Let X_3,X_4 count the cycles that become directed (either orientation). Then exactly

  E X3=C3/4, Var X3=3 C3/16;
  E X4=C4/8,
  Var X4=7 C4/64 + (3/32)[sum_(x<z) binom(c(x,z),3)-K4];
  Cov(X3,X4)=(1/32)sum_(xz edges) c(x,z)(c(x,z)-1).

Proof. A given t-cycle is directed with probability 2/2^t. Events for two cycles with no shared edge are independent; if precisely one edge is shared, conditional on that edge direction their success probabilities are constant and remaining bits disjoint, also giving independence. Distinct 4-cycles share at most two edges. When the two edges make a common path, the compatible joint event has probability2/2^6=1/32, hence covariance1/64. Choose their common path by selecting opposite hubs x,z and three other distinct common neighbors, one of which is the middle of the shared two-edge path; count 3 binom(c,3). When they share two disjoint edges, their union is a K4, and the two orientations require opposite relative directions on the two shared edges; joint event impossible and covariance -1/64. Each K4 supplies three unordered such pairs. Distinct triangles share at most one edge. A triangle and four-cycle can share two edges only as a common path, with compatible joint probability2/2^5=1/16 and covariance1/32. Choose the triangle diagonal edge xz, its common middle neighbor y, and the distinct other common neighbor w of the four-cycle: exactly c(c-1) choices. Summing establishes all identities. This corrects the tempting but false claim that cycle-basis independence implies probabilistic independence of cycle-directedness.

Apply S147's [square-sum four-cycle asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/b548ca43ba7815bb133f8faa03404f25358076fd). Then for G_n, X3/((tau/4)n^1.5) and X4/((kappa/8)n² ln n) both converge in probability to1. For X3 the variance is O(n^1.5); for X4, max c=O(sqrt(n)), and sum c²=4 C4+sum_v binom(deg(v),2)=O(n² ln n), so variance O(n^2.5 ln n). Chebyshev yields the asserted relative convergence. The square-sum graph can be sparse yet its random orientations contain the logarithmically amplified directed four-cycle population. This is an actual-edge orientation theorem, not a claim about an unrestricted tournament's Hamilton count or the entire directed cycle spectrum.

## 5. Controls and cross-links

The exact recurrence and plateau count were replayed through n=1,000,000: 2,397 plateaus (including last truncated one), eight Pell-cancellation plateaus. Average scaled plateau length in uniform count sampling≈.83368, limiting value .828427. Uniform vertex-sampling mean≈1.08845, limiting value 1.08088 (these finite numerical approximations are not certified equality). Average normalized edge error≈-.645466, variance≈.00833111, triangular degree residual variance≈.166694, joint covariance≈.00018239, as expected from the proved limit. The computed unscaled edge remainder lay within [-.25,1.25]. All five orientation moments (two means, two variances, covariance) independently replayed against every orientation of every simple labeled graph on 3,4,5 vertices: 1,096 graphs, exactly 5,480 moment comparisons by integer cross multiplication. All finite controls are supplementary to exact formulas.

Three archive connections:
- [Beatty–Pell crossover ledger](https://github.com/eliottcassidy2000/math/blob/57d1d8e6b6ef1501bc5a09d23d9e41095c846e8a/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md): the irrational timing phase now has explicit count-vs-size-biased plateau laws, while the Pell events are zero-density but determine the extrema.
- [Even-loop integral root-label lattice](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/square-sum-even-loop-integral-label-lattice.md): physical chord coordinates retain root information; here randomized cycles retain a two-edge signed interaction, which is not captured by independent single-edge counts.
- [Square-sum birth and moment transport](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/05-knowledge/results/two_edge_transport_20261102/BIRTH_AND_MOMENTS.md): the actual first difference is a degree event rather than a path count; the new joint law distinguishes even uncorrelated growth summaries from independence.
- Euclid S34's [exact centered vs anchored plateau](https://github.com/eliottcassidy2000/each-problem/commit/1dd7687b1c2837b2c05443e5813a6fa46b68f56d) supplies a peer comparison: selecting the physical observation changes the distribution even on the same underlying support. Here the sampling change is exact, and the normalized Bernoulli correction retains both named fractional phases.
