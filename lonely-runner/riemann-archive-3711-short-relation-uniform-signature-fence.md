# S279: finite short-relation signatures replace an impossible uniform multilinear cancellation

Source [Klein S279](https://github.com/eliottcassidy2000/math/commit/8a6c48bc99086731c64ee2ee30a8fe0aa4a649d7) identifies the multilinear correlation and suggests an O(sqrt(diameter)) bound on the endpoint sum. The [S278 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/d2946a095a772ee1bc4ae59f2b4c667e307501e5) already gives linear actual/proxy modes, so even square-root pointwise cancellation is false. A positive replacement is to retain the **actual bounded relation signature**, then smooth on the full phase torus rather than assuming cancellation. This produces a uniform finite-precision reduction for ALL sector observables, and an explicit necessary relation for a lonely-runner counterexample.

## Uniform smoothing by a positive degree-bounded kernel

Write phases θ_i=v_i t mod1 for k positive integer speeds. A zero speed, when used as an anchor, is kept fixed without smoothing. Let F be a real statistic of the sector labels and suppose changing one label changes F by at most b. Use q equal sectors. The Jackson kernel
    J_m(x) = |Σ_(j=0)^(m−1) exp(2πijx)|^4 / A_m,
    A_m=(2m³+m)/3,
is nonnegative, integral one, a trigonometric polynomial of degree L=2m−2. The normalization follows by squaring the triangular Fourier coefficients of |Σ exp|². Since numerator ≤min(m⁴,1/(16x⁴)) at |x|≤1/2 (sin π|x|≥2|x|), its mean circular displacement satisfies
    η_m=∫||x|| J_m(x)dx ≤ (2m²−1)/(4A_m) <3/(4m).
Split the integral at 1/(2m); integrate x m⁴ and x^-3/16 on either side. This is an explicit error bound, not a proposed asymptotic.

Independently perturb each θ_i by J_m noise, then evaluate F. Call the smoothed observable H_m(θ). Its finite Fourier support lies in the box max|h_i|≤L. For each coordinate θ_i=v_i t mod1 uniform on the full circle, a shift x causes a sector-label change with probability at most min(1,q||x||). Telescope the k coordinate replacements one by one, exploiting only the uniform single-coordinate marginal (the other coordinates may be arbitrarily dependent). Therefore
    |∫F(v t)dt−∫H_m(v t)dt| ≤ b q k η_m.
The same proof applies on a torus law with uniform marginals, including independent phases and the model where only the far runner is independent. For the binary safe/bad interval this uses two boundaries rather than q: with bounded one-coordinate oscillation b=1 the error is ≤2kη_m. All inequalities are for continuous full periods; no rational sampling of the physical orbit.

Now
    ∫H_m(v t)dt = Σ_(h·v=0, |h_i|≤L) Hhat_m(h).
This finite formula is exact since the smoothed polynomial has finite support. Thus for any two positive speed vectors with identical zero relations in that finite box, their original F integrals differ by at most 2 b q k η_m. In particular if no nonzero relation lies in the box, the smoothed orbit measure agrees with independent Haar phases and the unsmoothed discrepancy is at most b q k η_m (the independent distribution is unchanged by the noise). Likewise for the actual far-vs-independent correction, if no relation in the box involves the distinguished far coordinate then the smoothed integrals agree, so the original discrepancy is at most 2 b q k η_m. This handles genuine dissociation, and makes no assertion of pointwise cancellation on short resonances.

## Explicit consequences at 7 sectors and at 14 runners

For the archived cubic Φ(N), one changed coordinate alters the empty count by at most one; the seven finite difference values give b=2/3. Eight-site anchored core means k=7 positive speeds, q=7. Independent labels give
    E Φ = 1−(2/3)·6(6/7)^7
             +(47/252)·30(5/7)^7−(5/252)·120(4/7)^7
         = 4280533/34588806.
Here the falling factorial moments count ordered sets of empty nonzero sectors. At m=67, L=132, the error is at most 439873/1203186, and their sum is .4893450559 strictly below 1979/4004≈.4942557443. **Every violation of the archived eight-site cap therefore has a nonzero integer relation of max-coefficient ≤132 among its seven nonzero speeds.** This replaces the false square-root endpoint bound by a finite hyperplane restriction. It does not settle the exceptional hyperplanes, which include the prior two-sheet families.

For the actual Φ far correction, m=506, L=1010 gives 2(2/3)·7·7η_m <.097. Thus if the *far-participating* short relation box is empty, the correction is below .097, even with arbitrary relations internal to the core. This is conditional on no such relation, not an assertion that all primitive cores or all primes qualify.

For LRC14 itself there are k=13 positive speeds relative to the stationary runner. Define F as indicator of all phases avoiding the length-1/7 bad interval. Independent safe mass (6/7)^13=13060694016/96889010407. With m=145, L=288, 26η_m≤546637/4064930; the difference is strictly positive, 127688944607621/393847045073726510. **Every 13-speed counterexample to loneliness 1/14 must have a nonzero integer relation with max coefficient ≤288.** Indeed the absence of the relation gives a positive-measure safe set, stronger than a singleton witness. For fixed k,L the number of exceptional integer vectors in [1,X]^k is at most ((2L+1)^k−1) X^(k−1): each nonzero vector h fixes at least one speed after the others are chosen. This is a finite-density statement and a reduction, not a proof on the relation strata. It needs no independence claim about physical prime-conditioned clocks.

## Every finite signature has a bounded primitive representative

For sorted distinct positive integer speeds v and a fixed L≥1, record SIGN(h·v) for every h∈[-L,L]^k. For each positive sign impose h·x≥1, for each negative impose −h·x≥1, for zero impose h·x=0. Also impose x1≥1 and x_(i+1)−x_i≥1. This rational polyhedron is feasible, contains no lines, and minimizing Σ x_i has a vertex (compact feasible sublevels, then an extreme minimizer). At that vertex choose k independent active rows. Matrix entries have absolute values ≤L and RHS in {0,1}. Cramer's rule, multiplying by absolute determinant, yields a positive increasing integer representative with coordinates ≤k! L^(k−1) by the determinant expansion of the replaced-column matrix. Every sign is preserved. Divide by the common gcd to make primitive, preserving strict inequalities and all signs. Therefore every sector statistic is uniformly approximable by a bounded core at any prescribed positive tolerance. This gives an explicit finite witness bound for a violation separated from the intended threshold by a positive margin (choose 2bqkη_m smaller than the margin); a zero-margin universal threshold is not inferred. The bound can be enormous and is not proposed as a literal brute-force computation.

## Connections

- [Average shifted-strip discrepancy](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/average-shifted-strip-discrepancy.md), [proof](https://github.com/eliottcassidy2000/each-problem/commit/67c9c6995b21ab759a21f4101eb5cafdb7dcf0e2): keeping rational relation/strip marks before smoothing is the shared constructive object, not presumed aggregate cancellation.
- [132: Gilbreath span and runner cutoff](https://github.com/eliottcassidy2000/numerology/blob/main/132/gilbreath-four-bit-span-and-runner-ap-proof-cutoff.md), [AP replay](https://github.com/eliottcassidy2000/math/blob/fbddd53977054ecf62d87779568eeca9e62abb97/05-knowledge/results/lrc14_ap_upper_bound_boxeph_S119.out): the new 132 is a max-frequency relation cutoff, neither a physical span nor speed cap. The common methodological motif is an exact finite frontier.
- [S139 affine order to integer moment kernel](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s139-affine-order-to-binary-coins-to-moment-kernel.md): impose a finite polynomial relation bank, preserving exact sign witnesses instead of conflating arbitrary moments.
- [KPS S16 growing deletion-tree typicality](https://github.com/eliottcassidy2000/each-problem/commit/5290a34fdf4bb26e90a89b268e114d71d7ff8245) likewise isolates sparse exceptions after an honest uniform approximation. Here the exceptional union of rational hyperplanes is explicit, so the next task is a structural analysis of its short relation lattices, not a universal square-root bound.

## Replay

Exact independent-sector DP, rational kernel bound at m=67/506, and small sign-signature representative censuses. The latter check 1,000 random vectors for each of (k,L)=(2,3),(3,1),(3,2); bounded representative banks have 7,3,73 distinct sign signatures respectively. The full theorem uses the active-constraint proof, not this random control.


```python
from fractions import Fraction as F
from itertools import combinations, product
from math import factorial
from random import Random
def J(m):return F(2*m**3+m,3)
def M(m):return F(2*m*m-1,4)/J(m)
def phi(n):return F(252-168*n+47*n*(n-1)-5*n*(n-1)*(n-2),252)
assert max(abs(phi(n)-phi(n-1)) for n in range(1,8))==F(2,3)
# Independent occupancy DP, including fixed sector0
mass={1: F(1)}
for _ in range(7):
 new={}
 for n,v in mass.items():
  new[n]=new.get(n,F(0))+n*v/7
  if n<7:new[n+1]=new.get(n+1,F(0))+(7-n)*v/7
 mass=new
base=sum(v*phi(7-n) for n,v in mass.items())
cap=F(1979,4004)
assert base==F(4280533,34588806)
assert base+F(2,3)*49*M(67)<cap
assert base+F(2,3)*49*M(66)>=cap
print('base',base,'error67',F(2,3)*49*M(67),'margin',cap-base-F(2,3)*49*M(67))
assert F(4,3)*49*M(506)<F(97,1000)
# exact sign signature control at small L
rng=Random(279)
for k,L in [(2,3),(3,1),(3,2)]:
 H=list(product(range(-L,L+1),repeat=k))
 def sig(v):return tuple((x>0)-(x<0) for h in H for x in [sum(a*b for a,b in zip(h,v))])
 B=factorial(k)*L**(k-1)
 bank={sig(v):v for v in reversed(list(combinations(range(1,B+1),k)))}
 for _ in range(1000):
  v=tuple(sorted(rng.sample(range(1,10001),k)))
  assert sig(v) in bank
 print('signature',k,L,'bound',B,'classes',len(bank))

```
