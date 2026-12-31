# An integer oscillator survives both strengthened packing and the product lower bound

The previous [scalar oscillation control](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md) does not use the [dossier's padded rectangle comparison](https://github.com/0thernes/erdos-142-frontier-dossier/blob/98b2abf9fe8f4608e1fd79570b5126626229a6c2/lab/orbit_transfer/SquareBound.lean). Here is an integer-valued countermodel to inference from that comparison together with subadditivity, the digit-product inequality and the signed square test. It is not a counterexample to an asymptotic for the actual interval maximum.

Fix a=1/3 and a sufficiently small fixed epsilon>0. For t>0 take F(t)=t^a P(log_2 t) with P(s)=1+epsilon cos(2 pi s). Differentiating gives F' comparable to t^(a−1), F'' comparable to −t^(a−2), and F(t)−tF'(t) comparable to t^a, uniformly in the phase (all three strict properties hold at epsilon=0). For x sufficiently large set g(x)=x exp(−F(log x)). It is increasing and concave: letting t=log x,
```
g'(x)=e^(−F(t))(1−F'(t)),
x g''(x)=e^(−F(t))[(F'(t))²−F'(t)−F''(t)]<0.
```
Extend linearly from zero to one sufficiently large transition point, preserving monotonicity and concavity since the right derivative is at most the secant slope. Let R(n)=ceil(g(n)). Then R is integer, increasing, subadditive (concavity and g(0)=0), and 1≤R(n)≤n. For all large n,
```
f(n)=log(n/R(n))=F(log n)+O(1/g(n)).
```

**Padded packing, uniformly in the multiplier.** For n large, every m≥136 has log((m(n+1)+1)/(mn))≤2/n, whereas F(log(m(n+1)+1))−F(log n)≥F(log n+log 136)−F(log n)≫(log n)^(a−1). Hence g(m(n+1)+1)≤m g(n), and ceiling preserves the integral comparison. In particular the dossier's two square bounds hold on the tail: take multiplier n−1 and base n, or multiplier n and base n−1.

**Digit-product inequality.** For both n,m sufficiently large put t=min(log n,log m), u=max(log n,log m). Concavity gives F(u+t+log 2)−F(u)≤(t+log 2)F'(t). Thus F(t)+F(u)−F(u+t+log 2)≫t^a. Consequently g(2nm)/(g(n)g(m))≥2 on this range and absorbs the two ceiling errors. If one operand is in the fixed omitted finite range, g(2nm)/g(m)→2n for that fixed n as m→∞; since R(n)≤n and R(m)/g(m)→1 the product bound still holds. Therefore R(2nm)≥R(n)R(m) whenever max(n,m) is sufficiently large.

**Signed tests.** Take d=B=0 in the [dossier's notation](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). Exact dyadic homogeneity F(2t)=2^aF(t) and the vanishing rounding error give E_2(n)=o(1) pointwise. Let b=log_2 3; then the main term of E_3(n) is
```
9^a (log n)^a [P(s+2b) − P(s+b)^2/P(s)],  s=log_2 log n.
```
The logarithm of the ratio inside this difference is the second additive difference of log P at the irrational step b. It has mean zero over a period, and is not identically zero: a continuous 1-periodic function with zero second difference at an irrational step is constant (its first difference is invariant, hence constant of mean zero). Therefore the cube profile takes both signs. Dividing its arithmetic mean up to N by (log N)^a gives 9^a times the profile at log_2 log N, plus o(1): on [delta N,N] the phase and normalized prefactor are uniformly close to the endpoint values for fixed delta>0, and the lower delta fraction is O(delta). The integral samples of log_2 log N approach each phase along subsequences. Thus the signed cube mean is not zero and has opposite-signed subsequences of order (log N)^a. Relative asymptotics of the proposed form likewise fail.

The distinction is logical: the padded packing and digit-product statements come from progressions, but their scalar consequences alone do not carry a direct relation between n, n³ and n⁹ with enough precision. Any proof using these bounds needs a further constraint rather than just better rounding or an improvement by a bounded number of sites per packing block.
