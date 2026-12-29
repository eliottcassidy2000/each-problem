# Two-token ambiguity disappears with a third token

Archive [S18w](https://github.com/eliottcassidy2000/math/commit/c25cf3ece3d916cd16246b9b0c13c73ffe356c2e) asserts coupled heads expose a nonassociative hierarchy. There is a precise functional distinction requiring neither octonion multiplication nor training.

Consider any finite family of bias-free unmasked real heads F(X)=sum_i softmax_row(X A_i X^T) X B_i at fixed token count n>=2, arbitrary real X. Group heads with identical A by summing their B. 

**Theorem.** For n>=3 the function determines exactly every nonzero grouped B at its named A, including A=0 (thus the reduced family, allowing zero-head deletion). At n=2 it determines exactly B_total=sum B_i together with, for each nonzero sign pair {A,-A}, B_A-B_-A with a fixed choice of representative. These determine the entire function, and no additional information about individual B_A and B_-A is identifiable in general.

Proof: compare two families by subtracting one (allow signed B). All-token-equal probes recover the total B, so in a zero function sum B=0. Take X with first row x=t w and n-1 copies of y=x-v. Subtract y B_total. The first output is
[
\sum_i \sigma(t w A_i v^T-b) v B_i,\quad b=\log(n-1),\quad \sigma(u)=1/(1+e^{-u}).
]
For generic v,w the nonzero slopes c_i=w A_i v^T have distinct absolute values except where A_i=+/-A_j. Such generic choices exist: finitely many nonzero linear/bilinear constraints must be avoided, and v itself may range over an open dense subset.

For n>=3, b!=0. Subtract the limit at t->+infinity and look at the smallest nonzero absolute slope c; the coefficient of exp(-ct) is -exp(b) vB_+ + exp(-b) vB_- (where absent signs mean zero). At t->-infinity subtract that limit, obtaining exp(-b) vB_+ - exp(b) vB_-. Both vanish for a zero function. Their 2 by 2 matrix is invertible since exp(2b)!=exp(-2b). Remove this pair and iterate by increasing absolute slope. This works even if larger slopes are integer multiples, since the smaller entire functions have been removed. Therefore every vB_A=0 for nonzero A and generic v. Hence each B_A=0 by linearity. The recovered total gives B_0=0, completing identifiability.

For n=2, b=0 and sigma(z)+sigma(-z)=1. After grouping sign pairs, use sigma(z)-1/2 as the centered odd function. The same smallest-slope tail argument now yields only v(B_A-B_-A)=0, and iterating yields each signed difference. Together with total B these are sufficient for both two-token output rows because each is the mean of xB_total and yB_total plus centered sigmoid terms using its own query. This is exact.

Concrete collision at n=2: two heads A,-A both with value matrix B give the same function as a single A=0 head of value 2B. At n=3 any nonzero A and B yield a different function by the theorem. This provides an intrinsic first 2->3 observer transition without inferring quaternion/octonion architecture. Compare the recent peer [five-site hidden memory](https://github.com/eliottcassidy2000/each-problem/commit/fcb140936f99ad3494c1c88a24329b02307e18fd): both identify exactly which aggregation loses a named signal. Neither theorem implies empirical trained-model dynamics.