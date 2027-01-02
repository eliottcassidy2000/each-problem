# Shannon entropy of the post-horizon Collatz suffix: matching KL cutoff

Conditional on Plasma T1(iii), not an independent proof of T1 or Collatz convergence. Read the actual [residue lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/ternary_digits.tex#L634-L656) and Lagrange's [delayed replacement proof](https://github.com/eliottcassidy2000/math/blob/9e77f8fe20802a456880ad96e0c26ceb955b9f12/research/post-horizon-collatz-parity-window-gaussian-tv-cutoff.md). This gives the missing matching KL coefficient in Gauss's Rényi transition (Slack 1798914113.947439).

Let the start be uniform on M consecutive positive integers, s=floor(log₂ M), K_s the shortcut odd-count through s, W_r the subsequent r parity bits, B_s~Bin(s,1/2), θ=log₂3. P denotes their physical joint law, Q the product of B_s and fair r-bit word. Entropies/KL use natural logarithms. For every fixed 0<η<1/2, uniformly in interval location and even in ALL integer r≥0,
```
D_KL(P||Q) = (log 2) E[(r−θ B_s)_+] + O_η(s^η + log s).
```
At critical r=θs/2+c√s+O(1) this proves
D_KL/√s → log(2)[c Φ(2c/θ)+(θ/2) φ(2c/θ)].
Here Φ and φ are standard normal CDF and density. The lower bound comes from support; the upper is the new adaptive-prefix construction.

## Adaptive suffix test

Set d=ceil(s^η), j=s−d, b=C_A log₂ s, and
ℓ(k)=min(r,max(0,floor(θk−θd−b))).
Run Lagrange's artificial fair prefix replacement through stage j; by T1(iii) the true joint law of (K_s, W_{ℓ(K_s)}) is within O_{η,A}(s^−A) TV of the artificial-prefix experiment, for any A, because this variable-length test is a deterministic function of the count and remaining trajectory, and each replacement is compared after at least d remaining real steps. Their interval-length estimate, off an exponentially rare bad prefix event, is D_j=M2^−j3^{J_j}(1+o(1)), where J_j counts artificial odd letters.

Conditional on the artificial prefix, K_s∈[J_j,J_j+d]. Therefore the needed suffix never extends past R_j=min(r,max(0,floor(θJ_j−b))). Compare the whole real block of d+R_j parity bits with fair bits by the elementary complete-block estimate, at cost ≤2^{d+R_j}/D_j≤O(2^−b) whenever θJ_j≥b. The low-prefix exception has exponentially small fair probability (j~s and b=O(log s)). Choosing C_A large enough gives superpolynomial TV closeness for the **variable-length** test to the law (B_s, fair word of length ℓ(B_s) given B_s). No assertion that a fixed full suffix is uniform at the cutoff. The tested variable length is always ≤θs, even for arbitrarily large requested r.

## Entropy sandwich
The adaptive alphabet size is ≤(s+1)2^{ceil θs}, independent of r. Finite alphabet entropy continuity and the superpolynomial TV bound give
H_P(K_s,W_{ℓ(K_s)}) ≥ H(B_s)+(log 2)Eℓ(B_s)−o(1).
Since the test is a deterministic projection, the full joint entropy is at least this large. Count marginal TV is also superpolynomial (take r=0); the cross-entropy E_P[−log Q_K(K_s)] differs from H(B_s) by o(1) because the largest value of −log Q_K is s log2. Hence
D_KL(P||Q) ≤ (log 2)E[r−ℓ(B_s)]+o(1)
≤ (log 2)E[(r−θB_s)_+]+(θd+b+1)log2+o(1).

In the other direction, the actual affine-offset identity bounds the number of endpoints at fixed k by 4·3^k. Thus H_P(W_r|K_s=k)≤log 2 min(r,θk+2), and count KL is nonnegative. Therefore
D_KL(P||Q) ≥ (log 2) E_P[(r−θK_s−2)_+].
Replace the count law by B_s with o(1) cost uniformly even for huge r, since the oscillation of the function within k∈[0,s] is ≤θs+2 (subtract its value at any one k). This proves the asserted sandwich. At the critical window, ordinary CLT plus bounded second moments gives the normal truncated-first-moment limit. In particular at c=0 the coefficient is θ log2/(2√(2π))=log3/(2√(2π)).

Archive lenses: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), and [degree-sensitive moments](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The clock-adaptive entropy read distinguishes the amount of missing information from the probability of being in a defective count class; it does not repair the missing information at a named fixed start or establish descent.
