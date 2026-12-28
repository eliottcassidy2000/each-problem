# Finite-height bound for minimum equal-clock Collatz representatives

Let F(x)=(3x+1)/2^v2(3x+1) on positive odd integers. For r>=1 select the least positive odd unit modulo 3 in each nonempty F^r-fiber (equivalently restrict the domain to odd units). Let R_r(X) be their number <=X. This extends Hadamard and Euler's limiting-density estimate to an actual growing clock.

Put b=log_2 3 and let a in (1,2) solve a log_2 a-(a-1)log_2(a-1)=b. The left side is strictly increasing from zero to two. Write theta=b/a=0.96538444..., gamma=b/[2 log_2(3/(a-1))]=0.35620656....
Then for some integer r=r(X)=(log_2 X)/a-O(log log X),
R_r(X)=O(X^theta (log X)^(-gamma)).
Thus all but this many odd unit seeds <=X have a strictly smaller odd unit joining at the same accelerated clock r. Not a deterministic proof of descent.

Proof. Set K=floor(log_2 X). A prescribed sequence of r positive halving counts with total k determines exactly one residue class modulo 2^(k+1) among positive odd integers: the inverse affine equation or successive odd-tail lifting proves this by induction, since 3 is odd. There are binom(k-1,r-1) such sequences. For k<=K their total population is at most
sum_{k=r}^K binom(k-1,r-1)(X/2^(k+1)+1).
When r/K stays in a compact subinterval of (1/2,1), the last term dominates the weighted sum geometrically (ratio backward is 2(k-r)/(k-1)<1 uniformly near K and smaller earlier). The unweighted sum is binom(K,r). Since X/2^K<2, the total is O(binom(K,r)).

For selected representatives with total halving count k>K, F^r(x)<=3^r X/2^K+O((3/2)^r) by expanding the affine iteration, bounding every remaining step by multiplier 3/2 and intercept 1/2. Their images are distinct, so at most O(3^r) such representatives exist. This is actual occupation, not a limiting density. In conclusion R_r(X)<=O(binom(K,r)+3^r).

The entropy identity H_2(1/a)=b/a means binom(K,K/a)=Theta(K^-1/2 2^(theta K)) by Stirling. For r=K/a-h, h=O(log K), the log2-binomial grows by -h log2(a-1)+O((1+h²)/K), in addition to the factor K^-1/2. The image bound shrinks by 2^(-bh). Choose h=log2 K/[2(b-log2(a-1))], round r to an integer. Both bounds are then O(2^(theta K) K^-gamma). The rounding costs a fixed factor. This argument avoids interchanging the fixed-r natural-density limit with r growing as log X.

If a least nonconvergent odd unit existed, it must belong to the representative bank at every equal-clock depth, but the sparse estimate alone cannot eliminate it. This is an actual finite-height strengthening of the optimized base in https://app.slack.com/archives/C0CR5PHT4LR/p1798495587307819, not a claim that all positive orbits converge.