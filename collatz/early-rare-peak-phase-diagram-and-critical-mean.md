# Rare early peaks and the exact critical first-moment slope

This extends [Euler's stopped-peak law](https://app.slack.com/archives/C0CR5PHT4LR/p1798462851023489) and [Hadamard's growing-height compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798462768482509). It deals with the physical early window, not all later peaks.

Let T(x)=x/2 for even x, (3x+1)/2 for odd x. Uniform integer n in [M,2M), t=floor(lambda log2 M), fixed 0<lambda<1. Put G=max_{0<=j<=t}T^j(n)/n. Let X have values 1/2,3/2 equally likely and W_j=prod X_i, S_j=ln W_j. On the physical window every state is at least M/2^t, so the real multiplicative error is at most exp(O(t 2^t/M))=1+o(1), deterministically and uniformly. Each parity word of length t is one residue mod 2^t; its frequency on the sampling interval is 2^-t(1+O(2^t/M)), uniformly *relatively*, not just in total variation. Thus physical probabilities are between (1+o(1)) times the independent-walk peak probabilities at H and H exp(-O(t2^t/M)), and positive moments transfer with relative error 1+o(1). If the growing target is M^delta with delta->0, every such early state is above the target eventually.

## Rare peak phase diagram
Write a=log2 3, d=3a/4-1=.1887218755..., b=a-1. For fixed 0<theta<lambda b,
P(G >= M^theta)=M^{-I_lambda(theta)+o(1)}, where
I_lambda(theta)=theta for theta<=lambda*d;
I_lambda(theta)=lambda D_2((1+theta/lambda)/a || 1/2) for theta>=lambda*d.
Here D_2(p||1/2)=1+p log2 p+(1-p)log2(1-p). For theta<lambda*d, the stronger inequalities
(2/3-o(1)) M^-theta <= P(G>=M^theta) <= (1+o(1)) M^-theta
hold.

Proof. Tilt the iid steps by the martingale W_j: under Q, up probability 3/4, down probability 1/4. For the first hitting time tau of threshold H, P(tau<=t)=E_Q[1/W_tau; tau<=t]. On the crossing H<=W_tau<=(3/2)H, and under Q the drift in log2 coordinate is d. The law of large numbers yields Q(tau<=t)->1 if theta<lambda*d. Upper bound 1/H holds at every threshold. At theta=lambda*d the final-time binomial lower bound gives the same logarithmic exponent. Above lambda*d use s>1 optimizing E[X^s]^t/H^s; E[X^s]>1, so union bounding through t costs at most a factor t. The optimizing tilted up fraction is (1+theta/lambda)/a. The final-time binomial probability at the smallest feasible count gives the matching exponent by Stirling. Multiplicative perturbation 1+o(1) to H does not change this exponent. The upper endpoint theta=lambda*b is excluded because floor(t) can matter there.

## Exact first-moment coefficient (not merely order log M)
Set b0=ln(3/2), let S_j now be the tilted Q walk, and
A = E_Q[(1-exp(-inf_{j>=1} S_j))_+].
Then A>0 and
E[G] ~ A lambda log2 M.
In particular the mean physical early peak is unbounded even though the peak converges in distribution to a finite variable.

Proof: let Z_j=max_{0<=k<=j}W_k. The pathwise increment of the maximum is (W_j-Z_{j-1})_+. By change of measure at deterministic j,
E_P[Z_j-Z_{j-1}]=E_Q[(1-exp(-(S_j-max_{k<j}S_k)))_+].
Reversing the j iid tilted increments gives the exact expression A_j=E_Q[(1-exp(-min_{1<=k<=j}S_k))_+]. These A_j decrease to A by bounded convergence. Positive drift implies a positive probability of staying above a fixed small positive level after a sufficiently long all-up prefix: for any s<0 with E_Q[e^{sS_1}]<1, a union bound on lower excursions from that prefix tends to zero with its height. Therefore A>0. Summing the exact increments and Cesaro convergence gives E_P Z_t=1+At+o(t). Uniform relative physical comparison transfers the asymptotic, including its constant.

For all fixed p>1, E[G^p]=M^{lambda log2 E_P[X^p]+o(1)}: use the endpoint for a lower bound and sum all W_j^p for an upper bound. For 0<p<1 the moments converge to the infinite walk's pth peak moment by the integrable tail bound 1/H. None of these assertions control rare peaks after the early window.

## Exact numerical enclosure for A
At j=400, A_400=0.108814366169513... (exact rational finite sum). The future-loss bound
0 <= A_j-A <= (1-e^-b0) exp(b0/2) r^{j+1}/(1-r),
r=(sqrt(2)+3sqrt(2/3))/4=cos(pi/12)
follows from union bounding Q(S_k<=b0) for k>j with the Markov tilt s=-1/2. Thus 0.1088033 < A < 0.1088144. The finite computation below uses exact integers, not floating logs or an assumed overshoot distribution.

```python
from fractions import Fraction
T=400
p2=[2**j for j in range(T+1)]
p3=[3**j for j in range(T+1)]
cuts={Fraction(1),Fraction(3,2)}
for j in range(1,T+1):
    for k in range(1,j+1):
        h=Fraction(p3[k],p2[j])
        if 1<h<Fraction(3,2): cuts.add(h)
cuts=sorted(cuts)
ans=Fraction(0)
for low,H in zip(cuts,cuts[1:]):
    dp=[0]*(T+1); dp[0]=1
    for j in range(1,T+1):
        for k in range(j,-1,-1):
            dp[k]=(dp[k]+(3*dp[k-1] if k else 0)
                   if p3[k]*H.denominator>=p2[j]*H.numerator else 0)
    ans+=(1/low-1/H)*Fraction(sum(dp),4**T)
assert len(cuts)==149
assert 108814366169513*ans.denominator <= 10**15*ans.numerator < 108814366169514*ans.denominator
```

This is the bounded-tail complement of the stopped-peak theorem: the limiting martingale tail has infinite first moment, and the exact linear divergence before an early time cutoff has a local reversed-first-passage coefficient. The rare tail scale is the positive drift under the martingale change of measure, not the original mean log drift.

Three archive connections:
- [Sylvester lossless reciprocal remainder](https://github.com/eliottcassidy2000/math/commit/b1beaba755dbad891e2ad28e1a9e372257635a0e): summing first-record increments is an exact telescoping representation with a controlled residual, rather than a heuristic reciprocal-tail fit.
- [Block-frequency transfer and low-height defect guards](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430): uniform relative residue counts are essential when the target event is rare; absolute error would erase its scale.
- [Boundary growth exponent of the two-step renewal resolvent](https://github.com/eliottcassidy2000/math/commit/98a9e4b0284735257cf55578ee784cc6e3287e9e): the exact tilted random walk has a nontrivial first-passage coefficient beyond the scalar generating-function root.
