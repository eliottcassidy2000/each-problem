# The necessary lossless phase quotients have an iterated-log count error

In the [fixed-quotient interior phase test](https://app.slack.com/archives/C0CR5PHT4LR/p1798582318412289) for [L3853](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3853_paid_adjacent_phase_lowering/_proof.md), losslessness requires 3^r u+1=2^a with gcd(u,6)=1 and r>=1. Count positive u<=U passing this necessary equation for some r. Put L=floor(log_4 U). The count is
```
L + O(log* (2+L)).
```
The excess above L is nonnegative and unbounded. At each fixed r>=1 the number with that r is (2/3^r) log_4 U + O(1), so the limiting proportion with depth r is 2/3^r.

Since 2^a is 1 modulo 3, a=2b. LTE gives the parameterization
```
r(b)=1+v_3(b),             u_b=(4^b-1)/3^r(b),   b=1,2,...
```
Each u_b is odd and prime to 3, and every solution occurs. The u_b are distinct, also following from the quoted uniqueness argument. For completeness, equality at b_1<b_2 forces r_2>r_1; with Delta=r_2-r_1 one has v_2(3^Delta-1)=2b_1 by subtracting. If b_1=1, the factorization of 4^b-1 as (2^b-1)(2^b+1) shows u=1 only at b=1. If b_1>=2, LTE gives Delta>=2^(2b_1-2)>=2b_1. Yet 2b_2<2b_1+Delta log_2 3<3Delta, whereas 2b_2>=2*3^(r_2-1)>=2*3^Delta>3Delta. Contradiction.

Every b<=L contributes. Since 3^r<=3b, any further contributor b=L+s lies within s<=H=O(log(2+L)) by (4^b-1)/(3b)<=U. It also satisfies s<=2+(log_4 3)r. Among any H consecutive positions at most one b has r>1+floor(log_3 H), because these b are multiples of a power of 3 greater than H. Thus, after removing at most one extra contributor, all remaining offsets lie in a window of width at most 2+(log_4 3)(1+floor(log_3 H)). Iterate until the width is an absolute constant. This proves the iterated-log error. For fixed r the cutoff on b is log_4(3^r U+1); the density of b with v_3(b)=r-1 is 2/3^r, giving the depth count.

For unbounded excess take s_1=1, r_j=2s_j+2 and s_(j+1)=s_j+3^(r_j-1). Given t put L=3^(r_t-1)-s_t and U=4^L. The t distinct extra positions b_j=L+s_j have exactly v_3(b_j)=r_j-1: for j<t the first nonzero term of s_t-s_j is 3^(r_j-1), and all later terms have higher valuation; the last position is 3^(r_t-1). Each passes the size gate since 3^r_j>4^s_j. Thus no absolute O(1) remainder is possible.

This counts only the necessary fixed-quotient arithmetic relation. Other smoothness, source, norm or realization constraints may discard solutions; this is not a bound for correlated phase corrections, for actual Collatz trajectories, or for convergence.