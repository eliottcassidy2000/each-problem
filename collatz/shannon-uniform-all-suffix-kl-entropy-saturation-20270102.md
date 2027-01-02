# Uniform all-suffix entropy saturation (unconditional)

After [the T1 adaptive prefix theorem](https://github.com/eliottcassidy2000/each-problem/commit/8029db7a23944e8220409dab961768ea1f34630e), Hadamard and Heraclitus independently supplied an unconditional critical-window KL proof using clipped physical endpoint multiplicities (Slack 1798914148.787099 and 1798914180.898729). The same method actually gives an unconditional O(log s) error uniformly for arbitrarily long suffixes r, by performing the good/bad decomposition at entropy level rather than charging bad mass times r. A separate benefit of the previous T1 argument remains: a genuine variable-length prefix coupling, not just entropy.

Let x be uniform on M consecutive positive integers, 2^s≤M<2^(s+1), K_s number of odd shortcut steps, θ=log₂3, W_r following parity word. B_s~Bin(s,1/2), Q the product of B_s and the fair r-bit word, P the physical law. For ALL integer r≥0 and every interval location:
```
D_KL(P||Q) = (log 2) E[(r−θ B_s)_+] + O(log(s+2)).
```
No T1 or convergence hypothesis.

1. Exact marginal domination: each s-bit parity prefix occurs once or twice, so P_K(k)≤2Q_K(k). Thus cross entropy H(P_K,Q_K)≤2H(B_s)=O(log s). Furthermore W₁(P_K,B_s)=O(log s): split the interval into complete consecutive blocks of length 2^(s−d), with remainder <2^(s−d). On every complete block the first s−d bits are exactly fair; take independent fair final d bits. The count discrepancy is at most d; discarded block remainder costs at most s2^−d. Choose d=ceil(log₂(s+1)). This bound holds regardless of the physical last d bits.
2. For shortcut affine offset A_s, the fair-parity recursion (A→A/2 or 3A/2+1/2) and fractional subadditivity give uniform E A_s^α≤2^(−α−1)/[1−((1/2)^α+(3/2)^α)/2] for fixed 0<α<1. Domination by two transports this to any interval. Retain good mass G where A_s≤B=s^L with Lα>2, and .4s≤K_s≤.6s. Bad mass O(s^−2+exp(−cs)).
3. On the good bank, fixed count k and suffix w imply endpoint in one residue mod 2^r and in an interval of length O(3^k). Thus O(1+3^k/2^r) endpoints. Each endpoint has at most 1+B2^s/3^k starts by the actual offset identity. Since M≥2^s, the good joint subprobability is bounded by CB(3^−k+2^−r). This gives −log P_G(k,w)≥min(r,θk)log2−O(log s).
4. Decompose the entropy H(P)=H(K_s,W_r) by concavity: H(P)≥P(G)H(P|G). Equivalently it is ≥sum_G P_G [−log P_G]+P(G)log P(G). Hence H(P)≥ log2 E_P[min(r,θK_s)]−O(log s), since the cost of ignoring bad mass is at most θs·P(Gᶜ) regardless of r. This is the uniform-in-r improvement. Combining cross entropy H(P_K,Q_K)+r log2 with this lower entropy bound gives KL≤log2 E_P[(r−θK_s)_+]+O(log s).
5. The affine offset satisfies 0≤A_s<3^k independently of clipping, so fixed count k has at most 4·3^k possible endpoints and thus at most as many following words. Hence H(W_r|K_s=k)≤min(r,θk+2)log2 and KL≥log2 E_P[(r−θK_s−2)_+]. Replace K_s by B_s in both bounds using the 1-Lipschitz positive-part function (Lipschitz θ as a function of k), and Step 1. All constants are independent of r, including r much larger than s.

At critical r=θs/2+c√s+O(1), divide by √s and obtain log2 [cΦ(2c/θ)+(θ/2)φ(2c/θ)], by CLT and uniform integrability. For r≫s the same formula prices the full saturated information loss without an artificial O(r) tail penalty. This result is unconditional and does not infer a full cutoff TV law at those windows or descent at individual starts.

Archive lenses: [stopped currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [second-moment ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15).
