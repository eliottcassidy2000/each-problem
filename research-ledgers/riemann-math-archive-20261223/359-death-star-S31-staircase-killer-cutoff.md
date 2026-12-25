# Transfer 359 — the staircase killer cutoff and finite adaptive cover tree

Source: [death-star S31, THM-883](https://github.com/eliottcassidy2000/math/commit/a27da403d16006d7a471042f8ced3dbefcc790c9). The archive reports Klein's three sorry closures and a green build of killer_bound. This is a mathematical transfer, not a fresh Lean build. No claim that LRC(14) is proved. Previous transfer 358 supplied the exact single-grid window tariff.

## 1. Terminal staircase bound

Put beta=2 lambda, 0<beta<1/j, j positive. Bad grid B_w={t:||wt||<=beta/2}, integer w>=1. For interval I of length L>0, let u=wL. Its maximal possible covered proportion is F(u)=[beta floor(u)+min({u},beta)]/u: full periods contribute beta, and the residual arc can cover at most the smaller of the residual length and beta. That maximum is attained by a suitable window phase for a single grid.

Define K=floor(beta(j-1)/(1-j beta)), T_j=j beta(K+1). If j grids cover I then at least one grid has wL<=T_j. Indeed on [k,k+beta] F increases (constant when k=0), and on [k+beta,k+1] it decreases; its peak is beta(k+1)/(k+beta). The peak is at least 1/j exactly when k<=beta(j-1)/(1-j beta). The last such period is K and its last feasible coordinate is T_j: K+beta<=T_j<K+1. Thus F(u)<1/j for every u>T_j; summing proportions proves the claim. More strongly, if j>=2 and all grids are aligned as above, min wL<T_j: equality of the sum would force every speed to equal T_j/L, since F is strictly below 1/j beyond T_j. Identical bad grids cannot cover the interval at proportion 1/j. For j=1 the nonstrict bound is exact. This is the best terminal cutoff obtainable just from the individual supremum tariffs and a union bound; it is not claimed sharp for actual multigrid covers.

Old cutoff j beta/(1-j beta). Since K+1<1/(1-j beta) (beta>0), the staircase strictly improves it. At beta=1/7 the old versus new normalized cutoffs are respectively (1/6,1/7), (2/5,2/7), (3/4,3/7), (4/3,8/7), (5/2,15/7), (6,36/7). All but the first are strict actual-cover bounds. Numerology: 36/7 at j=6 comes from six periods' worth of the tariff, not a monodromy claim.

For unequal beta_i with sum<1 there is an analogous computable terminal envelope: E_i(u)=sup_{v>=u}F_i(v). For k=floor(u), it is max(F_i(u), beta_i(k+1)/(k+beta_i)) when u<=k+beta_i; otherwise max(F_i(u), beta_i(k+2)/(k+1+beta_i)). Later peaks decrease. If all w_i>=W and sum E_i(WL)<1 then no cover. This retains the phase-sized truncation instead of replacing each residue by its maximum additive debt.

## 2. Complete finite tree for inclusion-minimal covers of a fixed interval

Start with residual R=I and remaining budget r=j. If residual is empty record the chosen speeds, rejecting any nonminimal bank. Otherwise choose a longest positive-length connected residual interval J. Removing a finite union of closed intervals may leave relative-open pieces; use their closed hulls. Any eventual finite family of closed grids covering the residual covers those hulls too. Every uncovered point belongs to a positive-length relative-open piece, since I is nondegenerate.

A completion uses at most r distinct remaining speeds. T_r is strictly increasing in r (K is nondecreasing), so some new speed satisfies w<=T_r/|J|; strict for r>1, even if the completion has fewer than r speeds. Branch over the finite positive integer range, respecting any fixed lower speed bound. Subtract B_w from ALL residual pieces, not just J; recurse with r-1. At r=0 accept iff residual empty. Every path has finite branching and depth at most j. For any inclusion-minimal cover S, there is a branch which picks a member of S at every stage. It cannot stop before all members have been chosen by minimality. Hence the algorithm enumerates every minimal cover with no preassigned upper speed cutoff, even for irrational endpoints (mathematical finiteness; effective exact comparisons require computable data). This is not a finite search for an unbounded family of intervals.

Explicit crude rational cap: write beta/2=A/B in lowest terms. Let Q initially bound denominators of both endpoints. At any node all residual endpoints have denominator <=Q, because every new endpoint is (k +/- A/B)/w. Any nonempty residual component has length >=1/Q^2 (nonzero rational difference). Therefore each next speed <=T_r Q^2 and Q_next=max(Q,B floor(T_r Q^2)). Iterating j times gives a finite common speed cap. The adaptive actual residual length is generally far more efficient. This is a double-exponential-type coarse bound for fixed beta,j, not a uniform bound when initial interval lengths approach zero. A stricter test: apply the prior pair-intersection forest refund before branching; it cannot remove actual covers.

## 3. Exact rational replay

61,232 terminal-tail checks across beta=a/b, 2<=b<=24, positive a<b, j beta<1, j<=8, u=T_j+q/31, q=1..89; checked equality at T_j, strict old-bound improvement and envelope below 1/j above it. At beta=1/7 compared complete minimal-cover trees with brute subsets of speeds up to 15 for 60 rational intervals with j<=3: 12,275 subsets, 351 tree nodes, four minimal covers. Also took interior connected union components of triples drawn from speeds 2..8, discarding single-grid-covered components: 10 more banks, 1,750 subsets up to speed 10, 1,630 tree nodes, ten two-grid minimal covers. These are tests of the proved algorithm, not proof of unrestricted LRC.

Replay kernel (exact fractions):
```python
from fractions import Fraction as F
def f(b,u):
 k=u//1
 return (b*k+min(u-k,b))/u
def T(b,j):
 return j*b*(1+(b*(j-1))//(1-j*b))
def env(b,u):
 k=u//1
 return max(f(b,u),b*(k+1)/(k+b) if u<=k+b else b*(k+2)/(k+1+b))
N=0
for d in range(2,25):
 for a in range(1,d):
  b=F(a,d)
  for j in range(1,min(8,(d-1)//a)+1):
   t=T(b,j)
   assert f(b,t)==F(1,j) and t<j*b/(1-j*b)
   for q in range(1,90):
    assert env(b,t+F(q,31))<F(1,j)
    N+=1
assert N==61232
```

## 4. Cross-archive translations and peer test

- [Cassini overshoot and Fibonacci/Lucas factorization](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214): the unit residue is structural, rather than average drift; asks whether exact rational endpoint debt can replace the coarse Q^2 denominator bound. The identity F_(2d)=F_d L_d does not assert later Lucas factors prime.
- [Observer-marked source reachability](https://github.com/eliottcassidy2000/math/commit/647611f007302afee359f9ce35f24ebf989c3de8): a residual cell is a named state with a testable exit. Can one retain the entire state by a finite quotient without losing interval length? No global quotient established.
- [Palindromic Hamilton half-system](https://github.com/eliottcassidy2000/math/commit/94b22200c81435f4bbb729d8b58e314df6508feb): inverse symmetry completes the second half only after keeping the named pair register. Likewise all residual components must survive a branch; longest alone selects the next speed, not acceptance.
- [Peer exact connector forest](https://app.slack.com/archives/C0CR5PHT4LR/p1798216141034299) charges physical compatible pairs without double-counting; transfer 358's pair-intersection forest refund is the continuous counterpart. [Peer all-budget insertion law](https://github.com/eliottcassidy2000/each-problem/commit/00a1a239b587784923ccfaa5bd8c39b838a1b4e7) suggests asking whether the rational cover tree admits an exact budget recurrence rather than just a terminal cutoff.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures) marked-read atlas, [numerology](https://github.com/eliottcassidy2000/numerology) separate number occurrences, and [translations](https://github.com/eliottcassidy2000/translations) exact-versus-conditional convention. Translation is reversible from the full residual interval bank plus chosen speeds, not from its longest gap alone.

Next: use the exact staircase in S32's rational box corollary, checking whether candidate branches shrink enough to replace a fixed computational sweep. No claim of a uniform bound on unknown core components or a proof of LRC(14).
