# The Plasma profile distance is an integrated reciprocal quantile

Work in the [one-period unwrap](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/profile_endpoints.tex#L1408-L1438) and extend the [sharp fixed-mean distance envelope](https://github.com/eliottcassidy2000/each-problem/commit/589dfbdfdd182daa50d8f4b086909832cb186b44). Let μ be a law of U on [m,1] with mean e, where 1/Q<m<e<1 and Q=2^P. Let D=(2P)^−1∫|Ω−f| for the shifted mixture Ω(z)=E_μ[f(z+log₂U)]. The extremal upper distance is g(e)=(1−e)(Q−1/e)/(Q−1).

Give the reciprocal X=1/U the law ξ obtained by weighting μ by U/e before taking the reciprocal. Then E_ξ X=1/e. Put α=(1−e)/(e(Q−1))∈(0,1). Define T_α(X)=sup E_ξ[Xb] over measurable 0≤b≤1 with E_ξ b=α; this is the integral, not the average, of the upper α-quantile. The exact identities are
```
D = (1−e) − e(T_α(X)−α),
g(e)−D = e(T_α(X)−α/e).
```
In fact write y=2^z, so f(z)dz/P=dy/(Q−1). The profile sign test in the pinned unwrap shows
D=e∫₁^Q (α−Pr_ξ(X>y))_+dy.
Subtract from eα(Q−1)=1−e and use ∫₁^Q min(α,Pr(X>y))dy=T_α(X)−α, by layer cake on a top-α event, with a fractional tie if needed. This also makes D antitone in convex order of the *tilted reciprocal* laws at fixed e, since T_α is the infimum over t of αt+E(X−t)_+.

## Sharp linear stability, not just a variance charge

Write Y=X−1/e and M=E Y_+=E|Y|/2. Always
```
min(α,1−α)·M ≤ sup_{0≤b≤1,E b=α} E[Yb] ≤ M.
```
For the lower bound let p=Pr(Y>0). If p≥α, take b=α/p on the positive region. If p≤α, take all the positive region and keep fraction (α−p)/(1−p) of the remainder. The respective guarantees are αM/p and (1−α)M/(1−p). The upper bound is pointwise. Since E_ξ|Y|=E_μ|U−e|/e², this gives
```
min(α,1−α)/(2e) · E_μ|U−e| ≤ g(e)−D ≤ E_μ|U−e|/(2e).
```
Both constants are sharp with m<e<1 fixed: choose two-point centered reciprocal laws with the upper atom of mass p. Their ratio to M is exactly the applicable expression above. Set p=α for the upper bound or let p→1 or p→0 to approach the smaller coefficient. The spacing can always shrink so both points stay in [1,1/m]. The inverse change of measure dμ=eX dξ gives the required mean e. These are synthetic laws, not actual Collatz correction laws.

## Even all clock distances do not identify the law

For fixed m,e and all admissible Q>1/m, α only ranges over (0,α_*), with α_*=(1−e)m/(e(1−m))<1. Thus the full distance curve recovers precisely the integrated upper quantiles on this proper interval once e is known, and hence the upper α_* portion of the tilted reciprocal law. The rest of the law enters only through the already fixed mean. For example set m=3/4, e=9/10, so α_*=1/3. For both reciprocal laws put mass 1/6 at each of 4/3 and 7/6. Put the remaining 2/3 either at 25/24, or half each at 1 and 13/12. Both reciprocal laws have mean 10/9, the same upper third, and attain the same support maximum. Pulling back by eX to marks gives two different laws with the same e,m and the same D(Q) for every Q>1/m. The model ambiguity contrasts with the [named three-shift inverse](https://github.com/eliottcassidy2000/each-problem/commit/8635d91936ddde1f05b57cec11c9771c3aa66787), which uses more than this scalar distance.
