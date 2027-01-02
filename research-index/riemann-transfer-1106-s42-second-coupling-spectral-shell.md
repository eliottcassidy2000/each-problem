# S42: second spectral shell of graph–tournament quotient coupling

Transfer 1106/5047. Read actual [Session42](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session42_shared_lattices_square_colors_20261023), especially the signed moment theorem, coupling operator, cyclic attachment lattices, and mixed depth/shared flag analysis. The source proves the first spectral shell 1/9 of the graph/tournament quotient coupling. We give its exact next shell, with a finite base certificate and all-size induction.

## Theorem

For any finite simple graph F, define μ(F) as the average over uniformly ordered vertices of the product of its edge orientation signs relative to a reference label order, as in the source. Remove isolates. If F is neither empty nor P3 (=K_1,2) nor C4 (=K_2,2), then |μ(F)|≤1/5. Equality holds precisely for K_1,4,K_2,3,K_2,4 (plus arbitrary isolates). In particular from n≥5 the next eigenvalue below 1/9 of the source coupling is exactly 1/25; its graph-shaped eigenspace has dimensions 2 at n=5 and 3 at n≥6, for both paired and unpaired constructions. At n=3,4 the only nonconstant nonzero shell is 1/9. This is NOT the native Hamilton-path metagraph spectrum.

Proof. As in S42, odd-edge moments vanish by reversing the random order. The moment multiplies over components, since relative orders of disjoint vertex sets are independent. Two nontrivial components give ≤1/9 <1/5 by the source universal |μ|≤1/3. It suffices to consider a connected graph with no isolates.

For stars, the exact elementary integral for d leaves is 1/(d+1) when d is even and zero when odd. Thus beyond K_1,2 the maximum is 1/5, precisely K_1,4. The other proposed extremizers K_2,r have integral, up to reference sign, ∫_0^1 2(1−s)(1−2s)^r ds. Conditional on the two center coordinates, a leaf contributes 1−2 times their separation, and this separation has density 2(1−s). For r even the integral is 1/(r+1), for odd 1/(r+2); r=3,4 give 1/5. These positive equalities are analytic.

Finite base: all labeled graph moments through n=7 are exactly computed by the integer Walsh–Hadamard transform of the uniform permutation inversion-mask histogram. The code below enumerates all n! orders, constructs the exact integer inversion distribution, and verifies the entire set of masks with |μ|>1/5 (empty or the two top shapes) and =1/5 (precisely the three stated complete bipartite masks, with isolates). Counts per n=2,..,7:
- all masks: 2,8,64,1024,32768,2097152;
- first shell: 0,3,15,45,105,210;
- second shell: 0,0,0,15,105,420.
The code constructs the expected support sets directly from all pairs of disjoint shores, not from a graph isomorphism oracle. Total 2,131,018 exact coefficient checks. This is a finite base, not extrapolation from seven sites.

Induct on n≥8. Suppose no vertex covers every edge (the star case already settled), and |E(F)| is even (otherwise μ=0). The source's first-vertex recurrence is

μ(F) = (1/n) Σ_v ε_v μ(F−v).

Let o be the number of odd-degree vertices. Their deletion leaves odd edge-count and contributes zero. Let e be the number of EVEN-degree vertices whose deletion yields one of the top shapes P3 or C4 with isolates. For every other contributing deletion, induction bounds |μ(F−v)| by 1/5 (no deletion leaves an empty graph).

If e>0, take such a vertex v. All n−1−s isolated vertices of F−v, where s=3 or4, have original degree exactly one, by connectedness. Thus o≥n−5≥3. Also v must have at least one original neighbor in the nontrivial component of F−v, so deg_F(v)≥n−4≥4. For any other deleted vertex u, v remains of degree at least3, incompatible with either top shape, which both have maximum degree2. Hence e=1. The recurrence is now strictly below 1/5:
|μ(F)| ≤ [e/3+(n−o−e)/5]/n = 1/5 + (2e−3o)/(15n) <1/5.

If e=0 the recurrence gives at most1/5. Equality would force o=0 and EVERY deletion to achieve 1/5. Since F is connected with all degrees positive and even, deleting one vertex leaves no isolated vertices. But the inductive equality classification has support size at most6, while F−v has n−1≥7 vertices. Contradiction. This finishes the induction and exact equality classification. In fact every connected shape on at least seven nonisolated vertices has strict inequality. No uniform further gap below 1/5 is claimed in this note.

## Consequence for the exact coupling

The source's independent Walsh diagonalization says K u_F=μ(F)^2 u_F for the graph-isomorphism orbit sum u_F. Complement pairing keeps exactly the even-edge modes, so all three second-shell shapes survive. On the orthogonal complement of constants, the wedge mode and the signed complete-graph four-cycle mode, the operator norm is exactly 1/25 for n≥5 (zero for n=3,4). In particular removing those two slow modes before iteration makes the residual L² contraction 25^(−t), rather than 9^(−t), with the same caveat about starting stationary mass for total variation. High information loss is not repaired by mixing acceleration.

The second-shell multiplicities are one graph shape each (K1,4 and K2,3 at n5; K2,4 adds at n6). They should not be confused with labeled coefficient mask counts or native automorphism groups.

## Related systems

The [peer 2-adic orientation veto](https://github.com/eliottcassidy2000/each-problem/commit/286dffe384e3048fc314427a5e42d203d9c53933) concerns sign obstructions in different subset-orbit actions. Here odd deletion parity removes entire terms, while the deletion-neighbor degree constraint prices the second shell. Both retain orientation data rather than just support magnitude.

Three new archive lenses:
- [one-swap covering stratum](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28716) separates exceptional small banks from the global floor;
- [danger-count moment dual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47830) likewise uses literal finite moment controls before extrapolation;
- [mixed-sign higher moments](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69710) explains why equality of an unsigned partial bound is not enough.

[Abstract shared height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) motivates using one common graph carrier in the first-deletion recurrence. The actual proof is the sharper parity/degree count. The next question is whether every further spectral shell has bounded minimum nonisolated support and whether a general support-size bound can be derived without an exponential base census.

## Exact Python / NumPy replay
```python
from itertools import permutations,combinations
from math import factorial
import numpy as np
def complete_bipartite_masks(n,p,q):
 E=list(combinations(range(n),2));index={e:k for k,e in enumerate(E)}
 ans=set()
 for I in combinations(range(n),p):
  for J in combinations([i for i in range(n) if i not in I],q):
   ans.add(sum(1<<index[tuple(sorted((i,j)))] for i in I for j in J))
 return ans
checks=0
for n in range(2,8):
 E=list(combinations(range(n),2));a=np.zeros(1<<len(E),dtype=np.int64)
 for order in permutations(range(n)):
  a[sum((order[i]>order[j])<<k for k,(i,j) in enumerate(E))]+=1
 h=1
 while h<len(a):
  b=a.reshape(-1,2*h);x=b[:,:h].copy();y=b[:,h:].copy();b[:,:h]=x+y;b[:,h:]=x-y;h*=2
 absval=abs(a)
 top=complete_bipartite_masks(n,1,2)|complete_bipartite_masks(n,2,2)
 second=complete_bipartite_masks(n,1,4)|complete_bipartite_masks(n,2,3)|complete_bipartite_masks(n,2,4)
 assert set(np.flatnonzero(absval*3==factorial(n)))==top
 assert set(np.flatnonzero(absval*5==factorial(n)))==second
 assert set(np.flatnonzero(absval*5>factorial(n)))=={0}|top
 checks+=len(a)
 print(n,len(a),len(top),len(second))
print(checks,'complete signed moment masks')

```
