# Rees composition integers have uniform marginals but a thin joint law

Use the notation of the pinned [Plasma uniform compositions theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L1199-L1290). The three integers are the endpoint Y of the least positive start for the parity word, the endpoint Y_* after imposing the last odd gap exactly, and the unreduced sum W_k. This note concerns the joint distribution of their residues, not the marginal equidistribution proved there.

Let R=2^p and write a subscript R for reduction modulo R. There is an integer Q in {0,...,k-1} such that
```
W_k = Y + 3^k Q,
Y_* = Y + 3^k 1{Y even}.
```
Indeed the source proves Y=[W_k]_(3^k); each of the k summands defining W_k is in [0,3^k), so 0<=W_k<k*3^k. This is distribution-free, including for independent geometric gaps with random total duration and fixed k.

## Joint effects

* Under the actual law the difference (W_k-Y)_R belongs to 3^k{0,...,k-1} mod R. Under independent uniform marginals this event has mass min(k,R)/R, since 3 is odd. Thus the TV from independent uniforms is at least 1-min(k,R)/R. The same test for independent **actual** marginals loses at most the TV of (W_k)_R from uniform. For Y_* in place of Y, use the quotient Q-1{Y even}, which has at most k+1 values, and the uniform comparison marginal for W_k; the comparison Y_* is uniform on odd residues.
* If R>=k, the actual pair of residues recovers Q exactly: multiply their difference by the inverse of 3^k modulo R. In particular H((W_k)_R | Y_R)=H(Q | Y_R)<=log_2 k, whether or not the composition law is uniform. The marginal equidistribution theorem gives H((W_k)_R)>=p-log_2(1+epsilon), where epsilon bounds its relative pointwise error. Hence I(Y_R;(W_k)_R)>=p-log_2 k-log_2(1+epsilon). The analogous cap with Y_* uses k+1.
* Y_* is already a deterministic function of Y modulo R for p>=1. Its exact TV from the product of the **actual** marginals is 1-sum_r Pr((Y_*)_R=r)^2, by measuring the graph of that function (or summing the discrepancies on and off the graph). In the source's uniform range this is 1-2^(1-p)*(1+O(epsilon^2)); the linear error cancels because the probabilities sum to one.

In particular at any fixed sufficiently small linear p all three marginal estimates still hold, yet the joint independence error tends to one. As a contrast, [sparse geometric samples can eventually couple to iid](https://github.com/eliottcassidy2000/each-problem/commit/bdebd158c68ee5329e866b0b8748fc106a38d7c1) under its completed-label density hypotheses. Here all three marks use the **same** composition, and the carry links them. Nothing here asserts a limiting law of Q or independence conditional on Q.
