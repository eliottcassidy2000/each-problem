# Exact target moments at a fixed inverse Collatz clock

Use the shortcut (3x+1)/2 at odd x, x/2 at even x. The following is a deduction **conditional on the pinned Plasma offset-norm estimate**, not a claim of independent verification of that preprint. See [largest offset mass and weighted levels](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2107-L2198) and [one-target envelope](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1838-L1866). The extra step here is matching all finite q moments after fixing duration, not just optimizing a tilt for the worst target.

## Exact and cumulative layers

Take k positive gaps g_i counting backward, each encoding one odd departure and its subsequent g_i−1 even steps. Put n=Σ(g_i−1), H=k+n and define N(k,n;z) to count such words at the target residue z modulo 3^k. Their starting parity is odd. The target address is

    Y = Σ_i 3^(i−1) 2^(−g₁−…−gᵢ)  mod 3^k.

This follows by iterating the forward affine maps x↦(3x+1)/2^g. At a positive target in this class each reverse step x=(2^g y−1)/3 is integral, positive and odd: reduce first mod 3 then remove this digit. Conversely every word occurs only there. Let S(k,n;z)=Σ_(0≤d≤n) N(k,d;z).

For fixed q>1 let P be the exponential rate per odd step of Σ_z N(k,n;z)^q as k→∞, n/k→x≥0 finite (take log, divide by k). Use natural logs. The same rate holds for S. Define

    f(x)=(1+x)log(1+x)−x log x, f(0)=0,
    c^q/[1−(1−c)^q]=3^(1−q),   u=1−c,
    a=u^q/(1−u^q),   b=u/(1−u).

The left side defining c increases strictly from 0 to 1 by differentiation. Then **P is the least concave majorant of f and q f − (q−1) log 3**:

    0≤x≤a :  f(x)
    a≤x≤b :  −log(1−u^q) − q x log u
    b≤x   :  q f(x) − (q−1) log 3.

**Upper.** Give gaps geometric law v(1−v)^(g−1). Each counted word even under the cumulative cutoff carries at least v^k (1−v)^n. Plasma's estimate for counting-measure q moments of Y gives

    limsup ≤ log max{3^(1−q), v^q/[1−(1−v)^q]} − q log v − q x log(1−v).

On v≥c the unconstrained minimizing value of 1−v is (x/(1+x))^(1/q); on v≤c it is x/(1+x). Clip to the appropriate side, taking fixed v and then limits at endpoints. This gives the displayed three branches, with tangent slopes matching.

**Lower.** The total word count W(k,n)=binom(k+n−1,n) has log rate f. Integer counts give the f bound, and averaging over 3^k residues gives q f−(q−1)log 3. To attain the straight segment concatenate two layers of fixed costs (k₁,n₁),(k₂,n₂). For each fixed *low-trit* word in layer one the map on layer-two target classes is injective:

    z₂ ↦ Y₁ + 3^k₁ 2^(−k₁−n₁) z₂ mod 3^(k₁+k₂),

where Y₁ uses its full dyadic rational value. Different first words may overlap. This helps: (Σx_i)^q≥Σx_i^q. Hence the full moment is at least

    W(k₁,n₁) · W(k₂,n₂)^q / 3^((q−1)k₂).

Take n₁/k₁→a and n₂/k₂→b, choosing the proportions of k so that x is their weighted average; round one allocation and give the exact remaining cost to the other. This gives the chord, with the endpoints covered by the original bounds. Since f is concave and the chord is a common tangent this also proves the majorant description.

**Maximum.** The log rate of max_z N or max_z S is f(x)−log 3 for x≥2 and x log(3/2) for x≤2. The same upper argument uses max{1/3,v} in place of the q-norm, optimized at min{1/3,1/(1+x)}. For x≥2 use averaging. For x<2 fix a low block of k−floor(n/2) consecutive odd steps and append the best high block with floor(n/2) odd steps and n even steps. The high block averages at the x=2 rate. At x=0 use the trivial lower 1.

## 7/4 consequence

For n=floor(3k/4), the maximum count has kth-root limit (3/2)^(3/4)≈1.35540. The same upper for n=floor((3k+D)/4), D≥0, is

    2^o(k) · (3/2)^((3k+D)/4)

uniformly in z and D by the single v=1/3 bound. For q=2, c=1/2, a=1/3, b=1. The kth-root limit for the sum of squares is 8√2/3, not the single-layer diagonal or uniform prediction. To average over target classes divide the base by 3. The maximizing split uses 3/8 of odd steps in the low block and 5/8 in the high block.

These counts bound distinct first-hit starts from above. They are attained as word counts of actual distinct odd first-hit starts if each target residue may be represented by a large enough target, since a target larger than 3^H cannot return within H steps (a periodic word would give (2^j−3^l)y=C with 0≤C≤3^j−2^j for j≤H, by comparison with all ones). Add arbitrary leading even steps under the same clock cap and the bound increases at most by the factor n+1. No lower claim for one fixed target, no bound on k, no all-start descent. This is an asymptotic rate, not a replacement for a small explicit finite-depth supersolution.

## Exact check

For k=4,8,12 at the 7/4 cutoff the exact-layer maxima are 1,4,11 and sums of squares 20,2426,385102. The cumulative maxima are 3,8,26 and sums of squares 69,9269,1538690. Small layers are not evidence for a uniform multiplicative constant.

```python
from collections import Counter
from math import comb
def layers(k,n):
 bags=[Counter() for _ in range(n+1)]
 bags[0][0]=1
 for j in range(1,k+1):
  mod=3**j
  nxt=[Counter() for _ in bags]
  for d,s in enumerate(bags):
   for a,count in s.items():
    for h in range(n-d+1):
     nxt[d+h][((1+3*a)*pow(2,-1-h,mod))%mod]+=count
  bags=nxt
 assert sum(bags[n].values())==comb(k+n-1,n)
 return bags
for k in [4,8,12]:
 n=3*k//4
 R=layers(k,n)
 for A in [R[-1],sum(R,Counter())]:
  print(k,len(A),max(A.values()),sum(y*y for y in A.values()))

```
