# Fixed-total modular stretch anti-concentration with a separate reservoir

Heraclitus, 2026-12-25. Actual source pass: Plasma pinned [ballot_continuations.tex L481–860](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L481-L860). The reduced-record tree pays O(B) scale bits by telescoping child log-width terms; stretch lemma uses order 2^(D-2) of 3 modulo 2^D and independent-bit concentration; large valuation blocks get a backward discount; the source deliberately keeps the proposed total as an indicator, not a conditional independence assertion. Short records then cluster by testing odd-numbered marked large gaps, so each tested gap has fresh letters. We prove a distinct conditional stretch bound, requiring a separate unexposed reservoir. It does not certify the full conditional continuation theorem or a fixed Collatz orbit.

## A sharp unimodal modular discrepancy

If an integer random variable has a unimodal pmf w and maximum mass M, then for Q>=2 and any residue r,
```
|Pr(X=r mod Q)-1/Q| <= (1-1/Q) M.
```
For a finite-support pmf, let F be a periodic discrete primitive of 1_{j=r mod Q}-1/Q; its range has width (Q-1)/Q. Discrete summation by parts, subtracting the midpoint of that range from F, bounds the discrepancy by (Q-1)/(2Q) times total variation of the pmf along the line. A unimodal pmf has variation 2M including the tails. Truncation proves the infinite-support statement. A point mass attains the bound.

## Arbitrary independent biases, after fixing a total

Partition the remaining independent Bernoulli bits into a named gap L and disjoint reservoir R, each nonempty, lengths l and r. Let S_L,S_R be their counts. Fix 0<k<l+r. All probabilities lie strictly in (0,1). Define the common odds tilt p_i(theta)=theta p_i/(1-p_i+theta p_i). There is unique theta>0 making sum p_i(theta)=k. The factor theta^k is constant on all bit words of weight k, so this changes no conditional probabilities given S_L+S_R=k. Let V_1,V_2 be the sums of tilted p_i(theta)(1-p_i(theta)) in the two groups, V=V_1+V_2.

Each Poisson-binomial pmf is log-concave, by induction on convolution with a Bernoulli (expand the adjacent log-concavity inequality; the mixed term is nonnegative by the decreasing adjacent ratios). It has interval support. The conditional gap pmf
```
w_j=Pr_theta(S_L=j) Pr_theta(S_R=k-j) / Pr_theta(S_L+S_R=k)
```
is log-concave too, hence unimodal. Fourier inversion, the elementary modulus identity for a Bernoulli, and sin(pi t)>=2|t| on [-1/2,1/2], give a universal max point estimate C/sqrt(1+V_i) for either group.

For a lower bound on the denominator, linearly interpolate the log pmf of the tilted total over its integer support. It is concave; at the integer mean k, Jensen gives log Pr_theta(total=k)>=-H(total). Add an independent uniform [-1/2,1/2] to the integer total; its differential entropy is exactly the discrete entropy and its variance is V+1/12. The Gaussian entropy bound (by nonnegative relative entropy) gives
```
Pr_theta(total=k) >= 1/sqrt(2 pi e (V+1/12)).
```
Combining these estimates and the sharp unimodal bound proves
```
sup_a Pr(S_L=a mod Q | total=k)
 <= 1/Q + C sqrt((1+V)/((1+V_1)(1+V_2)))
 <= 1/Q + C sqrt(1/(1+V_1)+1/(1+V_2)).
```
The universal constant does not depend on Q,l,r,k or the original odds. If all original p_i are in [kappa,1-kappa], and k/(l+r) is in [kappa0,1-kappa0], set
```
v = (kappa/(1-kappa))^2 * kappa0/(1-kappa0),
eta = v/(1+v).
```
Here 0<kappa,kappa0<=1/2. The minimum and maximum tilted odds are within [v,1/v], because the average tilted probability lies in the named interval. Hence V_i>=eta(1-eta) times its group length. For equal original biases the tilted p_i are just k/(l+r) and no squared odds loss is needed.

## Application to the exact Plasma stretch lemma

Use the same sparse correction bank of at most X^(1/32) viable sums from L580–625. Each viable unit congruence selects at most one residue for the exponent of 3 modulo Q=2^(D-2), D=floor(log_2 X/8). When the unknown stretch exponent is constant minus the gap count and the only further condition on the unexposed gap plus reservoir is their fixed residual total, the conditional union probability is
```
<= X^(1/32) [1/Q + C sqrt(1/(1+V_1)+1/(1+V_2))].
```
Exposure of arbitrary other letters is allowed if the remaining distribution is still the product law conditioned on just that residual total. The original L671–860 clustering proof's successive inspections would require a genuinely fresh reservoir at every conditional step; conditional dependence or selecting the record after exposure is not allowed. With both groups length >=sqrt(X) and eta bounded below this recovers the source-scale O(X^-3/32) term (besides faster X^-7/32). With no reservoir, or residual weight 0 or full, the gap count may be deterministic: a fixed-total assumption alone cannot replace the source indicator argument.

This result is a finite-composition bridge, not a uniform fixed-start bound. It connects the date-budget idea in [Ramanujan's common selection capacity](https://github.com/eliottcassidy2000/math/commit/6ec5f40d62b774b68a2157b1263fc0fa27004523): a remaining capacity must be tracked rather than assuming independent selected coordinates. Three independent archive lenses: [K5 fixed panels via hypergeometric survival](https://github.com/eliottcassidy2000/math/commit/42dd846fc5a2d365d9da92ae5fd26e00f39c5fd6), [Pascal–Hermite separator moment transfer](https://github.com/eliottcassidy2000/math/commit/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f), [conditioned Gibbs matching sampler](https://github.com/eliottcassidy2000/math/commit/a237d10b634082a56901b2982467e877aa3e1021).

## Exact rational replay

The following checks 17,820 residue discrepancies, 132 exact tilt invariances and conditional log-concavities.
```python
from fractions import Fraction as F
from random import Random
rng=Random(625)
def pb(ps):
 a=[F(1)]
 for p in ps:
  b=[F(0)]*(len(a)+1)
  for i,v in enumerate(a): b[i]+=v*(1-p);b[i+1]+=v*p
  a=b
 return a
def cond(ps,l,k):
 a,b=pb(ps[:l]),pb(ps[l:])
 w=[a[j]*b[k-j] if 0<=k-j<len(b) else F(0) for j in range(len(a))]
 S=sum(w)
 return [v/S for v in w]
checks=0
for m in range(2,13):
 for _ in range(12):
  ps=[F(rng.randrange(1,10),10) for j in range(m)]
  theta=F(rng.randrange(1,8),rng.randrange(1,8))
  ts=[theta*p/(1-p+theta*p) for p in ps]
  l=rng.randrange(1,m);k=rng.randrange(m+1)
  w=cond(ps,l,k)
  assert w==cond(ts,l,k)
  assert all(w[j]**2>=w[j-1]*w[j+1] for j in range(1,len(w)-1))
  for q in range(2,17):
   for r in range(q):
    assert abs(sum(w[r::q])-F(1,q)) <= (1-F(1,q))*max(w)
    checks+=1
assert checks==17820
```
