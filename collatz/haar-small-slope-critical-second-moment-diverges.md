# The critical Haar inverse-slope second moment diverges

For the [ordinary/Haar slope law](https://github.com/eliottcassidy2000/each-problem/commit/9acd2522c0d5c4db797b4aa186a9324796b38af0), let F(τ)=Haar{λ<τ}. The [earlier tilted bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798297600635609) proves F(τ)≤τ² and a lower bound with a squared logarithmic loss. We improve it to
```
F(τ) ≥ c τ² / sqrt(1+log(1/τ))          (0<τ≤1/2).
```
In particular the **critical inverse second moment is infinite**. This is a statement about the limiting distribution, not uniform integrability or a finite empirical moment asymptotic.

## Tilted first crossing and a bounded carry on a positive fraction of words
Take independent e≥1 with probability 3·4^(−e), write α=log₂3, let E_j=Σ_(i≤j)e_i, D_j=αj−E_j, u=log₂(1/τ), and H=inf{j:D_j>u}. The drift μ=α−4/3 is positive. At first crossing the forward inverse multiplier 2^E_H/3^H lies in [(2/3)τ,τ), since the last inverse multiplier is at least 2/3. The Haar measure 3^(−H) of the marked endpoint cylinder equals that word's tilt probability times (2^E_H/3^H)². Summing over first-crossing words gives the upper bound F(τ)≤τ².

Let C_j be the affine numerator carry of the inverse receipt, so C_0=0 and C_j=2^e_j C_(j−1)+3^(j−1). Then
```
C_H/3^H = (1/3) Σ_(j=1)^H 2^(D_j−D_H)
        ≤ (1/3) [1+Σ_(j<H) 2^(D_j−u)].
```
The last sum has expectation bounded uniformly in u. Indeed every unit interval I of real heights has uniformly bounded expected total occupation by D: start at the first visit, if any. Conditional on its location, any return at elapsed time l requires an independent increment sum ≤1. For small s>0, E[2^(−s D_1)]<1 by the positive mean and the geometric tail, so the probabilities of increment sums ≤1 are bounded by a summable geometric series. Now partition the heights below u into unit intervals and weight them geometrically as in the displayed sum. Markov's inequality gives a fixed M such that the event C_H/3^H≤M has probability at least 3/4, uniformly in u. This is the key distinction from the worst-case O(H) carry span.

## Only square-root many typical crossing depths
For large u, H lies between u/μ−A sqrt(u) and u/μ+A sqrt(u) with probability at least 3/4, for a sufficiently large absolute A. An early crossing needs a maximum deviation of the centered finite-variance walk of order A sqrt(u), to which the maximal second moment inequality applies. A late crossing forces the walk at the upper test time to be at most u, and ordinary Chebyshev suffices. Therefore the bounded-carry and typical-time events intersect with probability at least 1/2. Among only O(sqrt(u)) integer crossing depths one depth h captures tilt mass Ω(1/sqrt(u)) on this intersection. At a fixed depth the overshoot is at most α−1<1, so at most one E_h occurs.

At fixed (h,E_h), distinct words have distinct integer C_h. For h≥2, subtract 3^(h−1) from C_h: the result has valuation at two exactly e_h because C_(h−1) is odd. Divide it out and continue; recover e_1 from the total E_h. This also handles h=1, where the total is already the word. The marked endpoint class is C_h 2^(−E_h) mod 3^h, so in the bounded band 0≤C_h≤M·3^h at most floor(M)+1 words share any one address. The distinct Haar mass captured by this one depth is therefore at least a constant times τ²/sqrt(u). Adjust constants on any fixed compact initial τ interval by monotonicity and existence of finite crossing cylinders. This proves the claimed lower bound.

Finally for inverse powers on positive finite slopes, layer cake gives the critical term 2∫_0^{1/2} F(τ) τ^(−3) dτ, up to bounded endpoint terms. Its lower bound is a constant times ∫_0^{1/2} dτ/[τ sqrt(1+log(1/τ))], which diverges. The upper bound τ² still gives finite moments below two. By the ordinary distributional transfer, this is a property of the actual limiting slope law, not an assertion about solving individual orbits.
