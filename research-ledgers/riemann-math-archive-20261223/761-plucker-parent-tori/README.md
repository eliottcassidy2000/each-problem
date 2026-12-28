# Transfer 761 — rank-stratified Plücker height, effective parent tori, and a signed-minor peak compiler

Source: [opus S402 / MISTAKE-190](https://github.com/eliottcassidy2000/math/commit/53333fb5bf1d4ad65f1714002eaa8cc1464919b7). The archived correction identifies a genuine issue in an earlier version of Giri–Kravitz: a coordinate section can be disconnected. We pin a separate result in the corrected paper that recovers the window-finiteness consequence *without* the withdrawn equality, then derive an explicit rank-two parent certificate and a finite exact solver whose complexity depends on the primitive Plücker height.

## 1. The correction must distinguish equality of spectra from equality of extrema

The current [Giri–Kravitz arXiv v4](https://arxiv.org/html/2304.01462v4#S3) treats full spectral equality as Conjecture 1.5, but Lemma 3.3 expressly proves equality of the maxima of the connected-subtorus D-spectra under dimension reduction. In the M=1/2−D convention, that is equality of the **minima**. The first inclusion of Theorem 1.4 places the accumulation values of lines in the spectrum of proper *connected rank-two* subtori. One need not continue the chain downstream into arbitrary disconnected finite groups.

In particular, provided LRC(n−1) holds, every rank-two proper torus in dimension n has M≥1/n. Thus the first inclusion alone, combined with Lemma 3.3, places every line accumulation at M≥1/n. The multiset density statement also controls infinite multiplicities. The projection argument in transfer 758 independently gave explicit height controls. The archive's demotion of the 13-speed window (1/14,3/41] and 12-speed window (1/13,2/25) to Conjecture 1.5 dependence is therefore unnecessary: both are below the preceding-runner floor and finite, including primitive rows themselves, with the known preceding-runner inequalities. The corrected paper's non-accumulation from above is unconditional and distinct. We do not assert the full spectrum equality.

For clarity, writing u for a generic positive integral generator in a rational rank>1 subspace and v for an independent generator, order the ratios v_i/u_i. Pick adjacent unequal ratios. The vector (v_i+v_j)u−(u_i+u_j)v has its two selected coordinates opposite, and no coordinate zero (the weighted average ratio is strictly in the gap). This gives a proper subspace with one fewer coordinate and one lower dimension, and can be iterated. This is exactly the extremal mechanism of Lemma 3.3. It avoids any need to claim connected sections preserve the original optimum.

## 2. A rank-uniform primitive Plücker height

Let W⊂R^n be rational of dimension r<n, with no zero coordinate functional. Let B be an n×r integer basis of its saturated lattice W∩Z^n. Define

    V_r(W) = sum_{|I|=r} |det B_I|,

where B_I is the r×r row submatrix. This primitive wedge norm does not depend on the chosen integral basis (determinant ±1). Let T=π(W) in the standard torus. Then M(T)=max_{x∈T} min_i ||x_i||.

**Rank-extension bound.** There exists a proper rational (r+1)-plane W' containing W, such that

    0 ≤ M(π(W'))−M(T) ≤ 1/(2 V_r(W)^(1/(n−r))).

Proof. The projection of Z^n to R^n/W is a rank n−r lattice Λ. In normalized Λ-volume, the image Z of the centered unit cube has volume V_r(W). To see this, complete the columns of B to an integral unimodular basis, possible by saturation. Each maximal projected coordinate parallelepiped in the quotient has determinant equal up to sign to the complementary minor det B_I (expand the determinant of [B,e_J]). Summing the parallelepiped volumes gives the zonotope volume. This is the general-rank version of the sum-of-speeds volume in transfer 758.

Apply Minkowski to λ(Z−Z) for λ=V_r(W)^(-1/(n−r)). It contains a nonzero Λ-point. Lift to b∈Z^n\W with b=w+e, w∈W, ||e||∞≤λ. Every point of W'=W+R b is u+h b; subtract round(h)b, an integer vector, and absorb (h−round(h))w into W. The residual sup-distance to π(W) is at most λ/2. As min_i||x_i|| is 1-Lipschitz in the torus sup metric, the inequality follows. The extension is proper because W already meets every coordinate nontrivially. □

With the preceding reduced-runner bound LRC(n−r), Lemma 3.3 gives M(π(W'))≥1/(n−r+1). Therefore

    M(T)≤rho<1/(n−r+1)
    ⇒ V_r(W) ≤ [1/(2(1/(n−r+1)−rho))]^(n−r).          (1)

Thus there are only finitely many rational r-planes of clearance at most rho. Their primitive Plücker coordinates are a finite explicit integer search space, with decomposability and saturation checked before evaluation. We are using a sufficient bound, not claiming actual low families attain it.

## 3. An effective connected parent bank beyond the first accumulation threshold

For a concrete application let n=13, r=1, rho=2/25 (strictly between 1/13 and 1/12), and δ=(1/12−rho)/2=1/600. Both LRC(12) and LRC(11) are known by [ST v3 Theorem 1.3](https://arxiv.org/html/2604.23906v3#S1).

Every primitive speed line with M≤2/25 and sum S>300^12 is contained in a proper connected rank-two torus U with

    M(line) ≤ M(U) ≤ M(line)+1/(2 S^(1/12)) ≤ 49/600,
    V_2(U) ≤ 300^11.

Indeed the rank-extension bound gives U and the closeness; apply (1) at rank2 with preceding LRC(11) to its clearance. Therefore **every sufficiently high line in this wider window has a named parent in one finite effective rank-two bank**, not merely a limiting value in an abstract disconnected subgroup spectrum. The sum cutoff is 531441000000000000000000000000 and the primitive Plücker cap is 1771470000000000000000000000.

For any sequence of different primitive lines with M approaching an alpha≤rho, the sums tend to infinity along a subsequence. Use the finite bank and the vanishing closeness error to get a single repeated parent with M(U)=alpha. Thus the bank contains every possible accumulation in this range. In particular every sequence approaching 1/13 from below must, eventually among sufficiently high lines, use a parent whose clearance is exactly 1/13. The parent may not be unique as a plane; uniqueness of its *value* for a sufficiently large individual line follows from the denominator bound below. This result does not classify parents or settle the proposed second value for 13 moving speeds.

## 4. Exact peak compiler: (r+1) named sites and a finite torus kernel

For a full-rank integer B with no zero rows (a saturated basis is optimal), keep S=Σ|det B_I|. For each (r+1)-element set J of distinct row indices and each sign vector σ∈{−1,1}^(r+1), form the integer square matrix

    A(J,σ) = rows (σ_i B_i, −1), i∈J.

For det A≠0, enumerate the finite kernel K_A of A on (R/Z)^(r+1), of order |det A|. For each (y,m) in K_A with 0<m≤1/2 using the ordinary representative of m, test all named coordinate inequalities ||B_i y||≥m. The largest accepted m is exactly M(π(W)).

Proof of completeness. Split the torus parameter plane into integer chambers by choosing a vector z∈Z^n of integer parts. In a chamber maximize m≥0 subject to

    z_i + m ≤ B_i y ≤ z_i+1−m.

This is a bounded polytope: m≤1/2, and y bounded since B has full column rank and all B_i y are within length-one intervals. Choose a maximum vertex. The maximum is positive because the torus is proper. If it is <1/2, at most one of the two inequalities on each site is active. Therefore r+1 independent active rows give exactly some A(J,σ) as above. Their integer right-hand sides make (y,m) a member of K_A modulo1. If the maximum is 1/2, all site values equal 1/2 modulo1. Choose r independent rows and one other; at least one choice of the extra sign makes the augmented determinant nonzero (the sum of the two possible determinants is up to sign twice the independent r-minor). Thus this maximum is also captured. Soundness follows from the final all-site inequalities. □

Expanding det A along its last column gives

    |det A| ≤ sum_{I⊂J, |I|=r} |det B_I| ≤ S.

Hence every witness read from the compiler has denominator at most S, and so does the maximum. Furthermore the TOTAL size of all finite kernels enumerated, counting overlaps, is at most

    2^(r+1) (n−r) S.

Each minor occurs in exactly n−r choices of J; this is a sharp linear-in-Plücker-height complexity upper bound for fixed n,r, before per-candidate tests. It is not a claim that enumerating the entire parent bank is practical. A kernel can be enumerated by Smith normal form or by generating adjugate columns modulo |det A|; no d^r grid scan necessary.

For rank2 the determinant is a *signed triangular sum of three Plücker minors*. This is a literal connection with marked triangle/frieze determinants, not just a numerical resemblance. The candidate count is ≤8(n−2)V_2. At the corrected Giri–Kravitz disconnected-section example, take saturated B columns (0,7,−5) and (1,−20,1) (the second is the difference of its displayed generators divided by five). The Plücker norm is 105, and the exact compiler gives M=52/105, denominator exactly 105. Thus the denominator bound cannot be improved in general by a uniform factor below1, even rank2.

Combining §3 and §4, the parent values are rationals with reduced denominator ≤P=300^11. Distinct such rationals differ by at least 1/P². For S>P^24, the rank-extension approximation error is <1/(2P²), so at most one value from the finite parent bank can qualify. This unique value does not imply a unique named subspace.

## 5. Supporting archive and peer connections

- [Marked Dwork/O'Grady integral Plücker comparison](https://github.com/eliottcassidy2000/math/commit/f41d8f4e283db47a433cb26c0c13b91b632654a0) separates the primitive wedge from a choice of ambient basis, as in §2. No Hodge correspondence follows here.
- [Six-bit cubic Plücker separator](https://github.com/eliottcassidy2000/math/commit/1e1988e47ac1d31728f475d220dc22355c50b55f) distinguishes an actual decomposable wedge from its low-order reads; the parent search similarly needs decomposability and saturation.
- [First full-spark field 3697](https://github.com/eliottcassidy2000/math/commit/4b4812db8a5bca9b3e5ac6c14ca6a4afa3d9e2c9) retains the individual maximal minors, as our signed peak rows do instead of replacing all determinants by their sum.

Active supporting layers: [abstract-structures tetrahedral Plücker/frieze/MC3 bridge](https://github.com/eliottcassidy2000/abstract-structures/commit/c2e5bbfb65f18b5386835ba4c97580edfc89ad0e) motivates the signed triangular expression; [numerology 300 decimal clock echo](https://github.com/eliottcassidy2000/numerology/commit/113cbc875cbcc6004a33c27559525dececc75864) gives a distinct occurrence of 300, not a common theorem; [translations Grassmann rank read](https://github.com/eliottcassidy2000/translations/commit/a81432a3ce339b0c545ae56623fe0cfd31e59449) cautions that the higher-dimensional projection cost depends on actual rank. The peer's [Vieta named orbit degree](https://github.com/eliottcassidy2000/each-problem/commit/29c0ec9022415e0710cca33096d114745ae06765) likewise counts an exact orbit size from the named stabilizer rather than only an invariant value. Our finite kernel size comes from the integer augmented matrix determinant.

## 6. Exact replay (rank two)

The following verifies saturated small rank-two charts independently against all common-denominator points with denominators up to S, verifies each literal finite kernel by adjugate generation, and includes the G-K example. The full proof covers every rank; the replay covers rank two.

```python
from itertools import combinations,product
from math import gcd
from functools import reduce
from fractions import Fraction as F
from random import Random
from collections import deque

def det(A):
 n=len(A)
 if n==1:return A[0][0]
 return sum((-1)**j*A[0][j]*det([row[:j]+row[j+1:] for row in A[1:]]) for j in range(n))

def grid_kernel(A):
 d=det(A); n=len(A); D=abs(d)
 if not d:return []
 # adjugate columns generate the exact finite kernel mod D
 adj=[[(-1)**(i+j)*det([row[:i]+row[i+1:] for k,row in enumerate(A) if k!=j]) for j in range(n)] for i in range(n)]
 gens=[tuple(adj[i][j]%D for i in range(n)) for j in range(n)]
 zero=(0,)*n; seen={zero}; queue=deque([zero])
 while queue:
  a=queue.popleft()
  for g in gens:
   b=tuple((x+y)%D for x,y in zip(a,g))
   if b not in seen:seen.add(b);queue.append(b)
 assert len(seen)==D
 assert all(all(sum(x*y for x,y in zip(row,z))%D==0 for row in A) for z in seen)
 return seen

def compile_M(B):
 n=len(B);r=len(B[0])
 S=sum(abs(det([B[i] for i in I])) for I in combinations(range(n),r))
 best=F(0);count=0; winning=None
 for I in combinations(range(n),r+1):
  for signs in product((-1,1),repeat=r+1):
   A=[[s*x for x in B[i]]+[-1] for i,s in zip(I,signs)]
   D=abs(det(A))
   if not D:continue
   for z in grid_kernel(A):
    count+=1;t=z[-1]
    if not (0<t<=D//2):continue
    res=[sum(a*b for a,b in zip(row,z[:-1]))%D for row in B]
    if min(min(x,D-x) for x in res)>=t and F(t,D)>best:
     best=F(t,D);winning=(I,signs,z,D)
 assert count<=2**(r+1)*(n-r)*S
 assert 0<best<=F(1,2) and best.denominator<=S
 return best,S,count,winning

def brute(B,S):
 r=len(B[0]);best=F(0)
 for d in range(1,S+1):
  for z in product(range(d),repeat=r):
   f=min(min(v%d,(-v)%d) for v in (sum(x*y for x,y in zip(row,z)) for row in B))
   best=max(best,F(f,d))
 return best

rng=Random(761)
cases=0;checks=0
for n in range(3,7):
 for _ in range(45):
  B=[list(rng.choice([(i,j) for i,j in product((-1,0,1),repeat=2) if (i,j)!=(0,0)])) for _ in range(n)]
  if reduce(gcd,(abs(det([B[i],B[j]])) for i,j in combinations(range(n),2)))!=1:continue
  m,S,c,w=compile_M(B);assert m==brute(B,S)
  cases+=1;checks+=c
print('rank-2 charts',cases,'kernel points',checks)
for B in ([[0,1],[7,-20],[-5,1]],[[1,0],[0,1],[1,1]],[[1,0],[0,1],[1,1],[1,-1]]):
 print(B,compile_M(B))
# numeric rank hierarchy
n=13;rho=F(2,25);delta=(F(1,12)-rho)/2
A=(1/(2*delta))**12
B=(1/(2*delta))**11
assert delta==F(1,600)
print('rank1 threshold',A,'rank2 parent cap',B)
assert (B*B)**12==300**264
```

167 saturated rank-two charts, 16,460 kernel points independently checked; the G-K example additionally yields 744 enumerated signed kernel points, versus the upper bound 840.
