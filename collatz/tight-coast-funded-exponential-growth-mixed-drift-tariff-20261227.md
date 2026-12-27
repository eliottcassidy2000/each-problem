# Exact real-time drift for tight coast returns: exponential funded growth and mixed tariff
2026-12-27.

Under the cap-two consecutive-coast grammar, a tight word W_j=001(011)^j has N_j=3j+3 shortcut steps and named endpoints x=2^(3j+4)u-28, x'=2*3^(2j+1)u-10. Write X=x+28, a_j=3^(2j+1)/2^(3j+3). Then exactly X'=a_j X+18. The nondecreasing tight returns are j>=9 (as shown by the endpoint characterization).

**All-funded tail grows exponentially.** Set
lambda_9=(19/30)ln3-ln2=0.002640602263...>0.
For every j>=9,
ln a_j /N_j = (2/3-1/(3(j+1)))ln3-ln2 >=lambda_9.
Therefore any chain of consecutive tight funded returns satisfies X_i>=X_0 exp(lambda_9 sum_{k<i} N_(j_k)). This is stronger than every polynomial record-height lower bound. It holds even if labels j are unbounded. The same statement holds up to a fixed constant at incomplete return times: the initial head 001 gives y+10=(3/8)X at time3; after b completed B blocks y+10=(3/8)(9/8)^b X; a partially completed head or B has at most two additional shortcut steps and can shrink X by at most four. Since ln(9/8)/3>lambda_9, there is an absolute c>0 with x_t+28>=c(x_0+28)e^(lambda_9 t) along the entire named funded tail. This does NOT prove such a tail exists. A polynomial-record obstruction restricted to all funded tight returns is therefore automatically satisfied and cannot exclude the exponentially growing branch.

**Mixed physical tariff.** In any positive prefix containing pairwise disjoint complete tight funded returns, count F shortcut steps covered by these returns within T total steps. On each funded return ln X grows by >=lambda_9 times its length; every individual remaining shortcut has X_next>=X/2. Summing gives
ln(X_T/X_0)>=lambda_9 F-ln2(T-F).
Along any subsequence with running record M(T) bounded by any fixed polynomial in T, this implies
liminf (T-F)/T >= lambda_9/(ln2+lambda_9)=0.0037951259398....
Thus an actual subexponential prefix cannot consist almost entirely of funded tight returns, even when other step types are allowed to interleave.

**Exact mean label for an all-tight mixed tail.** If every coast return is tight W_j but labels j are allowed below 9 as well, for q completed returns of total shortcut duration T_q=sum N_j one has
ln(X_q/X_0)=((2/3)ln3-ln2)T_q - q ln3 + sum_{i<q} ln(1+18/(a_(j_i) X_i)).
On a nonrepeating orbit the final correction is O(log(q+1)) because a_j>=3/8 and X_i are distinct positive integers (harmonic bound). Along any polynomial-record subsequence at full return times, it follows that
q/T_q -> 2/3-1/log_2 3 = 0.0357369130952...,
mean j -> 1/[3(2/3-1/log_2 3)]-1 = 8.32742378854....
This is an exact mean-label constraint with no parity independence. Since mean j under all-funded labels would be >=9, the need for descending/other-deficit returns in a subexponential trajectory is explicit.

A weaker but simple density within the all-tight mixed case: j>=9 per-step lower rate lambda_9, j<=8 per-step lower rate lambda_0=(1/3)ln3-ln2. Thus the fraction of elapsed time in j<=8 returns on polynomial-record subsequences is at least lambda_9/(lambda_9-lambda_0)=0.00801193254....

This note distinguishes the genuinely necessary arithmetic question (whether infinitely many consecutive funded tight returns with growing mantissas can exist at exponential heights) from merely proving that their record height cannot be small. The exact next-head mantissa equation remains separate. No ordinary Collatz convergence assertion.