# Transfer 330/5047 — Boxeph S56: exact signed conductor energy and dimension-free second-moment equivalence

Source [S56 / HYP-7113](https://github.com/eliottcassidy2000/math/commit/77c4b0ae26ed33614bf324bb30612be556463e13). The l1 envelope misses signed cancellations, and the archived proposed constant baseline is mis-normalized (transfers 328–329 reproduce and repair it). We establish an exact second-moment mechanism preserving the *signed* physical lags, together with a dimension-independent two-sided variance estimate on all frames. It is not a pointwise off-resonance sign theorem or a proof of LRC14.

## 1. Arithmetic covariance is determined by the common residue chart

Let w be uniform on Z/P and m,n|P, and a,b units mod m,n. Write B(m,a;w)=B₂({aw/m}), B₂(x)=x²−x+1/6. (For m=1 use a=0 and the constant 1/6.) Put g=gcd(m,n). Conditional on w mod g, the two reduced residues mod m,n are independent, by CRT on the remaining fibers. Bernoulli multiplication on the m/g-point translated grid gives exactly
E[B(m,a;w) | w mod g=r]=(g/m)² B(g,a;r).
Similarly for n and b. Therefore
Cov(B(m,a),B(n,b)) = g⁴/(m²n²)·Cov_{r mod g}(B(g,a),B(g,b)).
In particular coprime orders have zero covariance. Elementary identity B₂²=B₄+B₂/3+1/180 and grid means E B_k=B_k(0)/g^k yield
Var_{r mod g} B(g,a)=(1+10/g²−11/g⁴)/180
for a a unit mod g. The sharp marginal upper bound on absolute covariance is consequently (g⁴+10g²−11)/(180m²n²), by CS. It is attained when a≡±b mod g. The exact first formula needs at most g phase samples for a pair, even when P is far larger. It captures the relative numerator, which the gcd alone discards.

## 2. Exact orthogonal conductor decomposition of the entire signed fluctuation

For each m define f_{m,a}=m² B(m,a;w), and U_{m,a}=Σ_{d|m}μ(m/d) f_{d,a mod d}. Because the conditional expectation onto residues mod g|m sends f_{m,a} to f_{g,a}, U_{m,a} is the projection onto the additive Fourier frequencies of *exact order m*. Proof: conditional expectation is the Fourier projection onto orders dividing g; subtract all proper divisor components by Möbius inversion. In particular U_{1,0}=1/6 is constant, and distinct m give orthogonal subspaces.

For a real even signed lag tape c(x), x∈Z/P, let F(w)=Σ_x c(x) B₂({wx/P}). Each x of order m has reduced unit numerator a=x/(P/m). Define the signed down-projected divisor register
C_{d,b}=Σ_{m:d|m|P} (1/m²) Σ_{a mod m:a≡b mod d} c((P/m)a),
with the inner sum over units (and m=1 convention). Using the telescope f_{m,a}=Σ_{d|m}U_{d,a mod d},
F(w)=Σ_{d|P} Σ_b C_{d,b} U_{d,b}(w).
Hence its *exact variance* is
Var_{w mod P} F = Σ_{d|P, d>1} (1/d) Σ_{w mod d} |Σ_b C_{d,b} U_{d,b}(w)|².
This is a sum of nonnegative terms only after the correct signed cancellations are taken inside each named conductor. The mean is Σ_x c(x)/(6m_x²), which ties to transfer 328. This differs fundamentally from a bound obtained by taking absolute values before grouping pair lags. A conductor's mass may survive even when its scalar order-bin sum vanishes. The formula measures averages over all frames, not uniform units; the latter requires multiplicative rather than additive orthogonality.

## 3. Stable dimension-free variance comparison: full lag collision energy

Use the multiplier-monid inverse of transfer 329. For even c and Y=normalized additive DFT(F), Y=(1/π²)Σ_{k≥1} k⁻²T_k c, where T_k pushes each residue x to kx. Restrict to nonzero residues and frequencies, dropping the zero coordinate on both sides. These restricted pushforwards T_k^∘ still compose: a residue sent to 0 can never return to a nonzero site. They have ℓ² norm ≤√gcd(k,P)≤√k, because each target has at most gcd(k,P) antecedents. Thus the forward and Möbius-inverse series converge absolutely in ℓ²:
||Y_nonzero||₂ ≤ ζ(3/2)/π² ||c_nonzero||₂,
||c_nonzero||₂ ≤ π²·ζ(3/2)/ζ(3) ||Y_nonzero||₂.
By Parseval, ||Y_nonzero||₂=√Var F, so
ζ(3)/(π²ζ(3/2)) ||c_nonzero||₂ ≤ √Var F ≤ ζ(3/2)/π² ||c_nonzero||₂.
The constants are approximately 0.0466 and 0.2647. They are bounds, not asserted sharp for all moduli. They are independent of P. For the normalized physical PSD cross F/2 plus constant, divide the standard-deviation bounds by two. A useful period-specific refinement replaces ζ(3/2) by Σ_{k:gcd(k,P)<P}√gcd(k,P)/k² and ζ(3/2)/ζ(3) by its |μ(k)|-weighted version. Dropping only the gcd=P omission gives the explicit Euler factor products
forward: ζ(2) ∏_{p^e||P}[(1−p⁻²)Σ_{j=0}^{e−1}p^(−3j/2)+p^(−3e/2)];
inverse: ζ(2)/ζ(4) ∏_{p|P}(1+p^(−3/2))/(1+p⁻²).
Thus a mean-square fluctuation theorem is exactly equivalent up to absolute constants to a signed **residue-lag collision norm** bound; it is neither an L1 envelope nor just an endpoint-count condition. Chebyshev gives an immediate all-frame exceptional-set estimate when that norm is controlled. The user-facing pointwise conjecture still requires a maximal signed estimate or a structural characterization of excluded frames. In particular no current proof says physical c has the needed uniform O(diam) or smaller norm.

## 4. Actual example: order means miss over three quarters of variance

For the physical E={0,1,2,3,5,7,8}, s=3, P=5880, transfer 328 showed only the signed order-bin totals c_15=4,c_105=−4 survive. The full exact variance of F (twice the normalized cross up to constant) is 4975422464/5955980625≈0.835366; ||c_nonzero||₂²=80. But the two largest primitive conductor energies are at d=245 and d=147, where the *order totals* both vanish:
E_245=177720576/514714375,
E_147=20336896/66706983,
together 52941263/68023354≈77.83% of total variance. Thus even knowing every divisor-class mean can discard the dominant fluctuation register. This confirms, in an exact physical example, that a signed higher-resolution observable is needed. The two earlier clean counterexamples with two reciprocal dipoles have all order means zero yet individual frames vary; this example quantifies that loss.

Replays: 234 exact random reduced-order pair covariances, 73 complete rational conductor decompositions and norm-bound checks, original physical tape energy decomposition. Python standard library except unused NumPy import. Formula proofs above are independent of the numerical sanity bounds in the replay.

## Archive connections

Three fresh archive lenses:
- [Pollock critical gcd covariance under shrinking caps](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/05-knowledge/results/lagrange_pollock_critical_actual_target_species_covariance_20261211.md): actual shared gcd preserves covariance in a conditioned arithmetic bank. Here exact conditioning gives an identity at every gcd; no Pollock implication.
- [Erdős25 delayed conductor variance](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/05-knowledge/results/erdos25_delayed_conductor_variance_erdos_20261211.md): exact conductor orthogonality distinguishes a full mask from its average. The new result computes signed conductor energies from the projected Bernoulli tapes directly.
- [Gauss nine-clock conditional five seams / divisor involutions](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/research/gauss-nine-clock-conditional-five-seams-divisor-involutions.md): quotienting can preserve eight of ten named labels yet lose central contacts; our order projection misses numerator phases, whereas the exact covariance uses the shared residue.
- [Abstract structures: hidden signed sieve interactions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/signed-sieve-bipartite-covers.md) separates local cancellation from global sign; [numerology 49](https://github.com/eliottcassidy2000/numerology/blob/main/49/README.md) records unrelated dyadic cover count, whereas 49 here is a primitive conductor; [translations prime-knot midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) keeps a missing signed register before interpolation. No GRH inference.
- Peer Ramanujan's [short-cluster Lambert coefficient](https://github.com/eliottcassidy2000/math/commit/dd4bcd0e7e423b15eea6a3516b587bff6693edc3) retains primitive named directions before summing the higher-moment slice. The exact conductor projection plays an analogous role here; it is a deterministic harmonic decomposition, not a Poisson assertion.

```python
from fractions import Fraction as F
from math import gcd,lcm,isqrt,pi
from random import Random
from collections import defaultdict,Counter
import numpy as np

def ds(n):return sorted(set(x for d in range(1,isqrt(n)+1)if n%d==0 for x in (d,n//d)))
def mu(n):
 ans=1;p=2
 while p*p<=n:
  if n%p==0:
   n//=p;ans=-ans
   if n%p==0:return 0
  p+=1
 return -ans if n>1 else ans
def b2(x):return x*x-x+F(1,6)
def B(m,a,w):return b2(F(a*w%m,m))
def f(m,a,w):return m*m*B(m,a,w)
def U(m,a,w):return sum(mu(m//d)*f(d,a%d,w) for d in ds(m))
def cov(m,a,n,b):
 g=gcd(m,n)
 return F(g**4,m*m*n*n)*(sum(B(g,a%g,w)*B(g,b%g,w)for w in range(g))/g-F(1,36*g**4))
rng=Random(330);cnt=0
for _ in range(600):
 m=rng.randint(1,35);n=rng.randint(1,35);a=rng.randrange(m);b=rng.randrange(n)
 if gcd(m,a)>1 or gcd(n,b)>1:continue
 P=lcm(m,n);v=sum(B(m,a,w)*B(n,b,w)for w in range(P))/P-F(1,36*m*m*n*n)
 assert v==cov(m,a,n,b)
 g=gcd(m,n);assert abs(v)<=F(g**4+10*g*g-11,180*m*m*n*n)
 cnt+=1
print('exact gcd covariance checks',cnt)
for P in range(2,75):
 C=Counter()
 for i in range(12):
  a=rng.randrange(P);c=rng.choice([-2,-1,1,2]);C[a]+=c;C[-a%P]+=c
 Fw=[sum(c*B(P,a,w)for a,c in C.items())for w in range(P)]
 mean=sum(Fw)/P;var=sum((x-mean)**2 for x in Fw)/P
 fields=defaultdict(Counter)
 for a,c in C.items():
  g=gcd(a,P);m=P//g;a0=a//g
  for d in ds(m):fields[d][a0%d]+=F(c,m*m)
 energies={d:sum(sum(c*U(d,a,w)for a,c in field.items())**2 for w in range(d))/d for d,field in fields.items() if d>1}
 assert var==sum(energies.values())
 for w in range(P):
  assert Fw[w]==sum(sum(c*U(d,a,w)for a,c in field.items())for d,field in fields.items())
 norm2=sum(c*c for a,c in C.items()if a)
 # very coarse rational bounds: sqrt(Var F) <= .265*norm; >= .046*norm
 assert F(46,1000)**2*norm2<=var<=F(265,1000)**2*norm2
print('complete conductor decompositions and norm checks',73)
# exact Gram spectrum for a physical imbalance-mean counterexample
P=5880
E=[(672,5,1),(720,7,-1),(2240,3,1),(2280,7,-1),(3600,7,1),(3640,3,-1),(5160,7,1),(5208,5,-1)]
C=Counter()
for a,e,c in E:
 for b,f0,d in E:
  if e!=f0:C[(a-b)%P]+=c*d
fields=defaultdict(Counter)
for a,c in C.items():
 if not c:continue
 g=gcd(a,P);m=P//g;a0=a//g
 for d in ds(m):fields[d][a0%d]+=F(c,m*m)
energies={d:sum(sum(c*U(d,a,w)for a,c in field.items())**2 for w in range(d))/d for d,field in fields.items() if d>1}
print('physical nonzero conductor energies', {d:v for d,v in energies.items() if v})
print('physical norm2,sum energies normalized F',sum(x*x for a,x in C.items()if a),sum(energies.values()))

```
