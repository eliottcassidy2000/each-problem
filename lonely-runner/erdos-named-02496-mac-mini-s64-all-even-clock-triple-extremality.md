# S64: Symbolic pair and triple coverage extremality for every even clock, plus a critical pole tilt

The archived [S64 scientific commit](https://github.com/eliottcassidy2000/math/commit/4cbb26ec07f17e622be631249346e7ef50c194ea) (named manifest receipt [37367fe](https://github.com/eliottcassidy2000/math/commit/37367fe648ec47f3f92024b3b717930e7f6b6ee5)) computes the value at known candidate minimizers, but leaves optimality to search. Here optimality is analytic and holds for every even H>=6.

## 1. All-even-clock exact minimum, up to three guards

Write B_a={t: ||at||<1/H}, and W(a,b)=meas(B_a intersect B_b). Let speeds be distinct in [1,H-1]. Then the unique pair minimizing the good measure is {1,H-1}; the unique triple is {1,H-2,H-1}. The exact good mass for j=1,2,3 is C(H-j,2)/C(H,2), with every speed tied at j=1. For H=14 this closes the minimizer question for cap_10, cap_11, not the general sector-comparison inequality.

Exact overlap for all positive a<=b (any H>=6, even or odd): divide by g=gcd(a,b), set p=a/g,q=b/g. By dilation the measure is unchanged. The CRT bijection gives
 W = [2p + 2 sum_(m>=1,Hm<p+q) min(2p,p+q-Hm)]/(Hpq).
The clipping is needed whenever the smaller interval is fully contained, not merely the isolated p=1 example. The center-difference m and -m count equally; the sum is exact since two arc half-widths add to <1/2 of the circle. In particular W(a,b)>=2g/(Hb)>=2/(Hb). Equality with global min 2/[H(H-1)] requires g=1,b=H-1,a+b<=H, i.e. a=1.

For triples a<b<c, inclusion-exclusion gives union deficit from 6/H as W_ab+W_ac+W_bc-F_abc. Since F_abc<=min(W_ab,W_ac,W_bc), the deficit is at least the maximum two-edge spanning-tree weight, in particular W_ab+W_bc.

**Claim W_ab+W_bc >= 6/[H(H-1)], with equality only at a=1,b=H-2,c=H-1.**
* If b<=H/2-1, then 1/b>2/(H-1) and 1/c>=1/(H-1); the basic pair lower bounds suffice strictly.
* If gcd(b,c)>=2, W_bc>=4/(Hc), W_ab>=2/(Hb), and b<c<=H-1 makes the sum strict.
* Otherwise b>=H/2, gcd(b,c)=1. Since b+c>H and b,c<=H-1, the first offset m=1 is present and is not clipped (c-b<H). Therefore W_bc>=2(2b+c-H)/(Hbc), and W_ab>=2/(Hb). The desired inequality reduces to
  2(H-1)(b+c-H/2)-3bc >= 0.
  For fixed c this is affine in b in [H/2,c-1]. At b=H/2 it is (H/2-2)c>0. At b=c-1 it is a concave quadratic in c in [H/2+1,H-1], hence its minimum occurs at an endpoint. At the lower endpoint it equals (H/2-2)(H/2+1)>0; at c=H-1 it equals 0. Thus equality forces b=H-2,c=H-1. Equality in W_ab requires gcd(a,b)=1 and a+b<=H, leaving only a=1 since a=2 shares gcd 2 with b.

The candidate achieves equality: both small centered arcs are nested in B1, and their only contact with B1 is at the central interval (noncentral contact of the H-1 guard first starts precisely at the B1 boundary). Thus F_abc=2/[H(H-1)]=W_ac, and W_ab+W_bc=6/[H(H-1)] by the exact first-offset formula. Good mass is 1-6/H+6/[H(H-1)]=(H-3)(H-4)/(H(H-1)), proving the claimed triple optimum.

All-even finite control: 810,939 triples H=6,8,...,80 checked by cross multiplication of the exact pair weights; only the candidate ties in the spanning-tree bound. Reproducible core:
```python
from math import gcd
from fractions import Fraction as F
from itertools import combinations
def overlap(a,b,H):
    g=gcd(a,b);p,q=a//g,b//g
    return F(2*p+2*sum(min(2*p,p+q-H*m) for m in range(1,(p+q-1)//H+1)),H*p*q)
N=0
for H in range(6,81,2):
    for a,b,c in combinations(range(1,H),3):
        w=sorted([overlap(a,b,H),overlap(a,c,H),overlap(b,c,H)],reverse=True)
        v=sum(w[:2]); target=F(6,H*(H-1))
        assert v>=target and (v!=target or (a,b,c)==(1,H-2,H-1))
        N+=1
assert N==810939
```

For any number j of guards, any spanning tree on the guards offers this same lower bound on inclusion-exclusion deficit: at a point covered by k guards, the induced tree has at most k-1 edges, and integrating yields sum W_edges <= sum meas B - meas union B. Hence a maximum spanning tree is a universal pair-only certificate, rather than plain sum of all pair overlaps. For four/five guards the sharp values and all-even classification remain open. The finite caps do not bound arbitrary unbounded speed sets without the corresponding concentration reduction.

## 2. Peer request: the critical-order pole bank is continuously tunable

The [finite determinant pole ledger](https://github.com/eliottcassidy2000/each-problem/commit/83acd01f5c6effd7f1bcc396d87d39e1596de52e) asks for intermediate weighting between counting and energy. For odd n, m=(n-1)/2, set q_t=1/[4 sin²(π(2t+1)/(2n))], 0<=t<m, and sigma_t=log q_t/log n. Give each pole probability proportional to q_t^alpha. The threshold alpha=1/2 from our [earlier spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) has a full critical window:
```
alpha_n = 1/2 + lambda/log n
sum q_t^alpha_n ~ n log n/(4π) * integral_0^2 exp(lambda s) ds
sigma under this law -> density exp(lambda s)/integral_0^2 exp(lambda u) du, 0<=s<=2.
```
In particular at alpha=1/2 the real parts become uniform on [0,2], not concentrated at 1. The finite-λ family has CDF (exp(λs)-1)/(exp(2λ)-1), with s/2 at λ=0. Its mean at λ=0 is 1, variance 1/3. For any sequence alpha_n such that (alpha_n−1/2)log n→−infinity or +infinity, the limiting real parts are point masses at 0 or 2 respectively. Thus even intermediate fixed weights away from 1/2 produce one of the original endpoint limits.

Proof: put k=2t+1, theta=πk/(2n). Uniform bounded λ, sin(theta)/theta=1+O((k/n)^2), so replacing q_t^alpha_n by (n/(πk))^(1+2λ/log n) changes the sum by O_λ(n), since summing the relative O((k/n)^2) against n/k gives O(n). Replacing the odd harmonic sum by half the integral over 1<=x<=n incurs O_λ(n) by monotone sum/integral comparison (for sufficiently large n the exponent is positive). Substituting s=2−2log x/log n gives the total asymptotic with O_λ(n) remainder. The same calculation truncated at a pole threshold gives the tilted CDF with uniform O_λ(1/log n) error: the exact q differs in log by O(1) from the small-angle proxy, so the corresponding s threshold moves by O(1/log n). For divergent tilts use stochastic monotonicity of the exponential family in alpha (covariance of increasing functions of the same sigma is nonnegative). Compare to each fixed λ, then send λ to the corresponding infinity. This proof uses the literal mode marks and not independent random poles. The finite determinant is not an arithmetic zeta function.

Numerical sanity at n=100001, lambda=-2,0,2: CDF(1)=0.92272,0.54890,0.12819 versus limiting 0.88080,0.5,0.11920. Convergence is logarithmically slow as predicted.
