# The fixed-target cubic leg: correct frequency bank and exact sum-resonance triple (S32 transfer 442)

Source [KPS S32](https://github.com/eliottcassidy2000/math/commit/dffd296b741fd10619af73a2604e56eda768e308), THM-599 and its sLRC/cubic-leg audit. The free-target torus calculation is a sound starting point, but its shift-average lattice cannot simply become the fixed-phase interval lattice. This note gives the missing frequency quantifier, explicit finite-window error, and a literal infinite counterfamily to dropping the non-sum-zero resonances. No proof of hpartA or unrestricted LRC.

## Exact fixed-target resonance law

Write D_v(h)={t in R/Z: ||vt||<h}. For positive integers a,b reduce by gcd to coprime a,b (reusing notation), c=a+b. For 0<h<1/3,

    λ(D_a∩D_b∩D_c)
       =3h² + [ψ(ch)−ψ(bh)]/(ac) + [ψ(ch)−ψ(ah)]/(bc),
    ψ(x)={x}(1−{x}).

Proof: put u=ct mod1, choose centered u with |u|<h. The other two centered phases must sum exactly to u (the potential integer difference has absolute value <3h<1). For u≥0, a t mod1 in centered coordinates must lie in [u−h,h]. Write t=(j+u)/c; j mod c is uniform, and since gcd(a,c)=1 the residues a j run over all residues. Thus the valid j count is the number of integers in (b u−ch,ch−a u); interval length <c ensures no double count. Reflection doubles the integral:

    T=(2/c) ∫₀ʰ [floor(ch−au)−floor(bu−ch)]du.

With F(x)=x²/2−x/2+ψ(x)/2, we have F'=floor x almost everywhere and F(−x)=F(x)+x. Integration gives

    T=(2/c)[(F(ch)−F(bh))/a + (F(−ch)−F(−ah))/b],

which simplifies to the stated formula.

In particular for a=N,b=N+1,c=2N+1 the fixed-phase triple tends to **3h²**, with error ≤1/(4ab). At h=1/14 the limit is 3/196; the independent product is 1/343, while all pair overlaps tend to 1/49. The relation (1,1,−1) has coordinate sum 1, so it is killed by a *common target average* but survives the fixed target. The primitive small-coefficient sum-zero relation for this triple is (N,−(N+1),1), which diverges with N. Therefore merely ruling out bounded-height sum-zero relations cannot give a fixed-target forced-independence theorem.

Contrast the earlier [fixed-phase AP overlap formula](https://github.com/eliottcassidy2000/each-problem/commit/0a6317280478a17a15e9e32c4f1c8a3edff8dcd6), where the limiting relation sums to zero and gives 2h². The extra 1/196 is not a numerical accident: it is the different physical polygon (an additive hexagon rather than the AP diamond).

## Uniform finite interval Fourier certificate

Let v_i>0 be three integer speeds, θ_i arbitrary real phases, I an interval of length L>0. Set f=1_{||x||<h}; its Fourier coefficients are w_0=2h, w_m=sin(2πmh)/(πm) for m≠0. Let f_H=f*K_H with normalized Fejér kernel of degree H≥1. Since 0≤f_H≤1 and translation by s changes the interval indicator in L¹ by at most 2||s||, direct integration of K_H≤min(H+1,[4(H+1)||s||²]^{-1}) gives

    ||f−f_H||₁ ≤ ε_H=(2+log(H+1))/(H+1).

Indeed integrate 2||s||K_H over the circle, splitting at 1/(H+1). The L¹ error per normalized physical window with speed v is ≤(1+1/(Lv))ε_H by dividing into full rotations and at most one partial rotation, starting at arbitrary phase. The product error is at most the sum of the three individual errors.

Expand the finite polynomial product exactly, with a_m=(1−|m|/(H+1))w_m for |m|≤H. For I=[u,u+L], put W_I(ξ)= (1/L)∫_I e^(2πiξt)dt; W_I(0)=1 and |W_I(ξ)|≤min(1,1/(πL|ξ|)) for ξ≠0. Then

    | λ(I∩∩{||v_i t−θ_i||<h})/L
      − Σ_{m∈[-H,H]^3} a_(m1)a_(m2)a_(m3)
           exp(−2πiΣm_i θ_i) W_I(m·v) |
        ≤ ε_H Σ_i(1+1/(Lv_i)).

The sum is **over every integer vector in the cutoff**, not just those with Σm_i=0. If no nonzero vector in the cutoff has m·v=0 and the smallest |m·v| is Δ>0, then the absolute deviation from (2h)^3 is bounded by

    ε_H Σ_i(1+1/(Lv_i))
      + [2h+(2/π)Σ_{j=1}^H 1/j]^3 min(1,1/(πLΔ)).

All assertions are uniform in the phase shifts; there is no illegal ∀-shift uncovering claim. If a small relation does survive, keep its signed term in the finite bank, bounded remainder as above. Averaging over a common extra target phase, and only doing so, annihilates the vectors with Σm_i≠0. This justifies the subdivision between resolved triples and true frozen relations, but with the correct quantifier and explicit smoothing/boundary error.

## THM-599 source details

The source chart for (a,b)=(c−u₁x,c−u₂x), D=u₂−u₁, has x=(a−b+r)/D, c=a+u₁x and hence further coordinate
((u₂−u_i)/D)a+((u_i−u₁)/D)b+(u₁−u_i)r/D mod1. The D sheets belong to the two-coordinate map; the kernel of the full chart has size gcd_i(u_i−u₁), not generally D. Its polygon-area conclusion is still valid after this correction. The AP free-target value 2h² requires h≤1/4; above it another polygon wraps. The present paper does not treat the numerical A(argmin_k) ledger as a proof of an unbounded global minimum. The actual finite positive-circle rational engine from [S31 transfer](https://github.com/eliottcassidy2000/each-problem/commit/0282096e1b4e2cf46f1e929e605e4b3f4489709b) remains a separate exact integration method.

## Independent exact replay of sum-resonance law

2,987 coprime pairs 1≤a,b≤70 were checked by integer endpoint sweep at h=1/14. Examples (a,b)=(1,2):1/21; (4,5):1/63; (13,14):41/2646; (14,15):659/42630; (69,70):14393/939918.

```python
from math import gcd,lcm
from collections import Counter
from fractions import Fraction as F
psi=lambda k:(k%14)*(14-k%14)
count=0
for a in range(1,71):
 for b in range(1,71):
  if gcd(a,b)!=1: continue
  c=a+b; Q=14*lcm(a,b,c); ev=Counter()
  for v in (a,b,c):
   w=Q//(14*v)
   for j in range(v):
    lo,hi=j*14*w-w,j*14*w+w
    for x,y in ([(0,hi),(Q+lo,Q)] if lo<0 else [(lo,hi)]):
     ev[x]+=1; ev[y]-=1
  last=state=mass=0
  for p in sorted(ev):
   if state==3: mass+=p-last
   state+=ev[p];last=p
  num=3*a*b*c+b*(psi(c)-psi(b))+a*(psi(c)-psi(a))
  assert F(mass,Q)==F(num,196*a*b*c)
  count+=1
assert count==2987
```

Three archive bridges: [Klein's windowed Fejér deviation](https://github.com/eliottcassidy2000/math/commit/8f7b15fc25946eaac4763aa097eebd0940be0ee9) retains the narrow frequency window; [LRC as moment nullcone](https://github.com/eliottcassidy2000/math/commit/96a6d35c528548c5f8dd28e482528cad18de8ca7) relates frequency-zero relations to moments but requires the actual evaluation map; [Ostrowski deep-well gap ladder](https://github.com/eliottcassidy2000/math/commit/f48c2d70050149ec4aec91c3e30e2a976a181ee0) illustrates why a moving window must retain actual phase and not just an asymptotic envelope. The convergent [quadratic Gaussian rational read](https://github.com/eliottcassidy2000/each-problem/commit/38fea243789eaf159905b62802971c9de33a4e71) likewise needs the exact nonzero poles, not a restricted subset. The remaining hpartA cubic burden is a quantitative classification of all fixed-phase resonances, including non-sum-zero ones, over physical compact cores.
