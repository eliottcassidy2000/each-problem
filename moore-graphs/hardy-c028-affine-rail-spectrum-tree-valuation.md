# Affine Moore rails beyond the Moore cutoff: exact spectrum, tree norm and prime valuation

Corpus C028 (lines 13501–14000), read in full. The pinned [5–10–50 Moore address paper](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md) already proves the stronger matching-grammar cutoff and constructs Hoffman–Singleton. Here we retain the same arithmetic local rule away from that cutoff and determine its full-rail spectrum, exact spanning-tree count and diameter.

Take odd prime p≥5 and r mod p with r≠0,±1. Vertices L_{i,x}, R_{j,y}, i,j,x,y∈F_p. Use internal steps ±1 on each L rail, ±r on R, and join L_{i,x} to R_{j,x+ij}. This is a connected simple (p+2)-regular graph on 2p² vertices, with no triangles or quadrangles (the mixed difference of ij is nonzero; different internal step directions prevent mixed four-cycles). It is the Hoffman–Singleton graph at p=5.

**Theorem 1: exact adjacency spectrum.** Put ζ=e^(2πi/p), α_k=ζ^k+ζ^(−k), β_k=ζ^(rk)+ζ^(−rk). Frequency zero has eigenvalues p+2, 2−p once each, and 2 with multiplicity 2p−2. For each k=1,…,p−1 the two eigenvalues are
λ_±(k)=(α_k+β_k±sqrt((α_k−β_k)²+4p))/2,
each with multiplicity p.

Indeed Fourier transform in the site coordinate yields a 2p-square block [α_k I,F_k; F_k*,β_k I], F_k(i,j)=ζ^(kij), with F_k F_k*=pI for k≠0 by character orthogonality. Conjugate by the unitary Fourier block to reduce to p identical two-by-two matrices. For k=0 the cross matrix is J, whose image and kernel give the stated zero-frequency eigenvalues. This also extends to any t≤p rectangular selection of t left and right address rails: at k≠0 replace sqrt(p) in each two-by-two block by each singular value of the restricted Fourier matrix, counting zero singular values. The all-order full-rail integrality occurs exactly p=5: for larger p the sum α_k+β_k cannot be rational, since four distinct primitive powers of ζ with coefficient one cannot combine to a rational using the sole degree-(p−1) cyclotomic relation. Thus at least one of its paired eigenvalues is nonintegral. At p=5 α+β=−1 and (α−β)²=5; eigenvalues are 7,2,−3 with actual multiplicities 1,28,21.

**Theorem 2: exact tree count and p-primary size.** Let d=p+2, Δ=(d−α_1)(d−β_1)−p, and N=Norm_{Q(ζ+ζ⁻¹)/Q}(Δ), a positive integer. The number of spanning trees is
τ=p^(2p−3) N^(2p).
Matrix-tree follows from the above eigenvalues: the nonzero frequency pair contributes Δ_k^p, the constant block contributes 2p·p^(2p−2), and divide by 2p². The k and −k values agree.

For p≥7, v_p(N)=2, hence v_p(τ)=6p−3, independently of r. In Q(ζ) localized at its unique prime over p, uniformizer π=1−ζ has vπ(p)=p−1. Set u=2−α_1, v=2−β_1; both have valuation 2, since r is nonzero modulo p. Then Δ=p²−p+p(u+v)+uv. The unique smallest valuation is 4 from uv, because p−1≥6. Total ramification implies that the full norm has p-valuation 4; it is N², so N has p-valuation 2. At p=5, Δ=50 and N=2500, giving τ=2^20·5^47. This is a valuation of the actual critical group size, not its complete Smith decomposition.

**Theorem 3: geometric diameter cutoff.** The diameter equals 2 at p=5, 3 at p=7, and 4 at every prime p≥11. Between distinct rails on the same shore, a two-crossing path changes slot by (i−i')j where j can vary over all F_p, so distance at most 2. For opposite shores, a three-crossing path can realize any relative slot displacement δ=(i−i')(j'−j) (nonzero δ choose i'≠i and solve j'). For sites in one rail a four-crossing rectangle can similarly realize every displacement. However the possible displacements between two sites on the same L rail at distance at most three are exactly within {0,±1,±2,±3,±r}: zero crossings use at most three cycle steps, two crossings with one internal step use only ±1 or ±r, and two pure crossings returning to the same rail give zero. This set has at most nine sites, so p≥11 forces some distance 4. For p=7 steps ≤3 along either internal rail cover all seven positions; not diameter two because the radius-two count (p+2)²+1<2p². At p=5 the girth-five Moore equality forces diameter two.

Exact replay: 12 distinct p,r charts across p=5,7,11,13; actual adjacency eigenvalues match numerical block predictions; exact cyclotomic resultants give the norm and p-valuation; the three p≤7 direct integer Laplacian minors agree with τ. BFS across a representative of each shore (the affine site/address translations are transitive on it) gives respective diameters. Norm table p5 r2:2500; p7 r2,r3:482993; p11 r2,r5:109403328661, r3,r4:109444778663; p13 r2,r6:99084245317837, r3,r4:99109510040099, r5:99111283366225.

```python
import sympy as s, numpy as np, collections
from math import isqrt
x=s.symbols('x')
for p in [5,7,11,13]:
 for r in range(2,(p+1)//2):
  n=2*p*p; A=np.zeros((n,n),dtype=np.int64)
  def L(i,x):return i*p+x%p
  def R(j,y):return p*p+j*p+y%p
  for i in range(p):
   for z in range(p):
    A[L(i,z),L(i,z+1)]=A[L(i,z+1),L(i,z)]=1
    A[R(i,z),R(i,z+r)]=A[R(i,z+r),R(i,z)]=1
    for j in range(p):A[L(i,z),R(j,z+i*j)]=A[R(j,z+i*j),L(i,z)]=1
  d=p+2; lam=[d,2-p]+[2]*(2*p-2)
  for k in range(1,p):
   a=2*np.cos(2*np.pi*k/p);b=2*np.cos(2*np.pi*k*r/p)
   m=((a-b)**2+4*p)**.5
   lam.extend([(a+b+m)/2]*p+[(a+b-m)/2]*p)
  assert np.max(np.abs(np.sort(lam)-np.linalg.eigvalsh(A)))<1e-8
  f=(d-x-x**(p-1))*(d-x**r-x**(p-r))-p
  norm2=int(s.resultant(s.cyclotomic_poly(p,x),f,x));norm=isqrt(norm2);assert norm*norm==norm2
  tau=p**(2*p-3)*norm**(2*p)
  v=0;N=tau
  while N%p==0:N//=p;v+=1
  assert v==(10*p-3 if p==5 else 6*p-3)
  # Actual integer cofactor p<=7.
  if p<=7:assert int(s.Matrix((d*np.eye(n,dtype=np.int64)-A)[:-1,:-1].tolist()).det(method='domain-ge'))==tau
  # Graph transitive within each shore via affine shifts, BFS one root per shore suffices.
  dia=0
  for start in [0,p*p]:
   dist={start:0};q=collections.deque([start])
   while q:
    i=q.popleft()
    for j in np.flatnonzero(A[i]):
     if int(j) not in dist:dist[int(j)]=dist[i]+1;q.append(int(j))
   assert len(dist)==n;dia=max(dia,max(dist.values()))
  assert dia==(2 if p==5 else 3 if p==7 else 4)
  print(p,r,n,v,norm,dia,flush=True)

```

Three pinned archive lenses: [Moore tournament product and noncommuting lifts](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md), [symmetric Moore projector and boundary Gram](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/simplex_tournament_mod18_20261205/MOORE-WINDOWS-ORDINAL-DEPTH.md), [Heisenberg selector orbit census](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/riemann_heisenberg_cayley_selector_inner_stabilizer_census_20261212.md). The peer [Petersen surgery ladder](https://github.com/eliottcassidy2000/each-problem/commit/463a1c6f038273c282b219cbb9a5bbef37a089f9) has a different architecture where primary factors split integrally. Here the norm reveals a sharp ramified valuation discontinuity at p=5, while the full p-primary Smith type is next. This is not a degree-57 Moore construction or a proof about Fermat primes.
