# The same-branch finite-difference energy recovers exactly a pair law

Use the [same-branch flux decomposition](https://github.com/eliottcassidy2000/each-problem/commit/38505c70dba5faced9457954a54430a27afd24e5) for the [pinned Plasma profile](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L519-L590). Write H=dz/P, λ=ln 2, Ω=f*ν and dΩ=λΩ dz−Pλν, where ν is the singular correction law. Put V_h=(Ω(z+h)−Ω(z))/h, for 0<h<P/2.

## Small-shift energy and the triangular correlation integral

Let B_h(z)=ν((z,z+h])/h and let d be circular distance. Integrating the variation formula on each window gives V_h=−λP B_h+O(1) uniformly, since Ω is bounded. Two length-h windows in the choice of z have intersection length (h−d(r,s))_+ for support points r,s. Fubini therefore gives
```
∫ B_h² dH = (1/(P h)) ∫ (1−d(r,s)/h)_+ dν(r)dν(s).
```
Also ∫B_h dH=1/P, so squaring the uniformly bounded error after multiplying by B_h costs O(1) in the energy. Hence
```
∫ V_h² dH = (λ²P/h) ∫ (1−d(r,s)/h)_+ dν(r)dν(s) + O(1).
```
This tends to infinity: B_h has fixed integral and lies in a phase tube of vanishing Haar mass. Hölder gives divergence of every L^q norm, q>1, and the same is true for the negative part of V_h. In particular, exact dimension one of ν does not imply bounded quadratic energy. If the correlation dimension exists, the power exponent of the energy is one minus that dimension (bound the triangular kernel between one half of the radius-h/2 indicator and the radius-h indicator). The exponent may be zero even though the energy diverges.

## The complete energy curve sees the pair law, not its source

Let R(h)=∫Ω(z)Ω(z+h)dH. The mean-square increments determine R: for D(h)=∫|Ω(z+h)−Ω(z)|²dH we have D(h)=2(R(0)−R(h)), and ∫R(h)dH(h)=1. In the sense of circle distributions,
```
(1−λ^−2 ∂²)(R H) = ν * ν̌,
```
where ν̌ is the law of −r. Indeed at angular frequency 2πj/P the equation for Ω gives (1−i(2πj/P)/λ)Ω̂(j)=ν̂(j). Multiplying by the conjugate and applying Fourier uniqueness proves the identity. Conversely that operator has no zero multiplier, so the pair law determines the full increment-energy curve and no additional source information is obtained by denser lag sampling.

An exact obstruction exists even within atomless measures on compact null sets. On the circle of length 12 take uniform masses on A={0,1,4,6} and B={0,1,3,7}. Their ordered difference counts are both (4,1,1,1,1,1,2,1,1,1,1,1). The circular gap multisets differ, so these are neither translates nor reflections. Convolve both with the same continuous Cantor probability supported in [0,ε] with 0<ε<1/4. Their pair laws stay equal, while the four cluster starts (after reflection, cluster endpoints) recover the same distinct gap multisets. For instance, clusters are separated from their neighbors by gaps >3/4, while internal gaps are <1/4. A third-order difference test around (1,4) distinguishes them: only A has a triple realizing that grid pair from a common base, and the Cantor smoothing changes each coordinate by at most ε. This is a model ambiguity, not a claim that two actual Collatz branches are homometric. It shows why second-moment reads of the flux alone do not settle the ties at specified clock shifts.
