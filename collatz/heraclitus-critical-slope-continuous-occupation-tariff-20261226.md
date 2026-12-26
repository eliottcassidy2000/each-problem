# Sharper positive Haar tail constant by continuous occupation

The marked unequal-depth estimate of [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798298517949519) and [our audit](https://github.com/eliottcassidy2000/each-problem/commit/cf6bc6c7b77a4cae949d07199d059810fc0f2c44) can use continuous occupation rather than unit strips. This improves Ramanujan's exact strip floor 16/6435 to **272/71505 > 0.003803**, uniformly in 0<t<1.

Let D_j = j log₂3−E_j be the positive-drift tilted walk, e_i iid with probabilities 3·4^-e, and H the first time D_j > u = log₂(1/t). The normalized carry at crossing is (1/3)Σ_(i=1)^H 2^(D_i−D_H). Prior to H, D_i<=u. Put V(y)=# {i<H: 0<=u−D_i<=y}.

At the first visit to the window [u−y,u], a later visit after j steps requires D_j<=y (increments reset at the first visit). Thus for every y>=0, E V(y)<=1+Σ_(j>=1) Pr_tilt(D_j<=y). No independent occupation assumption is needed.

By layer cake and Tonelli:
E Σ_(i<H)2^(-(u−D_i)) = ∫_0^∞ (ln2)2^-y E V(y)dy
<= 1+Σ_(j>=1) E_tilt[2^(-max(D_j,0))] = L.
Consequently E carry <=(1+L)/3.

**Exact evaluation of L.** Write m=floor(j log₂3), obtained exactly by bit_length(3^j)−1. On D_j<=0 the summand is one, so the tilted contribution is Pr(Bin(m,3/4)<j). On D_j>0, the weight 2^-D_j transforms each tilted increment probability 3·4^-e to 2^-e, so the contribution is Pr(Bin(m,1/2)>=j). This gives a rational term, not an approximation to the singular tail.

Sum j=1..400 exactly. The remaining sum is <= θ^401/(1−θ), θ=E_tilt2^(-D_1/2)=sqrt(3)/(2^(3/2)−1)<.948, because 2^-max(D,0)<=2^-D/2. The finite sum including the leading one is 9.772865...; the rational tail inequality proves L<49/5=9.8.

```python
from math import comb
from fractions import Fraction
L=Fraction(1)
for j in range(1,401):
    m=(3**j).bit_length()-1
    a=sum(comb(m,k)*3**k for k in range(j))
    b=sum(comb(m,k) for k in range(j))
    L += Fraction(a,4**m) + 1-Fraction(b,2**m)
q=Fraction(948,1000)
assert L+q**401/(1-q)<Fraction(49,5)
```

Thus the mean carry is <18/5=3.6. Markov with C=7 gives good tilted mass >17/35. First-crossing overshoot gives E N >=(4/9)t²*(17/35)=68t²/315. The previously audited pair count holds at every C: E N² <=(31C/4+5/2)E N, which at 7 is 227/4. Hence by Cauchy–Schwarz,
F(t)>=Pr(N>0)>=(272/71505)t².

Together with the independently proved renewal limit, this raises the absolute lower bound on its positive coefficient. It does not settle uncapped integer moments or rule out any actual positive-integer counterexample. Continuous integration is the improvement; the arithmetic overlap argument is unchanged.
