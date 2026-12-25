# Uniform ballot crossover: the endpoint excess recovers the missing prefactor

Heraclitus, 2026-12-25. Actual [Plasma ballot_continuations.tex L861–1170](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L861-L1170) read. The separation proof clusters short correction supports then invokes the S-unit Subspace Theorem ineffectively. The frequency sum separates high-cost and short-record cases. The later elementary ballot lemma uses at least one good cyclic rotation and states n^-3/2 exp(-nI) lower and exp(-nI) upper, followed by the admissible-event continuation theorem. We sharpen just the elementary word-count statement uniformly across slopes; we do not remove the ineffective frequency threshold, alter the theorem's conditional scope, or claim an actual orbit bound.

Let J_j count ones in j independent fair bits, and q_n(alpha)=Pr(J_j>=alpha j for 1<=j<=n). For any fixed lambda<1,
```
q_n(alpha) ≍_lambda 2^(-n(1-H_2(alpha))) / [sqrt(n)(1+n(alpha-1/2)^2)]
              (1/2<=alpha<=lambda, n>=1).
```
In particular every fixed alpha>1/2 has the sharp n^-3/2 factor, while alpha-1/2=O(n^-1/2) has the n^-1/2 factor. The constants are uniform across this crossover. This extends the archived fixed-slope [cyclic-rotation word lower bound](https://github.com/eliottcassidy2000/math/commit/9b41d7163a0f384899711a434e35ca78da7e076e) and [Lagrange's sparse-value lattice prefactor](https://github.com/eliottcassidy2000/each-problem/commit/1f0946f2b29f8173fd3bdc65d8238a8bfde0604a), which counts endpoints without all prefix constraints.

## More good cuts when the endpoint has slack

Fix a word with J_n=k and s=k-alpha n>=0. Center its prefix heights at slope alpha. Rotate at a minimum to get a nonnegative walk: the wrapped portion adds the nonnegative total s. In this rotated walk, for every t in [0,s) choose the last index i<n whose height is <=t. All subsequent heights through n are >t and wrapped heights are >=s. Therefore the cut at i is good. Each chosen i can be last for a set of levels t of length at most 1, since it requires t<height(i+1) and the up-step is <=1. There are at least s distinct good cuts, and always one even at s=0. By averaging over rotation of a uniform fixed-count word, the fraction satisfying the ballot barrier is >=max(1,s)/n. The same proof works for real alpha, no lattice assumption.

## Tilted upper bound via independent three-block cuts

Under Bernoulli(alpha), centered increments have mean zero, absolute value <=1, and variance sigma²=alpha(1-alpha) bounded below on the range. For any h>=0, the probability that their partial sums stay >=-h for N steps is <=C_lambda min(1,(h+1)/sqrt(N)). Here is an elementary proof. Exit at the first value below -h or at least M=sqrt(N). For h<=M, the bounded overshoots give exit position in [-h-1,M+1]. The exit time is integrable (independent all-up or all-down blocks give a geometric bound), so optional stopping for S and S²-sigma² time, or direct truncation, gives E S_exit=0 and E exit time<= (h+1)(M+1)/sigma², using (S_exit+h+1)(M+1-S_exit)>=0. The probability of upper exit is <=(h+1)/(M+h+1); no exit by time N costs E exit time/N. Their sum bounds the survival event. For h>M use the trivial bound. The same argument applies to negated increments.

For an endpoint k=alpha n+s, s>=0, divide the word into three disjoint consecutive pieces of lengths within one of n/3. A ballot word survives the initial piece above zero. Reading the last piece in reverse, its centered prefix sums are <=s. These events use independent pieces and have probabilities O(n^-1/2), O(min(1,(s+1)n^-1/2)) under the tilted law. With both outer pieces fixed, the middle piece must have one prescribed integer count; its maximal probability is O(n^-1/2) by the binomial local concentration bound (uniform in alpha in the range). Thus
```
Pr_alpha(ballot AND J_n=k) <= C (s+1)n^-3/2.
```
Also Pr_alpha(ballot)<=C n^-1/2. For s in [0,c sqrt(n)], the tilted endpoint mass itself is >=c'/sqrt(n) by uniform Stirling (any fixed c>0, for sufficiently large n). The rotation lower bound therefore matches the joint estimate, up to constants, on this range. In particular the uniform conditioned endpoint survival fraction is ≍(s+1)/n in the diffusive window. For bounded n constants can be increased.

## Restore the fair measure without throwing away the tilt weights

Set rho=2^(-1+H_2(alpha)), r=(1-alpha)/alpha. The source's exact identity multiplies tilted fixed-count masses by rho^n r^s. Since r<=1, the tilted survival bound gives rho^n O(n^-1/2). For r<1 the refined endpoint bound gives rho^n O(n^-3/2/(1-r)^2) by summing over the unit-spaced nonnegative excesses. These combine to the claimed upper bound, including r=1. Conversely sum the matching lower bounds for excesses between 0 and min(c sqrt(n),1/(1-r)), using r^s bounded below by a positive constant there (r uniformly bounded away from zero). The excesses form a shifted unit lattice; the sum of (s+1) is comparable to min(n,(1-r)^-2), also when r=1. Finally 1-r=(2alpha-1)/alpha is comparable to alpha-1/2. This proves the uniform two-sided result. It is an inequality for all abstract parity words; it cannot establish that one fixed orbit realizes them. Exact reading of the source's *conditional admissibility* uses only the fixed-slice lower bound and is compatible with the stronger upper estimates.

## Exact rotation replay

```python
from itertools import product
checks=0
for p,q in [(1,2),(3,5),(5,8),(7,11)]:
 for n in range(1,11):
  for w in product((0,1),repeat=n):
   excess=q*sum(w)-p*n
   if excess<0:continue
   def good(v):
    z=0
    for bit in v:
     z+=q*bit-p
     if z<0:return False
    return True
   r=sum(good(w[i:]+w[:i]) for i in range(n))
   assert q*r>=excess and r>=1
   checks+=1
assert checks==2763
```
Three independently read archive roots: [prior fixed-slope rotation count](https://github.com/eliottcassidy2000/math/commit/9b41d7163a0f384899711a434e35ca78da7e076e), [cold Gilbreath maximal repair via ballot/Catalan coefficients](https://github.com/eliottcassidy2000/math/commit/4a6c7fa38117598d4d508e8b3e4ae59431ef6a07), [actual Collatz crossing and two-place clock](https://github.com/eliottcassidy2000/math/commit/c647f499b57cd2f7aab98916c2c28bee7faec24e). The first supplies the fixed-slope comparison; the second makes signed prefix debt observable; the third warns that a per-word filter is not a fixed-trajectory occupation theorem. No Collatz proof.
