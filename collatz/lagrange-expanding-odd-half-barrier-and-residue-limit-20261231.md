# Expanding odd inverse tree: a 0.499 certificate, exact cylinder lengths and the limiting threshold

Use every fertile x_k(y)=(2^k y−1)/3 with k≥2 at each positive 3-unit y≥5. Fertile means integral and still a 3-unit. No k=1. These infinite-alphabet choices are the odd-ended gap descriptions of the no-adjacent-ones raw guard (cap three at all subwords). The following explicit inequalities use only finite integer comparisons, not an asymptotic equidistribution assertion.

For s=499/1000 there is a single law on all descendant rays from each such root satisfying, at every ancestor u and descendant v (written as heights),

    μ([v] | [u]) ≥ (3/50) (u/v)^s,
    # {v below u, v≤X} ≤ 5556 (X/u)^s.

Include u itself. This is not a claim for the full inverse basin.

## A six-term recursion with a certified infinite tail

Let M=3^12 and V a positive vector on the units modulo M with maximum P. Use y modulo 3M. Define

    A(y) = Σ_{k≥2 fertile} (3/2^k)^s V(x_k(y) mod M).

For k=2,…,7 let D(y) be the corresponding short sum. Exactly,

    A(y)=D(y)+2^(−6s)A(64y).

Indeed k+6 at y has the identical child to k at 64y. This is a permutation of lifted rows; it is important not to maximize independently at each child. The coarse bound 4P holds by geometric summation (also certified below). Start there and apply the affine recursion ten times with upward rounding, then maximize over the three lifts. Call this vector Z. At the V below all 1,062,882 actual lifted rows satisfy

    A(y) ≤ Z(y mod M) ≤ 0.997 V(y mod M).

The integer ceiling of the worst Z/V times 10^9 is 996934350. Min V=6933861, max V=10^8, sum V modulo 1000000007 is 220612244. The construction rounds are only a way to generate V.

**Cylinder formula.** Give child k conditional length (3/2^k)^s V(x_k)/A(y). In increasing k order place the half-open intervals consecutively, and iterate. This is an explicit partition up to endpoint conventions: even the normalizer is finite via the geometric cycle of multiplication by 64 modulo 3M. For the child indexed by k its left endpoint in relative coordinates is the sum of the preceding lengths. Every ray shrinks to a point since at least two fertile k in 2,…,7 have probabilities bounded away from zero uniformly (two units pass in each period of six modulo nine). Unlike a constant k-nacci code, only the row-normalized lengths sum to one.

For a path of n gaps with nominal ratio D=Π(2^k/3), its relative mass is ≥D^(−s)V(v)/V(u). Moreover the sum of D^(−s)V(v)/V(u) over the whole n-th generation is ≤0.997^n. Each height increases by at least 19/15. The total logarithmic correction to nominal growth is

    0 ≤ ln(Du/v) ≤ Σ_parents 1/(4y−1) ≤ 5/(4u),

using y≥5 and the geometric growth. Thus V(v)/V(u)·exp(−5s/(4u)) > 3/50 by exp(−x)≥1−x. This gives the mass floor, while summing the generation bounds gives the claimed count since 1/(0.003·0.06)<5556. No two paths give the same endpoint: forward shortcut iteration recovers the odd gaps uniquely back to u, which is strictly smaller than each subsequent gap endpoint.

## Exact reproducible verification

The index of a positive 3-unit a in increasing order starting at zero is floor(2a/3). Use index n with value zero for nonfertile entries. All array products and sums are below 4·10^17+10^9; exponent comparisons use Python integers.

```python
import numpy as np
l=12; a=499; b=1000
Q=10**9; P=10**8; M=3**l
def upper(N,h):
 lo,hi=0,Q
 while lo+1<hi:
  m=(lo+hi)//2
  if (m**b<<h*a)>=N**a*Q**b:hi=m
  else:lo=m
 return hi
W=[upper(3,k) for k in range(2,8)]
t=upper(1,6)
y=np.arange(1,3*M,dtype=np.int64); y=y[y%3!=0]
n=len(y)//3
I=(64*y%(3*M))*2//3
def maps(k):
 z=(y*2**k-1)%(3*M)
 return np.where(((z%3)==0)&((z%9)!=0), (z//3)*2//3,n)
J=[maps(k) for k in range(2,8)]
V=np.full(n+1,P,dtype=np.int64);V[-1]=0
assert 4*t<Q and sum(W)+4*t<4*Q
def row(V):
 D=sum(w*V[j] for w,j in zip(W,J))
 A=np.full(len(y),4*P,dtype=np.int64)
 for _ in range(10):A=(D+t*A[I]+Q-1)//Q
 return A.reshape(3,n).max(axis=0)
for i in range(35):
 Z=row(V)
 V[:-1]=(Z*P+Z.max()-1)//Z.max()
Z=row(V)
print(W,t,n,min(V[:-1]),max(Z),sum(map(int,V))%1000000007)
print(int(((Z*Q+V[:-1]-1)//V[:-1]).max()))
assert (Z*1000<=997*V[:-1]).all()
```

## What refining the residue can and cannot do

Using [the prior finite-block deduction](https://github.com/eliottcassidy2000/each-problem/commit/4a39e009972886770cbae9fc3f1941c9b226a939) from [Plasma's weighted inverse block theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L449-L468), the infimum over all finite residue depths and positive vectors with a strict row inequality is the solution s₀=0.4926579801… of

    3^(s₀−1) Σ_{k≥2} 2^(−s₀ k) = 1.

This limiting assertion uses that theorem; the explicit certificate above does not. For necessity, average a proposed strict inequality over units modulo 3M. For each fixed k each child unit modulo M has one preimage y=2^(−k)(1+3x) modulo 3M. Thus the averaged multiplier is exactly the displayed series. It decreases strictly. The same rate is necessary for any conditional mass floor: at each fixed gap count h restrict each gap to 2,…,K. The mean nominal s-mass over unit classes is the h-th power of the truncated series. A maximizing class can be reached from any root by one sufficiently large gap since 2 generates the units modulo each power of three. The actual height ratio never exceeds its nominal value. Below s₀ these antichain sums are unbounded as h grows.

For sufficiency at s>s₀, the raw debt-three matrix has a zero-state renewal with return words 0 and 10, of weights 2^(−s) and 3^(s−1)2^(−2s). Their sum is below one precisely above s₀. The other states drain to this component or are transient. The previous weighted-block proof therefore bounds the nominal s-mass of all legal paths at raw length j by Cθ^j uniformly over roots for some θ<1. Let T be the exact infinite-gap operator defining A. Since h gaps take at least 2h raw steps, T^h 1 ≤ Σ_{j≥2h} Cθ^j uniformly. For h large, choose V=1+T1+…+T^(h−1)1. Then TV=V−1+T^h1<V with uniform slack. Each T^i1 depends only on the unit modulo 3^(i+1), hence V already lives at finite precision. A slightly perturbed positive rational vector also works. No critical strict inequality and no uniform effective depth from the asymptotic proof are claimed.
