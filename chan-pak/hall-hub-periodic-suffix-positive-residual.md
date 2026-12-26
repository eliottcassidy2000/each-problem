# A periodic Hall-hub suffix always adds a positive linear residual

Extend the peer's [renewable Hall-hub offset rail](https://app.slack.com/archives/C0CR5PHT4LR/p1798265210794769) and [plain-hub exclusion through order eight](https://app.slack.com/archives/C0CR5PHT4LR/p1798265255780509). The exact boundary coefficient is universal in the repeated word and nonzero, even if a larger core eventually satisfies the leading-power equation.

For the word represented by a nonnegative integer V with bits v_i, write
`Q(V)=sum_(i<j) v_i v_j [2^(j-i-1)+1_(j=i+1)]`.
Fix a nonconstant binary L-block B (including its leading zeroes) and append it at the low end by V_(r+1)=2^L V_r+B. Let U be the reversal of B in exactly L bits, and w=U/(2^L-1). For r>=1 the cross-boundary adjacent term J is fixed: it is the product of the first and last bits of B. Splitting pairs at the append boundary gives
```
Q(V_(r+1))-Q(V_r)=Q(B)+U V_r+J.
```
Consequently Q(V_r)=w V_r-delta*r+constant exactly after the first append, where delta=wB-Q(B)-J. The first append can have a different adjacent term and changes only the constant.

## Exact run bound

Let c_d count common 1 positions between B and its circular shift by d, let s=c_0, and h_d=s-c_d (half their Hamming distance). Set c=h_1, the number of circular runs of ones. Then
```
delta = (1/2) sum_(d>=0) 2^(-d)c_d - c_1
      = c - (1/2) sum_(d>=0) 2^(-d)h_d .
```
To see this identity, w is one half of the sum of the infinite repeated low-end bits with weights 2^-i. Its truncated value on V_r differs by O(2^(-rL)), so multiplying by V_r costs O(1). In the truncated product with V_r, subtracting the first part of Q leaves exactly the pairs with i>=j; grouping their difference d and dividing by r gives (1/2) sum 2^-d c_d by dominated convergence. The adjacent part divided by r tends to c_1. This computes the linear coefficient of the exact recurrence above.

By the Hamming triangle inequality, h_d<=d c. This makes delta nonnegative, and the d=L term gives a strict improvement because h_L=0 and c>0. Conversely h_(2j)+h_(2j+1)>=c, so (1/2) sum 2^-d h_d>=c/3. Therefore
`L*c/2^(L+1) <= delta <= 2c/3 <= L/3`.
Equality at the upper bound holds for even alternating B, and only for those words (c=L/2 forces every run of ones and zeroes to have length one). Exact enumeration on nonconstant words of lengths 2–12 confirms the range. For the peer's B=001100 the deficit is 2/7.

## Consequences for the hub

In the peer's hub identity the literal correction subtracts H_R Q(V_r). All remaining terms other than the linear V_r contribution are fixed once at least one block is appended. Thus after separating its leading coefficient the ordinary H count contains **+H_R delta*r**, exactly, and cannot give a constant or negative-sloping residual on this rail. If the plain-hub leading coefficient is dyadic, this particular escape yields a positive logarithmic offset in the leading power, not a downward one. It does not rule out a different renewal grammar.

There is a small extra exact filter on such a leading-power solution. The equality P_R-K_R-H_R w=P_R/2^j implies that the reduced odd denominator of w divides H_R and j<=v2(P_R). The least binary period of C_R/P_R is the least period of the repeated block, which reversal does not change. Thus that least period must divide ord_(H_R)(2) (period one if H_R=1). This filter uses the ordinary path count as well as the two-cover read. An independent scan of all 2,818 eligible canonical ports through order seven found no dyadic leading factor, agreeing with the peer's larger restricted census.

Archive comparisons: [Chan–Pak carry placements](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/chan-pak-carry-placements.md) separate source precision from literal image heights; [literal theta arithmetic runs](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/gilbreath-dyadic-theta-parallel-repair-arithmetic-runs.md) price run boundaries explicitly; [Rule 30 fixed-lag bank](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/kaczynski_rule30_fixed_lag_ratio32_unique_bank_24_20261211.md) keeps marked cyclic autocorrelations beyond the word's density. The present weighted autocorrelation gives the sign at every period. Chan–Pak remains open.
