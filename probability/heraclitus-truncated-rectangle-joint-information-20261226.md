# Truncated rectangle: exact quotient–remainder dependence and distinct TV/entropy optima

Actual pinned source reading anthropics/crypto-notes@a9d52cd52f439085d5bcb306a8c318cd258878e9, notes/000001-threshold-ml-dsa/tour.md L291–350. The mathematical cue is the distinction between an interval's coarse block label and fine position. We develop only elementary finite probability; no protocol/security analysis, implementation or attack.

For a uniform integer X on {0,...,mk+r−1}, m,k>=1, 0<=r<k, let A=floor(X/k) and B=X mod k. Their joint support is an m-by-k rectangle and one short row of length r. Put t=r/k and q=mk+r. When r=0 the variables are independent; otherwise all dependence is carried by the two indicators I=1[A=m], J=1[B<r]. Within any occupied binary cell the detailed coordinates are uniform products. Exact identities:
```
TV(P_AB, P_A P_B) = 2 m r(k−r)/q² = 2m t(1−t)/(m+t)²,
I(A;B) = log(m+t) − [m log m + t log t + t L]/(m+t),
L=(m+1)log(m+1)−m log m.
```
Use t log t=0 at t=0. Proof: collapse to the binary rectangle I,J; probability of the missing cell under product marginals is d=m r(k−r)/q² and the four cell differences are d,−d,−d,d, so TV=2d. The detailed-coordinate conditional laws given I,J agree under both measures, hence the equality rather than merely a data processing lower bound. Shannon follows by subtracting log q from marginal entropies; A has m bins of mass k/q and one r/q, B has r bins (m+1)/q and k−r bins m/q.

For fixed m and variable continuous t in [0,1], TV has unique maximum at
```
t_TV = m/(2m+1), TV_max=1/[2(m+1)].
```
Differentiate; the derivative sign is m−(2m+1)t. In contrast, differentiating the mutual information gives m[log m−log t−L]/(m+t)², so its unique maximum is
```
t_I = (m/(m+1))^(m+1), I_max=log(1+t_I/m).
```
At the critical point log t+L=log m, making the formula immediate. At finite integer k the optimum of either criterion lies at one of the two integer r nearest the corresponding continuous critical point, clamped to 0..k−1 (monotonicity on both sides). As m→infinity, t_TV→1/2 but t_I→1/e, and m TV_max→1/2 while m I_max→1/e nats. Thus a single finite border cell has two different optimal positions depending on which dependence is being measured. Neither equality of one-dimensional marginals nor the same rounded width specifies the joint information. No cryptographic implication.