# Corpus passage 29 (lines 14035–14728): Petersen's spoke exchangeability is unique among paired Hamiltonian rails

Source passage SHA-256 02908e298ea749a46a09df1dbe293302f3b6fc62e3681b1d004f02a103ee9334. Read intact. It connects the Paley 7 Fano triangle systems, 7–21–63 prime-state ladders, Moore cycle completions, source/sink mixed differences, prime-state Burnside, curvature budget, and a matching-free Petersen spanning-tree surgery. The last construction can be upgraded from a counting procedure to a rigidity theorem about the actual joint spoke register.

## 1. Suppress the intervals, not the marks

Let two n-cycles on disjoint rails be joined by a named perfect matching of n spokes (arbitrary matching, equivalently two undirected cyclic orders on one label set). All edges unit conductance; n>=3. A generalized Petersen graph with two Hamiltonian rails is a special case.

Fix a nonempty set S of exactly the retained spokes, k=|S|. Contract them and delete the others. The remaining rail intervals are paths between k contracted hubs in each of the two rail orders. In a spanning tree an interval is either fully present, or has exactly one missing edge; two missing edges would disconnect its internal vertices. Fully present intervals form a spanning tree of the two-cycle multigraph on the k hubs, and every other interval of length ell contributes ell choices of deleted edge. Therefore the number of spanning trees with exactly S is

N(S) = (product of all interval lengths) · tau(weighted compressed two-cycle multigraph),

where each interval has conductance 1/ell and tau is the weighted spanning tree sum. For k=1 the hub graph has one vertex; tau=1 and both rail intervals must lose one edge, giving n^2. For k=2 parallel intervals are counted separately. This proves the source's proposed local deletion-contraction mechanism without any global matching requirement.

It also gives a useful general bound. For k>=2 the weighted individual rail cycle tree sums are n/prod ell_{A,i} and n/prod ell_{B,i}. Concavity of logdet on positive definite reduced Laplacians gives N(S)>=2^(k-1) n sqrt(prod ell_{A,i} prod ell_{B,i}), with equality precisely when the two grounded weighted Laplacians coincide. (Keep the distinct parallel-edge multiplicities in k=2.) This is a lower bound, not the full joint law.

## 2. Exact spoke kernel

Let L_A,L_B be the cycle Laplacians and let B have columns e_{A_i}-e_{B_i}. On the zero-sum subspaces write G_A=L_A^+ and G_B=L_B^+ for their Green inverses. Put M=G_A+G_B on the named zero-sum spoke space. Uniform spanning trees have determinantal spoke inclusion kernel K=B^T L^+ B, with full Laplacian L=diag(L_A,L_B)+BB^T. For completeness this formula follows by applying the matrix determinant lemma to the weighted grounded Laplacian when spoke conductance i is multiplied by z_i: the normalized tree generating function equals det(I+diag(z_i-1)K), whose coefficient expansion around z_i=1 gives every principal inclusion minor.

The constant vector satisfies K1=1 because L B1=2 B1. On the orthogonal complement, the Woodbury identity applied to the invertible rail block yields

K|_{1^perp} = M(I+M)^(-1).

This holds even when the two cycle Laplacians do not commute. All these n-1 eigenvalues lie strictly between 0 and 1. In particular 1 is a simple eigenvalue. The named matching cut therefore forces one Bernoulli spoke in the cardinality distribution; the other eigenvalues give the remaining independent Bernoulli summands (statement about count, not named independence).

## 3. Rigidity of uniformity within each spoke count

**Theorem.** The entire retained-spoke set distribution is invariant under every permutation of its n named labels iff n=3 (triangular prism) or n=5 and the two cyclic orders are complementary undirected cycles (Petersen). No larger orientation or choice of matching gives this property.

Proof of the probabilistic-to-spectral direction. Exchangeability forces every one- and two-point principal minor of K to agree within its size, so its diagonal is constant and off-diagonal entries have equal absolute value. That value cannot vanish since K has simple eigenvalue 1. Three-point principal minors force all products K_ij K_jl K_li to have the same sign. Switching by diagonal signs therefore makes all off-diagonals equal to a single signed b: fix one vertex and gauge its incident signs to the common triangle-product sign. The resulting equicorrelation matrix has eigenvalues d+(n-1)b on its constant line and d-b on its (n-1)-space. If b<0 its largest eigenvalue has multiplicity n-1>1, impossible. Thus b>0; the eigenvector at simple eigenvalue 1 in original coordinates is the constant vector, so the gauge is constant and was unnecessary. Hence K is genuinely equicorrelated, equivalently M is a scalar on 1^perp. Conversely a scalar M gives K=kappa I+(1-kappa)J/n, which is invariant under all permutations, hence its principal minors and full inclusion distribution are invariant.

Spectral classification. The trace of the cycle Green inverse is (n^2-1)/12: effective resistance between cyclic distance d is d(n-d)/n (two parallel paths), and the sum over unordered vertex pairs is n tr G_A. If M is scalar its value must be (n+1)/6. Take a unit eigenvector of the lowest positive rail-A Laplacian eigenvalue 4 sin^2(pi/n). Its G_A Rayleigh quotient is the reciprocal of that eigenvalue and the G_B quotient is at least 1/4 (all cycle Laplacian eigenvalues <=4). Thus M scalar would require

(n+1)/6 >= 1/(4 sin^2(pi/n))+1/4.

For n>=7, pi^2<10 gives the strict reverse inequality n^2/40+1/4>(n+1)/6. At n=6, the reciprocal is 1, giving 5/4>7/6. At n=4, the cycle Green spectrum {1/2,1/2,1/4} on the zero-sum space cannot match the required complement spectrum {1/3,1/3,7/12} under M=5/6. At n=3 both cycles are necessarily triangles and M=2/3. At n=5, M=1; the cycle eigenvalues are roots of x^2-5x+5. On 1^perp the complementary cycle has Laplacian 5I-L_A and inverse I-G_A. Thus it is the unique possible second rail (a Laplacian determines the edge set). It yields M=I and exactly the Petersen graph. This proves the classification for arbitrary paired cyclic orders, not just circulant steps.

## 4. Petersen's exact law, including individual supports

For n=5, kappa=1/2, so the cardinality is exactly 1+Bin(4,1/2). The Petersen total tree count is 2000 by Kirchhoff (also product of the nonzero graph Laplacian spectrum divided by ten). By exchangeability an individual nonempty k-support has probability

binom(4,k-1) 2^-4 / binom(5,k) = k/80,

so its tree count is exactly 25 k. In particular ALL 31 nonempty subsets have counts 25,50,75,100,125 depending only on size, explaining the source's matching-free interval surgery at every support. This is stronger than just the aggregate generating function x(1+x)^4. Spoke position symmetry is genuinely rare: for arbitrary paired cycles the cardinality formula still holds spectrally, but the named support probabilities need not be uniform.

At n=3, kappa=2/5 and tau=75; similarly the count is 1+Bin(2,2/5) and individual supports have tree counts 9,12,12 at sizes 1,2,3. The only two exchangeable paired-cycle clocks thus have a full exact marked law.

## 5. Connections

- [S123 Petersen-Lie-Stirling](https://github.com/eliottcassidy2000/math/commit/f1429176e587680866dc0305326189f0d1bdc712): it gives the actual Kneser/commuting-graph carrier; the complementary cycles are an extra distinguished decomposition, and their Green scalar is not implied merely by a vertex count.
- [S34 Bass cut/cycle split](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b): the cut determinant is now a literal marked transfer-current kernel; the forced eigenvalue on the matching cut is the exact source of the extra +1 in the cardinality.
- [S132 arborescence determinant](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6): the determinant recovers a weighted forest observable, distinct from Hamilton-path count. Here retaining all principal minors is the necessary information, not just knowing tau.
- Peer's [maximal-gap Rule30 transfer](https://github.com/eliottcassidy2000/each-problem/commit/d58435050f1590c71b9aab771cf95ea40ba5ed28) likewise has a reduced endpoint register controlled by a scalar only under a specific mark geometry. The distinguishing detail here is that the matching's zero-sum sector is scalar only for the two classified graphs.

This is a concrete companion to the passage's 7–21–63 projection: one scalar count distribution does not normally determine all named supports. The exact exception comes from complementary Green operators, not merely the numerical factorization 2000=80·25. No Fermat or Chan–Pak implication is asserted.

## Replay

2,956 relative cyclic orders at n=3..8 checked by the exact rational Green inverse formula (scaled by 12n). The only scalar sums occur at n=3 and n=5 as proved. All 7+31 named spoke-support counts for the two exceptional graphs checked independently by interval contraction and rational matrix-tree determinants.

```python
from itertools import permutations,combinations
from math import comb
import sympy as s
checked=0
for n in range(3,9):
 A=[[ (n*n-1)-6*(abs(i-j)%n)*(n-abs(i-j)%n) for j in range(n)] for i in range(n)] # 12n G
 good=[]
 for tail in permutations(range(1,n)):
  if tail[0]>tail[-1]:continue
  order=(0,)+tail;pos={v:i for i,v in enumerate(order)}
  off={A[i][j]+A[pos[i]][pos[j]] for i in range(n) for j in range(i)}
  if len(off)==1:good.append(order)
  checked+=1
 assert len(good)==int(n in [3,5])
 print(n,len(good),good[:1],flush=True)
print('rail order banks',checked)
for n,step,kappa in [(3,1,s.Rational(2,5)),(5,2,s.Rational(1,2))]:
 L=s.zeros(2*n)
 B=s.zeros(2*n,n)
 for i in range(n):
  for a,b in [(i,(i+1)%n),(n+i,n+(i+step)%n),(i,n+i)]:
   L[a,a]+=1;L[b,b]+=1;L[a,b]-=1;L[b,a]-=1
  B[i,i]=1;B[n+i,i]=-1
 K=B.T*(L+s.ones(2*n)/(2*n)).inv()*B
 assert K==kappa*s.eye(n)+(1-kappa)*s.ones(n)/n
 tau=L[:-1,:-1].det()
 ns=[]
 for k in range(1,n+1):
  for S in combinations(range(n),k):
   G=s.zeros(k);fac=1
   for st in (1,step):
    cyc=[(j*st)%n for j in range(n)]
    U=[j for j in range(n) if cyc[j] in S]
    for a,b in zip(U,U[1:]+[U[0]+n]):
     d=b-a;fac*=d;i,j=S.index(cyc[a]),S.index(cyc[b%n])
     if i!=j:
      G[i,i]+=s.Rational(1,d);G[j,j]+=s.Rational(1,d);G[i,j]-=s.Rational(1,d);G[j,i]-=s.Rational(1,d)
   count=fac*G[:-1,:-1].det()
   assert count==tau*s.Rational(k,n)*kappa**(k-1)*(1-kappa)**(n-k)
   ns.append(count)
 print(n,'tau',tau,'specific support counts',sorted(set(ns)))

```

Status: scoped all-order theorem pending independent review. Next: for noncomplementary rails, quantify the minimal nonexchangeability defect directly from the pair and triple marked inclusion probabilities, or identify the first exact correction to the nine-clock gluing law.
