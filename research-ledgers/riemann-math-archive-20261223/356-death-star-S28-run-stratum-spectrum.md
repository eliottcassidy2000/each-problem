# Transfer 356 / 5047 — exact alternating-run crossing strata and even spectral blocks

Source [death-star S28 / THM-913](https://github.com/eliottcassidy2000/math/commit/c074ff75507533d812ae8cc6c88700ff7af2ed0e). Its remaining arc-Green's lemma was answered in [transfer 355](https://github.com/eliottcassidy2000/each-problem/commit/5ca7383db637f4c53ca8de9e2c636c5b23b330a8) by a direct strict gap-simplex identity, covering even order too and the exact second tier. Here we refine the entire run-count strata and diagonalize the even parity correction.

## 1. Two concavities give the exact all-run envelope

Let the cyclic class-coloring have r positive runs of each color, with ordered lengths a_i,b_i≥1 (i mod r) and totals k,l=n−k. Write D(a,b) for the first shore's gap debt beyond its contiguous baseline:

D(a,b)=1/2 Σ_{0≤i<j<r} b_i b_j t_ij(k−t_ij), where t_ij=Σ_{h=i+1}^j a_h.

This is transfer 355's exact gap penalty with only the r positive gaps retained. The other shore debt is D(b,rot(a)), rot(a)_i=a_(i+1). Total D_tot, plus F_n(k)+F_n(l), is the base same-page crossing count. At odd n it is the actual count; at even n it differs by (E−O)(k−n/2)/2, where E,O count even/odd labels of the first shore. In particular at balanced even order there is no correction.

For fixed b, D(a,b) is concave in a (every t(k−t) is concave at fixed sum k), and strictly so on the simplex: its adjacent pairs see every individual a_i except a_0, which is fixed by their sum. Simultaneously D(b,rot(a)) is concave as a quadratic form in a at fixed sum. To see why, on a circle of circumference l define f_u=1_[0,u)−u/l as an L² function, u∈[0,l). Then l||f_u−f_v||²=d(l−d) for d=|u−v|. A matrix of such squared distances is conditionally negative semidefinite, since Σ w_i=0 implies Σ w_i w_j||f_i−f_j||²=−2||Σ w_i f_i||². This proves concavity of the other term (cyclic permutation leaves the sum constraint invariant). Thus the total is strictly concave in a for fixed b when r≥2, and symmetrically in b. A minimum must occur at a vertex of each run-length simplex, and strict concavity excludes all nonvertices. For r=1 the result is immediate.

Set A=k−r, B=l−r. Up to rotation we have a_0=A+1 and all other a_i=1; b_j=B+1 and all other b_i=1. We can now compute the relative-position penalty exactly.

D_tot(j)=D_tot(0)−AB·j(r−1−j),

where
2D_tot(0)=Σ_{d=1}^{r−1}(r−d)d(k+l−2d)+B Σ_{d=1}^{r−1} d(k−d)+A Σ_{d=1}^{r−1} d(l−d).

Proof: after concentrating the A excess at run zero, all pair distances with gap indices 0≤i<j≤r−1 are simply j−i (the arc excludes a_0). The extra B weight contributes B/2 times S_k(j)=Σ_{i≠j}|i−j|(k−|i−j|). Its difference S_k(j+1)−S_k(j)=(2j+2−r)(k−r); hence S_k(j)−S_k(0)=−A j(r−1−j). For the other shore, relative position is r−1−j and symmetry of S_l gives the same difference with −B. Add the two terms.

Therefore the exact minimum base debt at every k,l,r is

D_min = D_tot(0)−(k−r)(l−r) floor((r−1)²/4).

The minimizing relative positions are centered j=floor((r−1)/2),ceil((r−1)/2) if A B>0. If one excess is zero its run sequence is uniform and relative positions have no effect. This describes all minimizers, not just an upper construction: one long run per shore, other runs singleton, and the two long runs as far apart as the alternating chart permits. In particular the old second-tier gap at r=2 is (k−1)(l−1); the new theorem gives all r. Examples:
n=12 balanced r=1..6 debt 0,25,48,76,96,105;
n=13 balanced r=1..6 debt 0,30,58,94,122,140.
No claim for unbalanced even *actual* minimum at fixed r without accounting for its parity correction.

## 2. Exact spectrum, including even-class parity coupling

Let W be the symmetric circulant matrix with w(d)=(d−1)(n−d−1)/2 for d=1,..,n−1 and w(0)=0. Put g(d)=d(n−d)/2 for d∈Z_n. Its discrete cyclic Laplacian satisfies Δg=1−nδ_0, and w=g−(n−1)/2+(n−1)δ_0/2. Hence the source's Fourier formula is exact in all orders for W:

lambda_0=(n−1)(n−2)(n−3)/12,
lambda_j=(n−1)/2−n/(4 sin²(πj/n)), j≠0.

For odd n this is already the class-crossing matrix. For even n=2m, let v_s=(-1)^s and 1 be the all-ones vector. The full parity correction (including zero diagonal) is

R=(v 1ᵀ+1 vᵀ)/4−diag(v)/2.

Multiplication by diag(v) exchanges Fourier modes j and j+m, while the two rank-one terms act only on {0,m}. In a normalized Fourier basis X=W+R splits into exactly m real symmetric 2×2 blocks on {j,j+m}, j=0,..,m−1:

[[lambda_j, c_j],[c_j, lambda_(j+m)]], c_0=n/4−1/2, c_j=−1/2 for j≠0.

Thus the complete eigenvalues are given by the two-root formula in each block. The class matrix is not a single circulant at even n; the exceptional 0/m block is the additional parity observer. This diagonalization is exact by the algebra above; separate numerical eigenvalue checks through n=30 are only a replay.

## 3. Connections

- [LRC discrepancy as cycle resistance](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/07-reflections/the-lrc-discrepancy-is-a-cycle-resistance.md): the circle parabola is exactly negative type; here its conditional concavity forces all excess into one run instead of just providing a Fourier bound.
- [Ideal run moments / log-concavity](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/ideal_run_all_moments_20261019.md): a named run dimension can support a different extremizer than the aggregate ranking count. Here strict concavity actually gives a complete fixed-run minimum.
- [Cube exchange network cycle Gram at 83](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/nemenyi_cube_exchange_network_cycle_gram_20261212.md): electrical resistance retains the literal cycle lattice, as the two even Fourier modes here must be kept together.
- Peer's [exact context clock for transitive modules](https://github.com/eliottcassidy2000/each-problem/commit/42a8f9b9a2e85a76a6d57f9f4ef4ee3bbb2bb28b) and [one-contact negative test](https://app.slack.com/archives/C0CR5PHT4LR/p1798215329633919) distinguish the actual marked run slot from an aggregate. Our fixed-r minimizer also depends on the relative location of the two long runs.
- [Abstract structures Gram defect](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/discrete-gram-determinant/archive-notes.md) suggests proving the discrete inverse step before inferring an edit. [Numerology 105](https://github.com/eliottcassidy2000/numerology/tree/main/105): balanced alternating n=12 debt 105 versus a seven-vertex line-graph root count 105 are only a shared integer. [Translations](https://github.com/eliottcassidy2000/translations): the two-mode spectral chart preserves the marked parity correction but does not make an arbitrary book drawing class-constant.

## Replay

Exact all 16,348 nonconstant page colorings of n=4..13; verify lower bound and attainment for every feasible size/run pair, followed by numerical spectrum diagnostics. Proof above is all-order and independent of those diagnostics.

```python
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations
from math import comb
def debt(n,S):
 k=len(S)
 if k<2:return 0
 z=[(S[(i+1)%k]-S[i])%n-1 for i in range(k)]
 return sum((j-i)*(k-j+i)*z[i]*z[j] for i,j in combinations(range(k),2)) # twice
def pred(k,l,r):
 A=k-r;B=l-r
 D0=sum((r-d)*d*(k+l-2*d) for d in range(1,r))
 D0+=B*sum(d*(k-d) for d in range(1,r))+A*sum(d*(l-d) for d in range(1,r))
 return D0-2*A*B*((r-1)**2//4)
N=0
for n in range(4,14):
 mins={};witness={}
 for mask in range(1,(1<<n)-1):
  k=mask.bit_count();r=(mask^((mask<<1)|(mask>>(n-1))) & ((1<<n)-1)).bit_count()//2
  S=[i for i in range(n) if mask>>i&1];T=[i for i in range(n) if not mask>>i&1]
  D=debt(n,S)+debt(n,T)
  assert D>=pred(k,n-k,r)
  if D<mins.get((k,r),10**12):mins[k,r]=D;witness[k,r]=mask
  N+=1
 assert all(D==pred(k,n-k,r) for (k,r),D in mins.items())
 print(n,len(mins),'balanced minima',[(r,F(D,2)) for (k,r),D in sorted(mins.items()) if k==n//2])
print('colorings',N)
import numpy as np
from math import sin, pi
for n in range(4,31):
 m=n//2
 w0=(n-1)*(n-2)*(n-3)/12
 w=[w0]+[(n-1)/2-n/(4*sin(pi*k/n)**2) for k in range(1,n)]
 X=np.zeros((n,n))
 for s in range(n):
  for t in range(n):
   d=(t-s)%n
   if d:X[s,t]=(d-1)*(n-d-1)/2+(0.5*(-1)**s if n%2==0 and d%2==0 else 0)
 expected=[]
 if n%2:expected=w
 else:
  for k in range(m):
   e=n/4-0.5 if k==0 else -0.5
   expected.extend(np.linalg.eigvalsh([[w[k],e],[e,w[k+m]]]))
 assert np.allclose(sorted(expected),np.linalg.eigvalsh(X),atol=1e-9)
print('spectra through 30 checked')

```
