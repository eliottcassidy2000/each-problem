# Equalizing the 2,000 residue classes of a Collatz inverse cut

This is a conditional transfer of the stated results in Plasma [L13869](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13869_sum_at_a_cut_of_the_inverse_tree/_proof.md), notably §§2–6, not an independent certification of its inputs. Write $\rho=\delta_1$ for the natural density of reaching 1 and $\mu=\frac12\log(4/3)$. I use its joint limit, small-label bound, density existence and positive deficit from any failure. The last implication is also in the [Stokes density frontier](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Main.lean#L258-L278).

## The optimum, and why it is unique

Let T halve even x and take odd x to (3x+1)/2. Use the first arrival time τ at 1. For a positive weight w of period $2^d$ define

$$M(x)=\sum_{0\le i<\tau(x)} w(T^i x)\,T^i x,\qquad
B_n=\{x>1:M(Tx)<n\le M(x)\}.$$

Off the basin put $M=\infty$. Grow the inverse tree from 1 omitting the return to 1: crossing n for the first time gives this finite cut. Let q be any fixed positive odd integer, and $J_d(x)$ the odd count of the first d shortcut departures (continue the map even if 1 occurs).

**Claim.** The unique positive dyadic weight up to scale maximizing the smallest limiting reciprocal mass among the $2^d q$ residue classes is

$$w_*(x)=3^{J_d(x)}.$$

Every class then has limit $\rho\mu/(2^d q)$. For $d=4,q=125$ the modulus is $2000=16\cdot125$, and the weights indexed by 0 through 15 are

    1, 9, 9, 9, 3, 3, 9, 27, 3, 27, 3, 27, 9, 9, 27, 81.

With $q=125\cdot27$ the same weight balances all 54,000 classes, including those inside the [20 modulo 27 return section](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/attack-on-collatz/CONSTRUCTIVE_27.md).

**Proof.** For independent fair bits $e_i$ let $J_i=\sum_{k<i}e_k$, $W_i=3^{J_i}2^{-i}$. Identify each residue modulo $2^d$ with its first d parities; lifting by $2^i$ toggles bit i after fixing preceding bits. Write $w_i$ for the weight of the d-bit window starting at i and $Z_w=\sum_{i\ge0}w_i W_i$. For a class specified by the initial window u and any residue modulo q, the limit is

$$\frac{\rho}{q2^d}\ \mathbb E\!\left[\left.\log\frac{Z_w}{Z_w-w_0}\right|u\right].$$

Indeed retain the indicator of u in the fixed-prefix CRT step of L13869 §2. The truncation argument in §3 is unchanged for this bounded mark. Small-label contributions are dominated by the same unmarked positive sums in §§4–5. The integral in §6 now conditions on u; its two boundaries are still null because the starting scale is continuous. This **does not** assume the shift of the bits is stationary given u.

For the proposed weight $w_i^* W_i=3^{J_d}3^{J_{i+d}-J_d}2^{-i}$. Hence both numerator and denominator in the log have the same factor $3^{J_d}$, and the remainder depends only on the bits after the initial d. With $Z_1$ the constant-weight series on that fresh tail the log is $\log[Z_1/(Z_1-1)]$. Its mean is μ by $Z_1-1=W_1 Z'_1$ on the fresh sequence and stationarity of the shifted series. Log integrability follows from the source fractional moment. Since the sum over classes is always ρμ, this attains the best minimum.

For any nonproportional w pick a window u minimizing $w(u)/w_*(u)=s$. Condition there. The first term is exactly $s w_0^*$, while the remaining terms sum to strictly more than $s(Z_*-w_0^*)$ almost surely: a strictly larger-ratio window eventually appears among disjoint fresh windows. The log is therefore strictly smaller than in the balanced construction. This proves uniqueness. The same argument with $w_*=3^{aJ_d}$ works for instantaneous cost $w(x)x^a$, $a>0$, dividing the log by a.

## An exact quantitative link to the return section

Cut mass is not ordinary basin frequency. For the latter, [L13744(b1), Step 3](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13744_one_edge_component_mass_and_pair_fusion_equivalence/_proof.md) at displacement one gives $O(X/\sqrt{\log X})$ adjacent changes of any invariant Boolean label through X, by rounding X up to a binary period. Different labels preclude meeting. Hence in a **fixed** progression of modulus m the within-class failure frequency differs from the full finite failure frequency by $O(m/\sqrt{\log X}+m/X)$: count aligned m-blocks, charging the entire discrepancy only in blocks containing a change and in the incomplete block. In particular $b_{20\bmod27}=1-\delta_1$ in the limit, as also follows from L13869 (5). No inverse-slope multiplier is needed with these stronger analytic inputs. This is not a bound on the unknown common frequency.

## What the −2000 provider can and cannot say

Define the rational statistic $F_n=2000\min_{r\bmod2000}\sum_{x\in B_n,\ x\equiv r}1/x$ using the integer weights above. Then $F_n\to\mu\delta_1$. Put $c=6/2000$, the downward rounding of [the 80-sector Cassidy deficit](https://github.com/eliottcassidy2000/proven-conjectures/commit/47100b810790a2442de2bf6fd27171fedabe68c9) to that grid. Use $\mu_j=\sum_{i=0}^{j-1}1/((2i+1)7^{2i+1})$, increasing to $\operatorname{atanh}(1/7)=\mu$.

Start with accuracy j=1. At row n≥1 compute the cut and test $F_n>(1-c^j)\mu_j$. If true emit −2000 at column 2 and increment j by one; otherwise emit zero. All other entries vanish. This is a computable provider since every finite cut is enumerated by positive integer costs and each comparison is rational. If $\delta_1=1$, any fixed requested threshold is eventually beaten, so there are infinitely many emissions. If $\delta_1<1$, infinitely many emissions would give a subsequence with limiting mass at least μ, impossible.

In the [actual MURH receiver](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean#L7-L26) at L=0, the nonzero row has digit 5 from position 2 onward. Its sum $5(k^2-2)$ exceeds $k^3$ exactly at k=2,3,4 among k≥2. It therefore rejects at exactly $2^{n-1}$ times 1,3,5. These stages are distinct across rows by their dyadic valuation.

Consequently **unboundedly many rejecting stages**, not SpecNonhalt, encode full convergence here. One emission does not certify a lower bound on the limiting density. Proving that the accuracy index never stalls is the unresolved step.

## Finite checks

At n=2,000,000 the cut has 15,494 labels covering 1,832 residues; at n=20,000,000 it has 164,818 labels covering all 2,000 residues. The latter's total mass is about 0.14207, but its normalized minimum is only about 0.01388. Full coverage is not balance. This code checks the integer counts; approximate masses are diagnostics only.

```python
from math import log
from collections import Counter
def T(x):return (3*x+1)//2 if x%2 else x//2
def w(x):
 r=1
 for _ in range(4):
  if x%2:r*=3
  x=T(x)
 return r
def cut(n):
 todo=[(1,0)];S=[0.]*2000; cnt=0
 while todo:
  z,t=todo.pop()
  children=[2*z]
  if z%3==2 and z!=2:children.append((2*z-1)//3)
  for x in children:
   assert T(x)==z
   u=t+x*w(x)
   if u<n:todo.append((x,u))
   else:cnt+=1;S[x%2000]+=1/x
 return cnt,sum(t>0 for t in S),2000*min(S),sum(S),2000*max(S)
assert [w(i) for i in range(16)]==[1,9,9,9,3,3,9,27,3,27,3,27,9,9,27,81]
for n,pair in ((2_000_000,(15494,1832)),(20_000_000,(164818,2000))):
 row=cut(n)
 assert row[:2]==pair
 print(n,row)
for k in range(2,1000):
 assert (5*(k*k-2)>k**3)==(k in (2,3,4))
```
