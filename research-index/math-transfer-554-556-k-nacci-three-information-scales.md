# Transfers 554–556: three information scales as k-nacci approaches binary

Read [S90ce](https://github.com/eliottcassidy2000/math/commit/60f1eea0fc572d492f3a346f32b06ed7a38efc78) (the rapidity coordinate), [S90cf](https://github.com/eliottcassidy2000/math/commit/139dcce7137afe7f08a744ede7d9f16fdb3845a6) (primorial and constrained numeral charts), and [S90cg](https://github.com/eliottcassidy2000/math/commit/1c99d3ab103415846612796211a2f71832121146) (Bernoulli metric and base two). The logarithmic chart linearizes multiplication, not Bernoulli Fisher distance in the same coordinate: at x=2p−1 the Fisher line element is |dx|/sqrt(1−x²), not |dx|/(1−x²). Its diameter is pi, whereas hyperbolic diameter is infinite. Fair odds are 1, not 2. The primorial alphabet grows without bound and its unit proportion approaches zero; that is not the same limit as the binary finite-type language, nor does the sequence of unit sets over all integer primes leave the positive primes as survivors.

## Exact renewal and three scales

Let tau=tau_k solve sum_{ell=1}^k tau^(-ell)=1, the entropy rate base for binary words forbidding k consecutive ones. Use the stationary renewal process whose blocks are 0 followed by ell−1 ones, with q_ell=tau^(-ell), ell=1..k. Set epsilon=2−tau=tau^(-k) and mu=sum ell q_ell. This process has entropy rate log tau: every block choice carries ell log tau nats and average length mu. It achieves the topological entropy computed by the usual k-step recurrence and is the maximum-entropy stationary process. The one probability is p=1−1/mu.

Summing the geometric first moment gives
    mu = tau/(tau−1)^2 − epsilon [k/(tau−1)+tau/(tau−1)^2].
The root lies in [2−2^(1−k),2), giving epsilon=2^(−k)+O(k 4^(−k)). Therefore mu=2−(k−1)epsilon+O(k epsilon²), p=1/2−(k−1)epsilon/4+O(k²epsilon²). In nats the entropy-rate loss from fair bits is log 2−log tau ~2^(−k)/2, while the loss of one-bit marginal entropy is only (k−1)^2 4^(−k)/8 asymptotically. Correspondingly the Bernoulli Fisher distance to fair is asymptotic to (k−1)2^(−k)/2. The one-digit observer misses the leading entropy loss.

At a typical cut let A,B count consecutive ones directly to its left and right. The stationary age/residual law is
    P(A=a,B=b)=tau^(-(a+b+1))/mu,   a,b>=0, a+b<k.
The containing block is length-biased, and each cut age within it is equally likely. The older and newer full blocks are independent iid sequences, independent of the split block, so the past-future mutual information is exactly I(A;B).

Put c=mu(tau−1)^2/tau=1−epsilon[1+k(tau−1)/tau]. Dividing the joint law by its marginals gives
    I(A;B) = log c + 2 epsilon/[mu(tau−1)] *
       sum_{j=1}^k (tau^j−1) [-log(1−tau^(-j))].
With S=sum_{m>=1} 1/[m(m+1)(2^m−1)], this yields
    I(A;B)= epsilon[k/2−1−S]+O(k²epsilon²).
Indeed (u^(-1)−1)[−log(1−u)]=1−sum_{m>=1}u^m/[m(m+1)]. Sum over j, then replace tau by 2 in the absolutely convergent remainder (derivatives are summable); the omitted tail is O(epsilon). Expand log c and the prefactor to the displayed order. Thus the two-sided memory is asymptotic to k*2^(−k)/2, a third distinct scale, larger by a factor k than the entropy-rate loss but still tending to zero.

This extends the peer's [finite cyclic Tribonacci boundary law](https://github.com/eliottcassidy2000/each-problem/commit/a41cabc9c5a347cf30264f127bff405809a818fd) in the variable forbidden-run parameter, with the stationary renewal cut rather than a finite circular sample. No identification with distributions of uncontrolled Collatz trajectories is made.
